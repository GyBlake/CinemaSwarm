import test from "node:test";
import assert from "node:assert/strict";
import { buildMediaBrief, formatHiggsfieldHandoff } from "./media-engine.js";

const workspace = {
  episodes: [{ id: "e1", number: 1, title: "The Unclassified" }],
  panels: [{ id: "p1", episodeId: "e1", number: 1, title: "First Light", beat: "Jelani casts off.", characterNames: ["Jelani"], videoPrompt: "A full cinematic tracking prompt with detailed action, camera movement, lighting and continuity." }],
  characters: [{ id: "c1", name: "Jelani", identity: "Same face", appearance: "Approved fisherman-era appearance", avatarAssetId: "a1", referenceAssetIds: ["a1"] }],
  assets: [
    { id: "a1", name: "Jelani canon", kind: "Image", assetRole: "Character reference", imageApprovalStatus: "Approved" },
    { id: "a2", name: "Moodboard", kind: "Image", imageApprovalStatus: "Pending review" }
  ]
};

test("compiles a continuity-aware Higgsfield brief without changing source records", () => {
  const brief = buildMediaBrief({
    task: "video", prompt: "A continuous cinematic tracking shot as Jelani casts off.",
    episodeId: "e1", panelId: "p1", characterIds: ["c1"],
    referenceAssetIds: ["a1", "a2"], aspectRatio: "16:9", durationSeconds: 8
  }, workspace);
  assert.equal(brief.provider, "Higgsfield");
  assert.equal(brief.panel.title, "First Light");\n  assert.equal(brief.characters[0].name, "Jelani");\n  assert.ok(brief.references.some((asset) => asset.assetId === "a1"));
  assert.deepEqual(brief.characters[0].approvedReferenceAssetIds, ["a1"]);
  assert.equal(brief.references.find((asset) => asset.assetId === "a2").approval, "Pending review");
  assert.equal(brief.execution.providerUploadRequired, true);
  assert.equal(workspace.assets.length, 2);
  assert.match(formatHiggsfieldHandoff(brief), /upload to Higgsfield before use/);
});

test("rejects missing prompts and panels from another episode", () => {
  assert.throws(() => buildMediaBrief({ task: "image", prompt: "short" }, workspace), /at least 12/);
  assert.throws(() => buildMediaBrief({
    task: "image", prompt: "A cinematic image of the ocean at dawn.",
    episodeId: "e1", panelId: "other"
  }, workspace), /belong to the selected episode/);
});
