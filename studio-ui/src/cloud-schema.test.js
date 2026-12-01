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
    assert.ok(sql.toLowerCase().includes("create table public." + table), table + " table missing");
  }
});

test("cloud schema enables row-level security and private project-scoped media", async () => {
  const sql = await readFile(migrationUrl, "utf8");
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
