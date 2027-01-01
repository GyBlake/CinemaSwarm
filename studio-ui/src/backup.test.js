import test from "node:test";
import assert from "node:assert/strict";
import { strFromU8, unzipSync } from "fflate";
import { createWorkspaceBackup, restoreWorkspaceBackup } from "./backup.js";
import { AGENT_GOVERNANCE_V1 } from "./seeds/agent-governance-v1.js";
import { indexedDB } from "fake-indexeddb";
import { initializeDatabase, readWorkspace } from "./db.js";

globalThis.indexedDB = indexedDB;

const emptyWorkspace = {
  worlds: [], characters: [], episodes: [], panels: [], characterStates: [], assets: [], cues: [], reviews: [], agents: []
};

test("fresh workspace imports Jelani World Seed 001 without replacing legacy production records", async () => {
  const workspace = await initializeDatabase();
  assert.equal(workspace.worlds.length, 4);
  assert.ok(workspace.worlds.some((item) => item.id === "world-through-the-dust-duat"), "the Duat story estate is registered alongside the original worlds");
  const world = workspace.worlds.find((item) => item.id === "world-jelani");
  assert.equal(world.displayTitle, "Jelani: The Abyssal Sovereign");
  assert.equal(world.seedVersion, "1.0");
  assert.equal(world.seedData.domains.length, 7);
  assert.equal(world.seedData.registry.protagonistResult, "CLASSIFICATION: UNDETERMINED.");
  assert.equal(world.seedData.longFormNarrative.sceneDetailNotes.length, 27);
  assert.ok(world.seedData.longFormNarrative.sceneDetailNotes.some((beat) => beat.title === "The Return to the World"));
  assert.equal(world.seedData.franchiseExpansion.length, 7);
  assert.ok(workspace.characters.length >= 17, "the original Jelani cast remains present alongside isolated imported cast records");
  assert.ok(workspace.characters.some((character) => character.id === "character-old-marrow"));
  assert.ok(workspace.characters.some((character) => character.id === "character-admiral-vale"));
  const jelani = workspace.characters.find((character) => character.id === "character-jelani");
  assert.equal(jelani?.name, "Jelani");
  assert.match(jelani.identity, /high-seas trade/);
  assert.equal(jelani.visualIdentityLock.status, "APPROVED PRIMARY CASTING IDENTITY");
  assert.equal(jelani.visualIdentityLock.originalSha256, "1e6851457f1944c7c024e896d89a2622e144492dbbfcf14c3837433eda37f9d4");
  assert.ok(jelani.referenceAssetIds.includes("asset-jelani-casting-v1"));
  assert.equal(workspace.episodes.length, 162, "Jelani production episodes, both five-clip source arcs, and the 150-episode Duat estate are registered");
  assert.equal(workspace.episodes.filter((episode) => episode.worldId === "world-through-the-dust-duat").length, 150);
  const pilot = workspace.episodes.find((episode) => episode.id === "jelani-s01-e01" && episode.title === "The Unclassified");
  assert.ok(pilot);
  assert.equal(pilot.screenplay.scenes.length, 8);
  assert.equal(pilot.screenplay.runtimeSeconds, null, "the source does not establish a locked pilot runtime");
  assert.equal(pilot.screenplay.scenes[5].dialogue.length, 3);
  assert.match(pilot.screenplay.scenes[7].internalThought, /find my own/);
  assert.equal(workspace.assets.length, 3, "Jelani casting preview, Duat asset plan document and pending-review Threshold concept are registered");
  const jelaniCastingAsset = workspace.assets.find((asset) => asset.id === "asset-jelani-casting-v1");
  assert.ok(jelaniCastingAsset);
  assert.equal(workspace.assets.find(asset => asset.id === "ENV-003-THRESHOLD-HALL-CONCEPT-V1").imageApprovalStatus, "Pending review");
  assert.equal(jelaniCastingAsset.id, "asset-jelani-casting-v1");
  assert.equal(jelaniCastingAsset.approvalStatus, "APPROVED PRIMARY CASTING IDENTITY");
  assert.equal(jelaniCastingAsset.imageApprovalStatus, "Approved");
  assert.equal(jelaniCastingAsset.assetRole, "Character reference");
  assert.equal(jelaniCastingAsset.characterId, "character-jelani");
  assert.ok(jelaniCastingAsset.imageApprovalHistory.some((entry) => entry.to === "Approved" && /display-sized preview derivative/.test(entry.notes)));
  assert.equal(jelaniCastingAsset.originalSha256, "1e6851457f1944c7c024e896d89a2622e144492dbbfcf14c3837433eda37f9d4");
  assert.equal(jelaniCastingAsset.blob.type, "image/webp");
  assert.ok(jelaniCastingAsset.size > 1000);
  assert.ok(workspace.panels.find((panel) => panel.id === "jelani-s01-e01-p001").cameraPlan.lens);
  assert.ok(workspace.panels.find((panel) => panel.id === "jelani-s01-e01-p008").cameraPlan.coverage.length > 0);
  assert.ok(workspace.episodes.some((episode) => episode.id === "jelani-s01-e05"));
  assert.equal(workspace.panels.length, 771, "legacy Jelani panels plus 760 imported Duat textual shot plans are retained");
  assert.equal(workspace.panels.filter((panel) => panel.id.startsWith("duat-s")).length, 760);
  assert.equal(workspace.panels.filter((panel) => panel.episodeId === "jelani-s01-e01").length, 8);
  assert.equal(workspace.panels.filter((panel) => panel.episodeId === "jelani-s01-e05").length, 3);
  assert.equal(workspace.characterStates.length, 151, "legacy character state plus 150 imported Duat continuity deltas are retained");
  assert.equal(workspace.characterStates.filter((state) => state.id.startsWith("duat-state-e")).length, 150);
  assert.ok(workspace.characterStates.some((state) => state.panelId === "jelani-s01-e01-p002"), "the legacy Jelani panel state remains present alongside Duat episode states");
  assert.equal(workspace.reviews.length, 33);
  assert.ok(workspace.reviews.every((review) => ["Narrative", "Canon integrity", "Visual continuity"].includes(review.discipline)));
  assert.ok(workspace.cues.some((cue) => cue.title === "Breakwater score bed" && cue.durationSeconds === 480));

  const repeated = await initializeDatabase();
  assert.equal(repeated.characters.length, workspace.characters.length, "world and cast imports must be idempotent");
  assert.equal(repeated.assets.length, 3, "Jelani preview, Duat asset plan and Threshold concept must not duplicate");
  assert.equal(repeated.assets.find((asset) => asset.id === "asset-jelani-casting-v1").imageApprovalStatus, "Approved", "the casting reference must remain approved after repeat initialization");
  assert.equal(repeated.assets.find((asset) => asset.id === "asset-jelani-casting-v1").imageApprovalHistory.length, 1, "the approval migration must not duplicate history entries");
  assert.equal(repeated.episodes.find((episode) => episode.id === "jelani-s01-e01").screenplay.scenes.length, 8, "screenplay import must be idempotent");
  assert.equal(repeated.panels.length, 771, "re-opening the Studio must not duplicate legacy or Duat panels");
  assert.equal(repeated.characterStates.length, 151, "re-opening the Studio must not duplicate episode continuity states");
  assert.equal(repeated.cues.filter((cue) => cue.id.startsWith("duat-score-e") || cue.id.startsWith("duat-sfx-e")).length, 300, "re-opening the Studio must not duplicate Duat audio cue plans");
  assert.equal(repeated.reviews.length, 793, "re-opening the Studio must not duplicate legacy and Duat panel review gates");
  assert.equal(repeated.reviews.filter((review) => review.panelId?.startsWith("duat-s")).length, 760, "each Duat storyboard shot retains its canon review gate");
});

test("backup archive contains every workspace registry and original media bytes", async () => {
  const original = new Blob(["cinemaswarm-media-payload"], { type: "image/png" });
  const workspace = {
    ...emptyWorkspace,
    worlds: [{ id: "world-1", name: "Test world" }],
    assets: [{ id: "asset-1", name: "seed.png", mime: "image/png", size: original.size, blob: original }],
    agents: [AGENT_GOVERNANCE_V1.agents[0]],
    productionRuns: [{ id: "run-1", worldId: "world-1", stageStates: {} }]
  };
  const bytes = await createWorkspaceBackup(workspace);
  const archive = unzipSync(bytes);
  assert.ok(archive["manifest.json"]);
  const manifest = JSON.parse(strFromU8(archive["manifest.json"]));
  assert.equal(manifest.format, "cinemaswarm-studio-backup");
  assert.equal(manifest.version, 2);
  assert.equal(manifest.workspace.worlds[0].name, "Test world");
  assert.equal(manifest.workspace.agents[0].id, "agent-siren");
  assert.equal(manifest.workspace.productionRuns[0].worldId, "world-1");
  assert.deepEqual(manifest.workspace.agents[0].jurisdiction.allowedDomains, ["companion", "assistant"]);
  assert.equal(manifest.mediaCount, 1);
  const mediaPath = manifest.workspace.assets[0].blobPath;
  assert.ok(mediaPath.startsWith("media/"));
  assert.equal(new TextDecoder().decode(archive[mediaPath]), "cinemaswarm-media-payload");
  assert.equal("blob" in manifest.workspace.assets[0], false);
});

test("restore rejects a non-ZIP file with a clear error", async () => {
  await assert.rejects(
    restoreWorkspaceBackup(new Blob(["not a zip"])),
    /readable ZIP archive/
  );
});

test("restore rejects a ZIP without the workspace manifest", async () => {
  const { zipSync, strToU8 } = await import("fflate");
  const bytes = zipSync({ "readme.txt": strToU8("not a CinemaSwarm backup") });
  await assert.rejects(
    restoreWorkspaceBackup(new Blob([bytes])),
    /manifest is missing/
  );
});

test("restore rejects an unsupported backup format before touching storage", async () => {
  const { zipSync, strToU8 } = await import("fflate");
  const bytes = zipSync({ "manifest.json": strToU8(JSON.stringify({ format: "unknown", version: 1, workspace: {} })) });
  await assert.rejects(
    restoreWorkspaceBackup(new Blob([bytes])),
    /Unsupported backup format/
  );
});

test("restore replaces local registries and restores original media", async () => {
  const source = new Blob(["restore-me"], { type: "audio/mpeg" });
  const workspace = {
    worlds: [{ id: "restored-world", name: "Restored world" }],
    characters: [{ id: "restored-character", name: "Jelani" }],
    episodes: [{ id: "restored-episode", worldId: "restored-world", number: 1, title: "One" }],
    panels: [{ id: "restored-panel", episodeId: "restored-episode", number: 1, title: "One" }],
    characterStates: [{ id: "restored-state", characterId: "restored-character", panelId: "restored-panel", wardrobe: "Test costume" }],
    assets: [{ id: "restored-asset", name: "track.mp3", mime: "audio/mpeg", size: source.size, blob: source }],
    cues: [{ id: "restored-cue", title: "Theme", assetId: "restored-asset" }],
    reviews: [{ id: "restored-review", panelId: "restored-panel", discipline: "Canon integrity", status: "Not reviewed" }]
  };
  const archive = await createWorkspaceBackup(workspace);
  const result = await restoreWorkspaceBackup(new Blob([archive]));
  assert.equal(result.assets, 1);
  const restored = await readWorkspace();
  assert.equal(restored.worlds[0].name, "Restored world");
  assert.equal(restored.characters[0].name, "Jelani");
  assert.equal(restored.episodes[0].title, "One");
  assert.equal(restored.characterStates[0].wardrobe, "Test costume");
  assert.equal(restored.panels[0].id, "restored-panel");
  assert.equal(restored.cues[0].assetId, "restored-asset");
  assert.equal(restored.reviews[0].discipline, "Canon integrity");
  assert.equal(await restored.assets[0].blob.text(), "restore-me");
});

test("version 1 backup migrates forward with empty character registries", async () => {
  const { zipSync, strToU8 } = await import("fflate");
  const v1 = {
    format: "cinemaswarm-studio-backup",
    version: 1,
    workspace: {
      worlds: [], episodes: [], panels: [], assets: [], cues: [], reviews: []
    }
  };
  const bytes = zipSync({ "manifest.json": strToU8(JSON.stringify(v1)) });
  const result = await restoreWorkspaceBackup(new Blob([bytes]));
  assert.equal(result.characters, 0);
  assert.equal(result.characterStates, 0);
  assert.equal(result.agents, 0);
  assert.equal(result.productionRuns, 0);
  const restored = await readWorkspace();
  assert.deepEqual(restored.characters, []);
  assert.deepEqual(restored.characterStates, []);
  assert.deepEqual(restored.agents, []);
  assert.deepEqual(restored.productionRuns, []);
});


test("image approval migration preserves existing decisions and notes", async () => {
  await initializeDatabase();
  const { saveRecord } = await import("./db.js");
  await saveRecord("assets", {
    id: "asset-review-candidate",
    name: "candidate-frame.png",
    kind: "Image",
    mime: "image/png",
    size: 12,
    blob: new Blob(["candidate"], { type: "image/png" }),
    imageApprovalStatus: "Needs revision",
    imageApprovalNotes: "Face continuity needs correction.",
    imageApprovalHistory: [{ id: "existing-decision", from: "Pending review", to: "Needs revision", at: "2026-12-09T00:00:00.000Z", reviewer: "Creator", notes: "Face continuity needs correction." }]
  });
  const workspace = await readWorkspace();
  const candidate = workspace.assets.find((asset) => asset.id === "asset-review-candidate");
  assert.equal(candidate.imageApprovalStatus, "Needs revision");
  assert.equal(candidate.imageApprovalNotes, "Face continuity needs correction.");
  assert.equal(candidate.imageApprovalHistory.length, 1);
});
