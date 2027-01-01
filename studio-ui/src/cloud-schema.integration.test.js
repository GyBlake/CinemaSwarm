import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { Client } from "pg";

const migrationUrl = new URL("../../supabase/migrations/202612010001_studio_core.sql", import.meta.url);
const agentMigrationUrl = new URL("../../supabase/migrations/202612200001_agent_profiles.sql", import.meta.url);
const migrationSql = await readFile(migrationUrl, "utf8") + "\n" + await readFile(agentMigrationUrl, "utf8");
const databaseUrl = process.env.DATABASE_URL;

const prelude = `
  create role anon nologin;
  create role authenticated nologin;
  create role service_role nologin bypassrls;

  create schema auth;
  create table auth.users (
    id uuid primary key,
    email text unique
  );
  create function auth.uid()
  returns uuid
  language sql stable
  as $$
    select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
  $$;
  grant usage on schema auth to authenticated, service_role;
  grant execute on function auth.uid() to authenticated, service_role;

  create schema storage;
  create table storage.buckets (
    id text primary key,
    name text not null,
    public boolean not null default false,
    file_size_limit bigint
  );
  create table storage.objects (
    id uuid primary key default gen_random_uuid(),
    bucket_id text not null,
    name text not null,
    unique (bucket_id, name)
  );
  alter table storage.objects enable row level security;
  grant usage on schema storage to anon, authenticated;
  grant select, insert, update, delete on storage.objects to anon, authenticated;
`;

test("Supabase migration executes on PostgreSQL and enforces project roles", { skip: !databaseUrl }, async () => {
  const client = new Client({ connectionString: databaseUrl });
  await client.connect();
  try {
    await client.query(prelude);
    await client.query(migrationSql);

    const ids = {
      owner: "10000000-0000-4000-8000-000000000001",
      editor: "10000000-0000-4000-8000-000000000002",
      reviewer: "10000000-0000-4000-8000-000000000003",
      viewer: "10000000-0000-4000-8000-000000000004",
      outsider: "10000000-0000-4000-8000-000000000005",
      asset: "20000000-0000-4000-8000-000000000001",
      outputAsset: "20000000-0000-4000-8000-000000000002"
    };
    for (const [role, id] of Object.entries(ids).filter(([key]) => ["owner", "editor", "reviewer", "viewer", "outsider"].includes(key))) {
      await client.query("insert into auth.users(id, email) values ($1, $2)", [id, role + "@cinemaswarm.test"]);
    }

    await client.query("set role authenticated");
    const assume = async (userId) => client.query(
      "select set_config('request.jwt.claim.sub', $1, false)",
      [userId]
    );

    await assume(ids.owner);
    const projectResult = await client.query(
      "insert into public.studio_projects(name, slug, owner_id) values ('CinemaSwarm Test', 'cinemaswarm-test', $1) returning id",
      [ids.owner]
    );
    const projectId = projectResult.rows[0].id;

    const ownerMembership = await client.query(
      "select role from public.project_members where project_id = $1 and user_id = $2",
      [projectId, ids.owner]
    );
    assert.deepEqual(ownerMembership.rows.map((row) => row.role), ["owner"], "project creation should create the immutable owner membership");

    await client.query(
      "insert into public.project_members(project_id, user_id, role) values ($1, $2, 'editor'), ($1, $3, 'reviewer'), ($1, $4, 'viewer')",
      [projectId, ids.editor, ids.reviewer, ids.viewer]
    );

    const agentProfile = await client.query(
      "insert into public.agent_profiles(project_id, client_key, name, kind, primary_role, primary_domain, lifecycle_state, autonomy_level, permission_tier, visibility, public_listing, profile, created_by) values ($1, 'agent-siren', 'Siren', 'companion-agent', 'companion', 'companion', 'active', 'A3_PROACTIVE_DRAFT', 'P2_DRAFT', 'internal', false, '{}'::jsonb, $2) returning id",
      [projectId, ids.owner]
    );
    assert.ok(agentProfile.rows[0].id, "owner can create an agent profile");
    await assume(ids.editor);
    const editorAgentUpdate = await client.query(
      "update public.agent_profiles set lifecycle_state = 'dormant' where project_id = $1 and client_key = 'agent-siren' returning lifecycle_state",
      [projectId]
    );
    assert.deepEqual(editorAgentUpdate.rows.map((row) => row.lifecycle_state), ["dormant"], "editors can update governed profiles");
    await assume(ids.reviewer);
    const reviewerAgentRead = await client.query(
      "select client_key from public.agent_profiles where project_id = $1",
      [projectId]
    );
    assert.deepEqual(reviewerAgentRead.rows.map((row) => row.client_key), ["agent-siren"], "reviewers can read profiles");
    const reviewerAgentUpdate = await client.query(
      "update public.agent_profiles set lifecycle_state = 'active' where project_id = $1 and client_key = 'agent-siren' returning id",
      [projectId]
    );
    assert.equal(reviewerAgentUpdate.rowCount, 0, "reviewers cannot change agent lifecycle");
    await assume(ids.outsider);
    const outsiderAgentRead = await client.query(
      "select client_key from public.agent_profiles where project_id = $1",
      [projectId]
    );
    assert.equal(outsiderAgentRead.rowCount, 0, "outsiders cannot read project agent profiles");
    await assume(ids.owner);

    const worldResult = await client.query(
      "insert into public.worlds(project_id, client_key, name, genre) values ($1, 'world-jelani', 'Jelani', 'Afro-Caribbean mythic sci-fi fantasy') returning id",
      [projectId]
    );
    const worldId = worldResult.rows[0].id;
    const repeatedWorld = await client.query(
      "insert into public.worlds(project_id, client_key, name, genre, logline) values ($1, 'world-jelani', 'Jelani updated', 'Afro-Caribbean mythic sci-fi fantasy', 'Trade ambition persists') on conflict (project_id, client_key) do update set logline = excluded.logline returning id",
      [projectId]
    );
    assert.equal(repeatedWorld.rows[0].id, worldId, "repeated local snapshot pushes should update the existing cloud row");
    const duplicateWorldCount = await client.query(
      "select count(*)::int as count from public.worlds where project_id = $1 and client_key = 'world-jelani'",
      [projectId]
    );
    assert.equal(duplicateWorldCount.rows[0].count, 1, "stable client keys must prevent duplicate cloud records");
    const characterResult = await client.query(
      "insert into public.characters(project_id, client_key, world_id, name, invariant_identity) values ($1, 'character-jelani', $2, 'Jelani', 'Unlicensed Maroon sea captain; trade ambition, not rulership') returning id",
      [projectId, worldId]
    );
    const characterId = characterResult.rows[0].id;
    const episodeResult = await client.query(
      "insert into public.episodes(project_id, client_key, world_id, episode_number, title) values ($1, 'episode-01', $2, 1, 'Test Episode') returning id",
      [projectId, worldId]
    );
    const episodeId = episodeResult.rows[0].id;
    const panelResult = await client.query(
      "insert into public.panels(project_id, client_key, episode_id, panel_number, title) values ($1, 'panel-001', $2, 1, 'Test Panel') returning id",
      [projectId, episodeId]
    );
    const panelId = panelResult.rows[0].id;
    await client.query(
      "insert into public.character_states(project_id, client_key, character_id, episode_id, panel_id, wardrobe) values ($1, 'state-001', $2, $3, $4, 'Reference wardrobe state')",
      [projectId, characterId, episodeId, panelId]
    );

    await client.query(
      "insert into public.media_assets(id, project_id, client_key, world_id, episode_id, panel_id, asset_type, display_name, storage_path, mime_type, byte_size) values ($1, $2, 'asset-001', $3, $4, $5, 'image', 'panel-reference.png', $6, 'image/png', 10)",
      [ids.asset, projectId, worldId, episodeId, panelId, projectId + "/" + ids.asset + "/panel-reference.png"]
    );
    await client.query(
      "insert into public.media_assets(id, project_id, client_key, asset_type, display_name, storage_path, mime_type, byte_size) values ($1, $2, 'asset-002', 'image', 'generated-variation.png', $3, 'image/png', 10)",
      [ids.outputAsset, projectId, projectId + "/" + ids.outputAsset + "/generated-variation.png"]
    );
    await client.query(
      "insert into public.character_reference_assets(project_id, character_id, asset_id, reference_role) values ($1, $2, $3, 'canonical')",
      [projectId, characterId, ids.asset]
    );
    await client.query(
      "insert into public.character_state_assets(project_id, character_state_id, asset_id) select $1, id, $2 from public.character_states where project_id = $1",
      [projectId, ids.asset]
    );
    await client.query(
      "insert into public.media_asset_references(project_id, asset_id, reference_asset_id, relationship) values ($1, $2, $3, 'derived_from')",
      [projectId, ids.outputAsset, ids.asset]
    );
    await client.query(
      "insert into public.asset_versions(project_id, asset_id, version_number, storage_path) values ($1, $2, 1, 'versions/1.png')",
      [projectId, ids.asset]
    );
    await client.query(
      "insert into public.sound_cues(project_id, client_key, episode_id, panel_id, media_asset_id, title, category, start_ms, duration_ms, gain_db) values ($1, 'cue-score-bed', $2, $3, $4, 'Score bed', 'score', 0, 480000, -20)",
      [projectId, episodeId, panelId, ids.asset]
    );
    const jobResult = await client.query(
      "insert into public.generation_jobs(project_id, client_key, episode_id, panel_id, job_type, prompt_text) values ($1, 'job-001', $2, $3, 'image', 'Test generation') returning id",
      [projectId, episodeId, panelId]
    );
    await client.query(
      "insert into public.generation_job_assets(project_id, generation_job_id, asset_id, role) values ($1, $2, $3, 'seed')",
      [projectId, jobResult.rows[0].id, ids.asset]
    );

    const ownerReview = await client.query(
      "insert into public.review_decisions(project_id, client_key, panel_id, discipline, result, notes, reviewer_id) values ($1, 'owner-review-001', $2, 'narrative', 'PASS', 'Owner review', $3) returning id",
      [projectId, panelId, ids.owner]
    );
    const ownerReviewId = ownerReview.rows[0].id;

    const objectName = projectId + "/" + ids.asset + "/panel-reference.png";
    await client.query(
      "insert into storage.objects(bucket_id, name) values ('cinemaswarm-media', $1)",
      [objectName]
    );

    await assume(ids.reviewer);
    const reviewerCanRead = await client.query("select count(*)::int as count from public.panels where project_id = $1", [projectId]);
    assert.equal(reviewerCanRead.rows[0].count, 1);
    await client.query(
      "insert into public.review_decisions(project_id, client_key, panel_id, discipline, result, notes) values ($1, 'review-001', $2, 'canon_integrity', 'PASS', 'Test review')",
      [projectId, panelId]
    );
    const reviewerReceipt = await client.query(
      "select reviewer_id from public.review_decisions where project_id = $1 and client_key = 'review-001'",
      [projectId]
    );
    assert.equal(reviewerReceipt.rows[0].reviewer_id, ids.reviewer, "reviewer identity should be bound to auth.uid()");
    await client.query(
      "update public.review_decisions set reviewer_id = $1, notes = 'Reviewer edited own receipt' where project_id = $2 and client_key = 'review-001'",
      [ids.owner, projectId]
    );
    const reviewerIdentityAfterEdit = await client.query(
      "select reviewer_id from public.review_decisions where project_id = $1 and client_key = 'review-001'",
      [projectId]
    );
    assert.equal(reviewerIdentityAfterEdit.rows[0].reviewer_id, ids.reviewer, "reviewer cannot spoof receipt author");
    const foreignReviewUpdate = await client.query(
      "update public.review_decisions set notes = 'Reviewer cannot edit owner receipt' where id = $1",
      [ownerReviewId]
    );
    assert.equal(foreignReviewUpdate.rowCount, 0, "reviewer can only update their own review receipts");
    await assert.rejects(
      client.query("insert into public.worlds(project_id, client_key, name) values ($1, 'reviewer-forbidden-world', 'Reviewer cannot edit')", [projectId]),
      /row-level security/i
    );
    await assert.rejects(
      client.query("insert into storage.objects(bucket_id, name) values ('cinemaswarm-media', $1)", [projectId + "/" + ids.outputAsset + "/blocked.png"]),
      /row-level security/i
    );
    const reviewerCanReadMedia = await client.query("select count(*)::int as count from storage.objects where bucket_id = 'cinemaswarm-media' and name = $1", [objectName]);
    assert.equal(reviewerCanReadMedia.rows[0].count, 1);

    await assume(ids.viewer);
    const viewerCanRead = await client.query("select count(*)::int as count from public.panels where project_id = $1", [projectId]);
    assert.equal(viewerCanRead.rows[0].count, 1);
    await assert.rejects(
      client.query("insert into public.review_decisions(project_id, client_key, panel_id, discipline, result) values ($1, 'viewer-forbidden-review', $2, 'narrative', 'PASS')", [projectId, panelId]),
      /row-level security/i
    );
    const viewerUpdate = await client.query(
      "update public.review_decisions set notes = 'viewer write attempt' where project_id = $1",
      [projectId]
    );
    assert.equal(viewerUpdate.rowCount, 0, "viewer updates should be filtered by RLS");
    const viewerCanReadMedia = await client.query("select count(*)::int as count from storage.objects where bucket_id = 'cinemaswarm-media' and name = $1", [objectName]);
    assert.equal(viewerCanReadMedia.rows[0].count, 1);

    await assume(ids.editor);
    await client.query(
      "insert into public.panels(project_id, client_key, episode_id, panel_number, title) values ($1, 'editor-panel-002', $2, 2, 'Editor-created panel')",
      [projectId, episodeId]
    );
    await client.query(
      "insert into storage.objects(bucket_id, name) values ('cinemaswarm-media', $1)",
      [projectId + "/" + ids.outputAsset + "/editor-upload.png"]
    );

    await assume(ids.outsider);
    const outsiderProject = await client.query("select count(*)::int as count from public.studio_projects where id = $1", [projectId]);
    assert.equal(outsiderProject.rows[0].count, 0);
    const outsiderWorld = await client.query("select count(*)::int as count from public.worlds where project_id = $1", [projectId]);
    assert.equal(outsiderWorld.rows[0].count, 0);
    await assert.rejects(
      client.query("insert into public.panels(project_id, client_key, episode_id, panel_number, title) values ($1, 'outsider-forbidden-panel', $2, 9, 'Outsider panel')", [projectId, episodeId]),
      /row-level security/i
    );

    await assume(ids.owner);
    await client.query(
      "update public.review_decisions set notes = 'Admin reviewed the receipt' where id = $1",
      [ownerReviewId]
    );
    const ownerReceiptAfterEdit = await client.query(
      "select reviewer_id from public.review_decisions where id = $1",
      [ownerReviewId]
    );
    assert.equal(ownerReceiptAfterEdit.rows[0].reviewer_id, ids.owner, "admin edits must preserve the original reviewer identity");
    await assert.rejects(
      client.query("delete from public.project_members where project_id = $1 and user_id = $2", [projectId, ids.owner]),
      /owner membership cannot be removed/i
    );
    await assert.rejects(
      client.query("update public.studio_projects set owner_id = $1 where id = $2", [ids.editor, projectId]),
      /ownership is immutable/i
    );

    await client.query("delete from public.studio_projects where id = $1", [projectId]);
    const deletedProject = await client.query("select count(*)::int as count from public.studio_projects where id = $1", [projectId]);
    assert.equal(deletedProject.rows[0].count, 0, "project deletion should cascade through the protected owner membership");
  } finally {
    await client.end();
  }
});
