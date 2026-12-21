import test from "node:test";
import assert from "node:assert/strict";
import { getCloudConfig, pushWorkspaceSnapshot, validateWorkspaceSnapshot } from "./cloud.js";
import { AGENT_GOVERNANCE_V1 } from "./seeds/agent-governance-v1.js";

test("cloud configuration accepts the current Supabase publishable key", () => {
  const config = getCloudConfig({
    VITE_SUPABASE_URL: "https://example-project.supabase.co/",
    VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_example",
    VITE_SUPABASE_STORAGE_BUCKET: "cinemaswarm-media"
  });
  assert.equal(config.url, "https://example-project.supabase.co");
  assert.equal(config.anonKey, "sb_publishable_example");
  assert.equal(config.bucket, "cinemaswarm-media");
  assert.equal(config.configured, true);
});

test("cloud configuration accepts a legacy anon key and applies the private bucket default", () => {
  const config = getCloudConfig({
    VITE_SUPABASE_URL: "https://example-project.supabase.co",
    VITE_SUPABASE_ANON_KEY: "legacy-anon-example"
  });
  assert.equal(config.anonKey, "legacy-anon-example");
  assert.equal(config.bucket, "cinemaswarm-media");
  assert.equal(config.configured, true);
});

test("cloud configuration remains disabled until both public values are present", () => {
  assert.equal(getCloudConfig({}).configured, false);
  assert.equal(getCloudConfig({ VITE_SUPABASE_URL: "https://example.supabase.co" }).configured, false);
  assert.equal(getCloudConfig({ VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_example" }).configured, false);
});



const project = { id: "00000000-0000-4000-8000-000000000010", name: "CinemaSwarm" };
const user = { id: "00000000-0000-4000-8000-000000000020" };

function validWorkspace() {
  const image = new Blob(["art"], { type: "image/png" });
  return {
    worlds: [{ id: "world-jelani", name: "Jelani", genre: "Afro-Caribbean mythic sci-fi fantasy", canon: "Trade, not rulership.", seedData: { domains: [{ name: "The Littoral" }], thesis: "The Registry asks what rank he deserves. The ocean asks what he can become." } }],
    characters: [{ id: "character-jelani", worldId: "world-jelani", name: "Jelani", identity: "Unlicensed Maroon sea captain", referenceAssetIds: ["asset-jelani-reference"] }],
    episodes: [{ id: "episode-01", worldId: "world-jelani", number: 1, title: "Episode 01", targetRuntime: "6–8 min" }],
    panels: [{ id: "panel-001", episodeId: "episode-01", number: 1, title: "First panel", beat: "The auction opens.", shot: "Wide establishing frame.", audio: "Harbor ambience." }],
    characterStates: [{ id: "state-001", characterId: "character-jelani", episodeId: "episode-01", panelId: "panel-001", wardrobe: "Unset", assetIds: ["asset-jelani-reference"] }],
    assets: [{ id: "asset-jelani-reference", name: "jelani-reference.png", kind: "Image", mime: "image/png", size: image.size, blob: image, episodeId: "episode-01", panelId: "panel-001", tags: [], referenceAssetIds: [] }],
    cues: [{ id: "cue-score", title: "Continuous score bed", category: "Score", episodeId: "episode-01", panelId: "panel-001", assetId: "asset-jelani-reference", startSeconds: 0, durationSeconds: 480, gainDb: -20, fadeInSeconds: 8, fadeOutSeconds: 10, loop: true, duckUnderDialogue: true, notes: "Editorial cue brief", status: "Briefed" }],
    reviews: [
      { id: "review-narrative", panelId: "panel-001", discipline: "Narrative", status: "Not reviewed", notes: "" },
      { id: "review-canon", panelId: "panel-001", discipline: "Canon integrity", status: "Pass", notes: "Canon checked." },
      { id: "review-visual", panelId: "panel-001", discipline: "Visual continuity", status: "Not reviewed", notes: "" }
    ],
    agents: []
  };
}

function createMockSupabase() {
  const calls = [];
  const uploads = [];
  return {
    calls,
    uploads,
    from(table) {
      const query = {
        table,
        mode: "select",
        rows: [],
        upsert(rows, options) { this.mode = "upsert"; this.rows = rows; this.options = options; return this; },
        select(columns) { this.columns = columns; return this; },
        delete() { this.mode = "delete"; return this; },
        insert(rows) { calls.push({ table, mode: "insert", rows }); return Promise.resolve({ data: rows, error: null }); },
        eq(column, value) { this.filters ||= []; this.filters.push([column, value]); return this; },
        in(column, values) { this.filters ||= []; this.filters.push([column, values]); return this; },
        then(resolve, reject) {
          let result;
          if (this.mode === "upsert") {
            calls.push({ table, mode: "upsert", rows: this.rows, options: this.options });
            result = { data: this.rows.map((row) => ({ id: "cloud:" + table + ":" + row.client_key, client_key: row.client_key })), error: null };
          } else if (this.mode === "delete") {
            calls.push({ table, mode: "delete", filters: this.filters || [] });
            result = { data: null, error: null };
          } else {
            calls.push({ table, mode: "select", filters: this.filters || [] });
            result = { data: [], error: null };
          }
          return Promise.resolve(result).then(resolve, reject);
        }
      };
      return query;
    },
    storage: { from(bucket) { return { async upload(path, blob, options) { uploads.push({ bucket, path, size: blob.size, options }); return { data: { path }, error: null }; } }; } }
  };
}

test("preflight accepts a coherent local production graph", () => {
  const result = validateWorkspaceSnapshot(validWorkspace());
  assert.equal(result.valid, true);
  assert.equal(result.counts.worlds, 1);
  assert.equal(result.counts.characters, 1);
  assert.equal(result.counts.characterStates, 1);
  assert.equal(result.counts.reviews, 3);
});


test("preflight validates agent lifecycle, autonomy, permissions and jurisdiction", () => {
  const workspace = validWorkspace();
  workspace.agents = [AGENT_GOVERNANCE_V1.agents[0]];
  const result = validateWorkspaceSnapshot(workspace);
  assert.equal(result.counts.agents, 1);
  workspace.agents[0] = {
    ...workspace.agents[0],
    jurisdiction: { ...workspace.agents[0].jurisdiction, allowedDomains: [] }
  };
  assert.throws(() => validateWorkspaceSnapshot(workspace), /invalid governance profile/);
});

test("cloud snapshot syncs governed agent profiles to the project-scoped registry", async () => {
  const workspace = validWorkspace();
  const siren = AGENT_GOVERNANCE_V1.agents[0];
  workspace.agents = [siren];
  const client = createMockSupabase();
  const result = await pushWorkspaceSnapshot(workspace, project, user, { client, bucket: "test-private-media" });
  assert.equal(result.counts.agents, 1);
  const agentUpsert = client.calls.find((call) => call.table === "agent_profiles" && call.mode === "upsert");
  assert.equal(agentUpsert.rows[0].client_key, siren.id);
  assert.equal(agentUpsert.rows[0].primary_role, "companion");
  assert.equal(agentUpsert.rows[0].permission_tier, "P2_DRAFT");
  assert.equal(agentUpsert.rows[0].autonomy_level, "A3_PROACTIVE_DRAFT");
  assert.equal(agentUpsert.rows[0].public_listing, false);
  assert.deepEqual(agentUpsert.rows[0].profile, siren);
});

test("preflight rejects a panel linked to a missing episode", () => {
  const workspace = validWorkspace();
  workspace.panels[0].episodeId = "missing-episode";
  assert.throws(() => validateWorkspaceSnapshot(workspace), /missing episode/);
});

test("preflight rejects panel-level character state assigned to another episode", () => {
  const workspace = validWorkspace();
  workspace.episodes.push({ id: "episode-02", worldId: "world-jelani", number: 2, title: "Episode 02" });
  workspace.characterStates[0].episodeId = "episode-02";
  assert.throws(() => validateWorkspaceSnapshot(workspace), /must belong to the selected episode/);
});

test("cloud snapshot pushes media and project-scoped continuity relationships", async () => {
  const workspace = validWorkspace();
  const client = createMockSupabase();
  const result = await pushWorkspaceSnapshot(workspace, project, user, { client, bucket: "test-private-media" });
  assert.equal(result.counts.worlds, 1);
  const worldUpsert = client.calls.find((call) => call.table === "worlds" && call.mode === "upsert");
  assert.deepEqual(worldUpsert.rows[0].seed_data, workspace.worlds[0].seedData);
  assert.equal(result.counts.characters, 1);
  assert.equal(result.counts.episodes, 1);
  assert.equal(result.counts.panels, 1);
  assert.equal(result.counts.characterStates, 1);
  assert.equal(result.counts.assets, 1);
  assert.equal(result.counts.cues, 1);
  assert.equal(result.counts.reviews, 3);
  assert.equal(result.counts.characterReferences, 1);
  assert.equal(result.counts.characterStateEvidence, 1);
  assert.equal(client.uploads.length, 1);
  assert.equal(client.uploads[0].bucket, "test-private-media");
  assert.ok(client.uploads[0].path.startsWith(project.id + "/"));
  const characterLinks = client.calls.find((call) => call.table === "character_reference_assets" && call.mode === "insert");
  assert.equal(characterLinks.rows.length, 1);
  assert.equal(characterLinks.rows[0].reference_role, "canonical");
  const stateLinks = client.calls.find((call) => call.table === "character_state_assets" && call.mode === "insert");
  assert.equal(stateLinks.rows.length, 1);
  assert.equal(stateLinks.rows[0].purpose, "continuity_evidence");
  const cueUpsert = client.calls.find((call) => call.table === "sound_cues" && call.mode === "upsert");
  assert.equal(cueUpsert.rows[0].duration_ms, 480000);
  assert.equal(cueUpsert.rows[0].loop_to_duration, true);
});

test("cloud preflight catches missing canonical references", async () => {
  const workspace = validWorkspace();
  workspace.characters[0].referenceAssetIds = ["missing-asset"];
  await assert.rejects(pushWorkspaceSnapshot(workspace, project, user, { client: createMockSupabase() }), /missing canonical asset/);
});

test("snapshot validation accepts a linked production workspace", () => {
  const workspace = {
    worlds: [{ id: "world-1", name: "Jelani" }],
    characters: [{ id: "character-1", name: "Jelani", worldId: "world-1", referenceAssetIds: ["asset-1"] }],
    episodes: [{ id: "episode-1", worldId: "world-1", title: "Episode 01" }],
    panels: [{ id: "panel-1", episodeId: "episode-1", title: "Opening" }],
    characterStates: [{ id: "state-1", characterId: "character-1", episodeId: "episode-1", panelId: "panel-1", assetIds: ["asset-1"] }],
    assets: [{ id: "asset-1", name: "Jelani reference" }],
    cues: [{ id: "cue-1", episodeId: "episode-1", panelId: "panel-1", assetId: "asset-1", title: "Theme" }],
    reviews: [{ id: "review-1", panelId: "panel-1", discipline: "Canon integrity" }]
  };
  assert.equal(validateWorkspaceSnapshot(workspace).valid, true);
});

test("snapshot validation refuses panels that point to missing episodes", () => {
  const workspace = {
    worlds: [{ id: "world-1", name: "Jelani" }],
    characters: [], episodes: [],
    panels: [{ id: "panel-1", episodeId: "missing-episode", title: "Opening" }],
    characterStates: [], assets: [], cues: [], reviews: []
  };
  assert.throws(() => validateWorkspaceSnapshot(workspace), /missing episode/);
});

test("snapshot validation refuses character-state logs with cross-episode panel links", () => {
  const workspace = {
    worlds: [{ id: "world-1", name: "Jelani" }],
    characters: [{ id: "character-1", name: "Jelani" }],
    episodes: [{ id: "episode-1", worldId: "world-1", title: "Episode 01" }, { id: "episode-2", worldId: "world-1", title: "Episode 02" }],
    panels: [{ id: "panel-1", episodeId: "episode-2", title: "Other episode panel" }],
    characterStates: [{ id: "state-1", characterId: "character-1", episodeId: "episode-1", panelId: "panel-1" }],
    assets: [], cues: [], reviews: []
  };
  assert.throws(() => validateWorkspaceSnapshot(workspace), /must belong to the selected episode/);
});

test("snapshot validation rejects duplicate local IDs before any remote write", () => {
  const workspace = {
    worlds: [{ id: "world-1", name: "World one" }, { id: "world-1", name: "Duplicate" }],
    characters: [], episodes: [], panels: [], characterStates: [], assets: [], cues: [], reviews: []
  };
  assert.throws(() => validateWorkspaceSnapshot(workspace), /Duplicate local ID/);
});
