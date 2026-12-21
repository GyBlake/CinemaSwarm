import test from "node:test";
import assert from "node:assert/strict";
import { scopeWorkspaceToWorld } from "./world-scope.js";

test("selected story estate scopes episodes, cast, panels, media, cues, reviews and continuity together", () => {
  const workspace = {
    worlds: [{ id: "world-jelani" }, { id: "world-transmigration-phantom-kernel" }],
    characters: [
      { id: "jelani", worldId: "world-jelani", referenceAssetIds: ["jelani-face"] },
      { id: "phantom-seed", worldId: "world-transmigration-phantom-kernel", referenceAssetIds: ["phantom-face"] }
    ],
    episodes: [
      { id: "jelani-e01", worldId: "world-jelani", number: 1 },
      { id: "phantom-e01", worldId: "world-transmigration-phantom-kernel", number: 1 }
    ],
    panels: [
      { id: "jelani-p01", episodeId: "jelani-e01" },
      { id: "phantom-p01", episodeId: "phantom-e01" }
    ],
    characterStates: [
      { id: "jelani-state", characterId: "jelani", episodeId: "jelani-e01" },
      { id: "phantom-state", characterId: "phantom-seed", episodeId: "phantom-e01" }
    ],
    assets: [
      { id: "jelani-face", kind: "Image", characterId: "jelani" },
      { id: "jelani-shot", kind: "Image", panelId: "jelani-p01" },
      { id: "phantom-face", kind: "Image", characterId: "phantom-seed" },
      { id: "phantom-shot", kind: "Image", panelId: "phantom-p01" }
    ],
    cues: [
      { id: "jelani-score", episodeId: "jelani-e01" },
      { id: "phantom-score", episodeId: "phantom-e01" }
    ],
    reviews: [
      { id: "jelani-review", panelId: "jelani-p01" },
      { id: "phantom-review", panelId: "phantom-p01" }
    ],
    agents: [{ id: "shared-agent" }, { id: "phantom-agent", worldId: "world-transmigration-phantom-kernel" }]
  };

  const jelani = scopeWorkspaceToWorld(workspace, "world-jelani");
  assert.deepEqual(jelani.episodes.map((item) => item.id), ["jelani-e01"]);
  assert.deepEqual(jelani.characters.map((item) => item.id), ["jelani"]);
  assert.deepEqual(jelani.panels.map((item) => item.id), ["jelani-p01"]);
  assert.deepEqual(jelani.assets.map((item) => item.id).sort(), ["jelani-face", "jelani-shot"]);
  assert.deepEqual(jelani.cues.map((item) => item.id), ["jelani-score"]);
  assert.deepEqual(jelani.reviews.map((item) => item.id), ["jelani-review"]);
  assert.deepEqual(jelani.characterStates.map((item) => item.id), ["jelani-state"]);
  assert.deepEqual(jelani.agents.map((item) => item.id), ["shared-agent"]);
  assert.equal(workspace.episodes.length, 2, "scoping must not mutate the global workspace");
});

test("no selected estate preserves the unfiltered workspace for the global directory", () => {
  const workspace = { worlds: [], characters: [{ id: "c" }], episodes: [{ id: "e" }], panels: [], characterStates: [], assets: [], cues: [], reviews: [], agents: [] };
  assert.equal(scopeWorkspaceToWorld(workspace, ""), workspace);
});
