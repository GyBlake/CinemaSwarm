import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const migrationUrl = new URL("../../supabase/migrations/202612010001_studio_core.sql", import.meta.url);
const vercelUrl = new URL("../../vercel.json", import.meta.url);

test("cloud schema includes all core production registries", async () => {
  const sql = await readFile(migrationUrl, "utf8");
  for (const table of [
    "studio_projects", "project_members", "worlds", "characters",
    "episodes", "panels", "character_states", "media_assets",
    "asset_versions", "sound_cues", "review_decisions", "generation_jobs"
  ]) {
    assert.match(sql, new RegExp("create table public\\." + table + "\\b", "i"), table + " table missing");
  }
});

test("cloud schema enables row-level security on project data and media storage", async () => {
  const sql = await readFile(migrationUrl, "utf8");
  assert.match(sql, /enable row level security/i);
  assert.match(sql, /can_access_project\\(project_id\\)/i);
  assert.match(sql, /can_edit_project\\(project_id\\)/i);
  assert.match(sql, /values \\('cinemaswarm-media', 'cinemaswarm-media', false/i);
  assert.match(sql, /project members can read media objects/i);
  assert.match(sql, /project editors can upload media objects/i);
  assert.match(sql, /split_part\\(name, '\/', 1\\) ~\\*/i);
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

test("Vercel serves the Studio Vite bundle with SPA route fallback", async () => {
  const config = JSON.parse(await readFile(vercelUrl, "utf8"));
  assert.equal(config.buildCommand, "npm --prefix studio-ui run build");
  assert.equal(config.outputDirectory, "studio-ui/dist");
  assert.deepEqual(config.rewrites, [{ source: "/(.*)", destination: "/index.html" }]);
});
