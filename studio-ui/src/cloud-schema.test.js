import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const migrationUrl = new URL("../../supabase/migrations/202612010001_studio_core.sql", import.meta.url);
const agentMigrationUrl = new URL("../../supabase/migrations/202612200001_agent_profiles.sql", import.meta.url);
const vercelUrl = new URL("../../vercel.json", import.meta.url);
const rootPackageUrl = new URL("../../package.json", import.meta.url);
const studioVercelUrl = new URL("../vercel.json", import.meta.url);

test("cloud schema includes all core production registries", async () => {
  const sql = await readFile(migrationUrl, "utf8");
  for (const table of [
    "studio_projects", "project_members", "worlds", "characters",
    "episodes", "panels", "character_states", "media_assets",
    "character_reference_assets", "character_state_assets", "media_asset_references",
    "asset_versions", "sound_cues", "review_decisions", "generation_jobs", "generation_job_assets"
  ]) {
    assert.ok(sql.toLowerCase().includes("create table public." + table), table + " table missing");
  }
});

test("cloud schema enables row-level security and private project-scoped media", async () => {
  const sql = await readFile(migrationUrl, "utf8");
  assert.ok(sql.includes("seed_data jsonb not null default '{}'::jsonb"), "the full structured world seed must be persisted with its world record");
  assert.ok(sql.toLowerCase().includes("enable row level security"));
  assert.ok(sql.includes("can_access_project(project_id)"));
  assert.ok(sql.includes("can_edit_project(project_id)"));
  assert.ok(sql.includes("values ('cinemaswarm-media', 'cinemaswarm-media', false"));
  assert.ok(sql.includes("project members can read media objects"));
  assert.ok(sql.includes("project editors can upload media objects"));
  assert.ok(sql.includes("split_part(name, '/', 1) ~*"));
  assert.equal(sql.split("~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'").length - 1, 5, "all five storage UUID checks must be anchored and quoted");
  assert.ok(sql.includes("reviewers can record review decisions"));
  assert.ok(sql.includes("project admins can delete review decisions"));
  assert.ok(sql.includes("project_members_protect_owner"));
  assert.ok(sql.includes("prevent_project_owner_change"));
  assert.ok(sql.includes("create schema if not exists private"));
  assert.ok(sql.includes("function private.has_project_role"));
  assert.ok(sql.includes("function private.can_access_project"));
  assert.ok(sql.includes("set search_path = pg_catalog, public"), "private helper functions must use a trusted search path");
  assert.ok(sql.includes("grant usage on schema private to authenticated, service_role"));
  assert.ok(sql.includes("revoke all on function private.add_project_owner_membership()"));
  assert.ok(sql.includes("revoke all on function private.protect_owner_membership()"));
  assert.ok(!/create or replace function public\\.[\\s\\S]{0,200}security definer/i.test(sql), "SECURITY DEFINER routines must not be exposed in public");
  assert.equal((sql.match(/\$\$/g) || []).length % 2, 0, "PL/pgSQL dollar quote delimiters must be paired");
  assert.ok(!/\b(?:as|do)\s+\$(?!\$)/i.test(sql), "PL/pgSQL blocks must use complete dollar-quote openers");
  assert.ok(!/^\s*\$;\s*$/m.test(sql), "single-dollar PL/pgSQL terminators are invalid");
});

test("syncable registries expose stable unique project-scoped client keys", async () => {
  const sql = await readFile(migrationUrl, "utf8");
  for (const table of [
    "worlds", "characters", "episodes", "panels", "character_states",
    "media_assets", "sound_cues", "review_decisions", "generation_jobs"
  ]) {
    const start = sql.indexOf("create table public." + table + " (");
    const end = sql.indexOf("\n);", start);
    assert.ok(start >= 0 && end > start, "could not locate " + table);
    const definition = sql.slice(start, end);
    assert.ok(definition.includes("client_key text not null"), table + " requires a stable client key");
    assert.ok(definition.includes("unique (project_id, client_key)"), table + " requires a project-scoped client-key constraint");
  }
});

test("agent registry schema persists lifecycle, autonomy, permissions and private visibility", async () => {
  const sql = await readFile(agentMigrationUrl, "utf8");
  assert.ok(sql.includes("create table if not exists public.agent_profiles"));
  assert.ok(sql.includes("lifecycle_state text not null"));
  assert.ok(sql.includes("autonomy_level text not null"));
  assert.ok(sql.includes("permission_tier text not null"));
  assert.ok(sql.includes("profile jsonb not null"));
  assert.ok(sql.includes("unique (project_id, client_key)"));
  assert.ok(sql.includes("check (visibility <> 'private' or public_listing = false)"));
  assert.ok(sql.includes("enable row level security"));
  assert.ok(sql.includes("private.can_access_project(project_id)"));
  assert.ok(sql.includes("private.can_edit_project(project_id)"));
  assert.ok(sql.includes("private.can_admin_project(project_id)"));
  assert.ok(sql.includes("project members can read agent profiles"));
  assert.ok(sql.includes("project editors can update agent profiles"));
});

test("composite optional foreign keys only null the optional relationship column", async () => {
  const sql = await readFile(migrationUrl, "utf8");
  for (const action of [
    "on delete set null (world_id)",
    "on delete set null (episode_id)",
    "on delete set null (panel_id)",
    "on delete set null (media_asset_id)"
  ]) {
    assert.ok(sql.toLowerCase().includes(action), "missing safe composite action: " + action);
  }
});

test("root Vercel workspace serves the Studio Vite bundle with SPA route fallback", async () => {
  const config = JSON.parse(await readFile(vercelUrl, "utf8"));
  const workspace = JSON.parse(await readFile(rootPackageUrl, "utf8"));
  assert.equal(config.framework, "vite");
  assert.equal(config.installCommand, "npm install --no-audit --no-fund");
  assert.equal(config.buildCommand, "npm run build");
  assert.equal(config.outputDirectory, "studio-ui/dist");
  assert.deepEqual(config.rewrites, [{ source: "/(.*)", destination: "/index.html" }]);
  assert.ok(workspace.workspaces.includes("studio-ui"));
  assert.equal(workspace.scripts.build, "npm --workspace cinemaswarm-studio-ui run build");
});

test("nested Vercel config also supports Studio as the explicit project root", async () => {
  const config = JSON.parse(await readFile(studioVercelUrl, "utf8"));
  assert.equal(config.framework, "vite");
  assert.equal(config.buildCommand, "npm run build");
  assert.equal(config.outputDirectory, "dist");
  assert.deepEqual(config.rewrites, [{ source: "/(.*)", destination: "/index.html" }]);
});
