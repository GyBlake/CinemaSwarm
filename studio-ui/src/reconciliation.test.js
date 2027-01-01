import test from "node:test";
import assert from "node:assert/strict";
import { scopeWorkspaceToWorld } from "./world-scope.js";
import { NAV, SITEMAP_SECTIONS, PRODUCTION_MAP_STAGES } from "./navigation.js";

test("production ledger and agent governance survive together, without leaking across estates", () => {
  const empty = { worlds: [], characters: [], episodes: [], panels: [], characterStates: [], assets: [], cues: [], reviews: [] };
  const workspace = { ...empty, worlds: [{id: "a"}, {id: "b"}], agents: [{id: "global"}, {id: "a-agent", worldId: "a"}, {id: "b-agent", worldId: "b"}], productionRuns: [{id: "a-run", worldId: "a"}, {id: "b-run", worldId: "b"}] };
  const a = scopeWorkspaceToWorld(workspace, "a");
  const b = scopeWorkspaceToWorld(workspace, "b");
  assert.deepEqual(a.productionRuns.map(r => r.id), ["a-run"]);
  assert.deepEqual(b.productionRuns.map(r => r.id), ["b-run"]);
  assert.deepEqual(a.agents.map(r => r.id), ["global", "a-agent"]);
  assert.deepEqual(b.agents.map(r => r.id), ["global", "b-agent"]);
  assert.equal(workspace.productionRuns.length, 2);
  for (const pages of [NAV.map(([label]) => label), SITEMAP_SECTIONS.flatMap(s => s.pages), PRODUCTION_MAP_STAGES.flatMap(s => s.pages)]) {
    assert.equal(pages.filter(p => p === "Production Run").length, 1);
    assert.equal(pages.filter(p => p === "Agent Registry").length, 1);
  }
});
