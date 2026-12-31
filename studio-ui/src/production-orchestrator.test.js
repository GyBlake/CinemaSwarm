import test from "node:test";
import assert from "node:assert/strict";
import { evaluateProductionRun } from "./production-orchestrator.js";

const world = { id: "w1", logline: "A world", canon: "Rules" };
const episode = { id: "e1", worldId: "w1", number: 1 };
const panel = { id: "p1", episodeId: "e1", beat: "A beat", shot: "A shot", videoPrompt: "A sufficiently detailed cinematic prompt for this shot." };

test("production checklist is scoped to the selected world's episodes and panels", () => {
  const result = evaluateProductionRun("w1", {
    worlds: [world, { id: "w2", logline: "Other", canon: "Other" }],
    characters: [{ id: "c1", worldId: "w1" }, { id: "c2", worldId: "w2" }],
    episodes: [episode, { id: "e2", worldId: "w2" }],
    panels: [panel, { id: "p2", episodeId: "e2", beat: "Wrong world", shot: "Wrong world" }],
    assets: [], cues: [], reviews: []
  });
  assert.equal(result[0].status, "complete");
  assert.equal(result.find((stage) => stage.id === "episodes").count, 1);
  assert.equal(result.find((stage) => stage.id === "scenes").count, 1);
});

test("downstream stages remain blocked until upstream work is complete", () => {
  const result = evaluateProductionRun("w1", { worlds: [world], characters: [], episodes: [], panels: [], assets: [], cues: [], reviews: [] });
  assert.equal(result[0].status, "ready");
  assert.equal(result.find((stage) => stage.id === "cast").status, "blocked");
  assert.equal(result.find((stage) => stage.id === "episodes").status, "blocked");
});

test("archive is not complete without a recorded location", () => {
  const result = evaluateProductionRun("w1", { worlds: [world], characters: [{ id: "c1", worldId: "w1" }], episodes: [], panels: [], assets: [], cues: [], reviews: [] }, { stageStates: { archive: { completedAt: new Date().toISOString(), location: "" } } });
  assert.notEqual(result.at(-1).status, "complete");
});

test("a later workspace edit invalidates an older archive receipt", () => {
  const result = evaluateProductionRun("w1", {
    worlds: [{ ...world, updatedAt: "2026-12-20T12:00:00.000Z" }],
    characters: [{ id: "c1", worldId: "w1", createdAt: "2026-12-20T10:00:00.000Z" }],
    episodes: [], panels: [], assets: [], cues: [], reviews: []
  }, { stageStates: { archive: { completedAt: "2026-12-20T11:00:00.000Z", location: "backup.zip" } } });
  assert.notEqual(result.at(-1).status, "complete");
});

test("missing identity and screenplay prevent later evidence from advancing gates", () => {
  const workspace = { worlds: [world], characters: [{id: "c1", worldId: "w1", referenceAssetIds: ["a1"]}], episodes: [episode], panels: [panel], assets: [], cues: [], reviews: [] };
  let result = evaluateProductionRun("w1", workspace);
  assert.equal(result.find(s => s.id === "episodes").status, "blocked");
  assert.equal(result.find(s => s.id === "scenes").status, "blocked");
  workspace.assets.push({id: "a1", kind: "Image", characterId: "c1", assetRole: "Character reference", imageApprovalStatus: "Approved"});
  result = evaluateProductionRun("w1", workspace);
  assert.equal(result.find(s => s.id === "cast").status, "complete");
  assert.equal(result.find(s => s.id === "scripts").status, "ready");
  assert.equal(result.find(s => s.id === "scenes").status, "blocked");
  workspace.episodes[0] = {...episode, canonicalScriptDraft: "First-pass screenplay text"};
  result = evaluateProductionRun("w1", workspace);
  assert.equal(result.find(s => s.id === "scripts").status, "complete");
  assert.equal(result.find(s => s.id === "scenes").status, "complete");
  assert.match(result.find(s => s.id === "scripts").detail, /approval is not inferred/);
});

test("the world target and per-episode panel coverage prevent premature completion", () => {
  const workspace = { worlds: [{...world, episodeTarget: 2}], characters: [{id:"c1",worldId:"w1",avatarAssetId:"a1"}], episodes:[{...episode, scriptDraft:"Draft one"}], panels:[panel], assets:[{id:"a1",kind:"Image",imageApprovalStatus:"Approved"}], cues:[], reviews:[] };
  let result=evaluateProductionRun("w1",workspace);
  assert.equal(result.find(s=>s.id==="episodes").status,"ready");
  workspace.episodes.push({id:"e2",worldId:"w1",number:2,scriptDraft:"Draft two"});
  result=evaluateProductionRun("w1",workspace);
  assert.equal(result.find(s=>s.id==="episodes").status,"complete");
  assert.equal(result.find(s=>s.id==="scripts").status,"complete");
  assert.equal(result.find(s=>s.id==="scenes").status,"ready");
});
