import test from "node:test";
import assert from "node:assert/strict";
import "fake-indexeddb/auto";
import { DUAT_SCRIPT_SEED_V1 } from "./seeds/duat-script-seed-v1.js";
import { DUAT_PACKET_MODULES, DUAT_SOURCE_INVENTORY } from "./seeds/duat-production-registry.generated.js";
import { compileEstate } from "./production-engine.js";
import { initializeDatabase, listRecords, rebuildWorldContextIndexes, saveRecord } from "./db.js";

test("full source import registers three isolated worlds and is idempotent", async () => {
  const first = await initializeDatabase();
  const worlds = new Map(first.worlds.map((world) => [world.id, world]));

  assert.equal(worlds.size, 4);
  assert.ok(worlds.has("world-jelani"));
  assert.ok(worlds.has("world-nexus-genesis"));
  assert.ok(worlds.has("world-transmigration-phantom-kernel"));
  assert.ok(worlds.has("world-through-the-dust-duat"));
  assert.equal(worlds.get("world-through-the-dust-duat").episodeTarget, 150);
  assert.equal(worlds.get("world-through-the-dust-duat").seasonCount, 3);

  const jelani = worlds.get("world-jelani");
  const nexus = worlds.get("world-nexus-genesis");
  const phantom = worlds.get("world-transmigration-phantom-kernel");

  assert.ok(jelani.seedData, "Jelani's native World Seed 001 dossier remains attached");
  assert.ok(jelani.sourceDossier.documents.some((doc) => doc.path === "seeds/pelagic-crown-jelani/series.txt"));
  assert.ok(nexus.sourceDossier.documents.some((doc) => doc.path === "seeds/nexus-genesis/series.txt"));
  assert.equal(phantom.sourceDossier.documents.length, 17);
  assert.equal(phantom.worldIndex.entities.length > 0, true);
  assert.equal(phantom.worldIndex.relationships.length > 0, true);
  assert.equal(phantom.worldIndex.chronology.length > 0, true);

  const manifest = JSON.parse(phantom.sourceDossier.documents.find((doc) => doc.path === "seeds/transmigration-phantom-kernel/source-manifest.json").content);
  const importedAuthoritativePaths = new Set(phantom.sourceDossier.documents.map((doc) => doc.path));
  for (const file of manifest.files) {
    assert.ok(importedAuthoritativePaths.has("apps/novel-forge/" + file.path), "missing manifest source: " + file.path);
  }

  for (const worldId of ["world-nexus-genesis", "world-transmigration-phantom-kernel"]) {
    assert.equal(first.episodes.filter((episode) => episode.worldId === worldId).length, 5);
  }
  const phantomCast = first.characters.filter((character) => character.worldId === "world-transmigration-phantom-kernel");
  assert.ok(phantomCast.length > 0);
  assert.ok(phantomCast.every((character) => character.id.startsWith("phantom-kernel-character-")));
  assert.ok(phantomCast.every((character) => character.canonicalAppearance.includes("Not established")));

  const counts = {
    worlds: first.worlds.length,
    episodes: first.episodes.length,
    characters: first.characters.length,
    phantomDocuments: phantom.sourceDossier.documents.length
  };
  const second = await initializeDatabase();
  assert.deepEqual({
    worlds: second.worlds.length,
    episodes: second.episodes.length,
    characters: second.characters.length,
    phantomDocuments: second.worlds.find((world) => world.id === "world-transmigration-phantom-kernel").sourceDossier.documents.length
  }, counts);
});


test("new microdrama estates automatically receive isolated context indexes", async () => {
  await initializeDatabase();
  const worldId = "world-test-microdrama-estate";
  await saveRecord("worlds", {
    id: worldId,
    name: "The Glass Orchard",
    genre: "speculative mystery",
    logline: "A cartographer discovers a city growing inside a glass fruit.",
    canon: "The city changes only when remembered.",
    status: "Draft",
    estateType: "microdrama",
    estateVersion: 1,
    createdFrom: "scratch"
  });
  await saveRecord("episodes", {
    id: "episode-glass-orchard-001",
    worldId,
    number: 1,
    title: "The First Seed",
    synopsis: "A cartographer maps the impossible orchard."
  });
  await saveRecord("characters", {
    id: "character-glass-orchard-cartographer",
    worldId,
    name: "Mara",
    role: "Cartographer",
    identity: "She remembers every street she has mapped."
  });
  await rebuildWorldContextIndexes();
  const estate = (await listRecords("worlds")).find((world) => world.id === worldId);
  assert.equal(estate.contextIndex.status, "indexed");
  assert.ok(estate.contextIndex.terms.cartographer.includes("episode-glass-orchard-001"));
  assert.ok(estate.contextIndex.terms.mara.includes("character-glass-orchard-cartographer"));
  assert.equal(estate.contextIndex.coverage.episodes, 1);
  assert.equal(estate.contextIndex.coverage.characters, 1);
});


test("Through the Dust imports its 150-episode production estate additively and idempotently", async () => {
  const first = await initializeDatabase();
  const duat = first.worlds.find((world) => world.id === "world-through-the-dust-duat");
  assert.ok(duat);
  assert.equal(duat.episodeTarget, 150);
  assert.equal(duat.seasonCount, 3);
  assert.equal(duat.worldIndex.world_id, "world-through-the-dust-duat");
  assert.ok(duat.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-dependency-map.md"));
  const episodes = first.episodes.filter((episode) => episode.worldId === "world-through-the-dust-duat").sort((a,b) => a.number-b.number);
  assert.equal(episodes.length, 150);
  assert.deepEqual([1,2,3].map(season => episodes.filter(e => e.season === season).length), [50,50,50]);
  assert.deepEqual(episodes.map(e => e.number), Array.from({length:150}, (_,i)=>i+1));
  assert.ok(episodes.every(e => e.scriptStatus === "draft-incomplete-gate" && e.targetRuntime === "1–2 minutes" && e.canonicalScriptDraft));
  assert.equal(first.characters.filter(character => character.worldId === "world-through-the-dust-duat").length, 2);
  const second = await initializeDatabase();
  assert.equal(second.episodes.filter(episode => episode.worldId === "world-through-the-dust-duat").length, 150);
  assert.equal(second.characters.filter(character => character.worldId === "world-through-the-dust-duat").length, 2);
});


test("Through the Dust imports textual storyboard shots for EP001–020 with valid episode links", async () => {
  const first = await initializeDatabase();
  const episodes = new Set(first.episodes.filter((item) => item.worldId === "world-through-the-dust-duat").map((item) => item.id));
  const panels = first.panels.filter((item) => item.id.startsWith("duat-s"));
  assert.equal(panels.length, 760);
  assert.equal(new Set(panels.map((item) => item.id)).size, 760);
  assert.ok(panels.every((item) => episodes.has(item.episodeId)));
  assert.equal(new Set(panels.map((item) => item.episodeId)).size, 150);
  assert.ok(panels.some((item) => item.episodeId === "duat-s3-e150"));
  assert.ok(panels.every((item) => item.sourceStatus === "draft-not-final-art"));
  assert.ok(panels.every((item) => item.shot && item.beat && item.audio));
  const repeated = await initializeDatabase();
  assert.equal(repeated.panels.filter((item) => item.id.startsWith("duat-s")).length, 760);
});


test("Through the Dust imports 150 episode-level continuity deltas without claiming final continuity approval", async () => {
  const first = await initializeDatabase();
  const states = first.characterStates.filter((item) => item.id.startsWith("duat-state-e"));
  assert.equal(states.length, 150);
  assert.equal(new Set(states.map((item) => item.episodeId)).size, 150);
  assert.ok(states.every((item) => item.characterId === "duat-character-pharaoh"));
  assert.ok(states.every((item) => item.changeNotes && item.learningBeat && item.nextHook));
  assert.ok(states.every((item) => item.status.includes("unmeasured")));
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  assert.equal(world.sourceDossier.documents.filter((doc) => doc.category === "episode-character-and-world-state-ledger").length, 3);
  const repeated = await initializeDatabase();
  assert.equal(repeated.characterStates.filter((item) => item.id.startsWith("duat-state-e")).length, 150);
});


test("Through the Dust imports continuous-score and SFX cue plans for all 150 episodes without claiming recorded audio", async () => {
  const first = await initializeDatabase();
  const cues = first.cues.filter((item) => item.id.startsWith("duat-score-e") || item.id.startsWith("duat-sfx-e"));
  assert.equal(cues.length, 300);
  assert.equal(cues.filter((item) => item.category === "Score").length, 150);
  assert.equal(cues.filter((item) => item.category === "SFX / Ambience").length, 150);
  assert.equal(new Set(cues.map((item) => item.episodeId)).size, 150);
  assert.ok(cues.every((item) => item.status === "Planned · not recorded" && item.assetId === null));
  assert.ok(cues.filter((item) => item.category === "Score").every((item) => item.musicPresenceTarget === 0.9 && item.loop && item.duckUnderDialogue));
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  assert.equal(world.sourceDossier.documents.filter((doc) => doc.category === "episode-audio-cue-and-timing-plan").length, 3);
  const repeated = await initializeDatabase();
  assert.equal(repeated.cues.filter((item) => item.id.startsWith("duat-score-e") || item.id.startsWith("duat-sfx-e")).length, 300);
});


test("Through the Dust registers planned assets and one unapproved concept preview", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  assert.equal(world.assetPlan.assetCount, 43);
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.equal(world.assetPlan.oneShotAssets[0].id, "ONE-SHOT-CUP-001");
  assert.equal(world.assetPlan.schemaVersion, "1.3.0");
  assert.equal(world.assetPlan.referenceCoverage.assetsWithReferenceLinks, 16);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/visual-reference-register-v1.md"));
  assert.equal(world.assetPlan.assets.filter((item) => item.family === "environment-master").length, 19);
  assert.equal(world.assetPlan.assets.filter((item) => item.family === "character-identity-master").length, 8);
  assert.equal(world.assetPlan.assets.filter((item) => item.family === "recurring-prop-master").length, 8);
  assert.equal(world.assetPlan.assets.filter((item) => item.family === "visual-motif").length, 8);
  assert.equal(world.assetPlan.shotCoverage.shotsMappedToAssetIds, 0);
  assert.equal(world.assetPlan.referenceCoverage.assetsWithReferenceLinks, 16);
  assert.equal(world.assetPlan.referenceCoverage.unreferencedAssets, 27);
  assert.ok(world.assetPlan.assets.find((item) => item.id === "ENV-006").referenceIds.includes("REF-AMDUAT-001"));
  assert.ok(world.assetPlan.assets.find((item) => item.id === "ENV-018").referenceIds.includes("REF-PTAH-001"));
  assert.ok(world.assetPlan.assets.find((item) => item.id === "ENV-001").referenceIds.includes("REF-PALACE-001"));
  assert.ok(world.assetPlan.assets.find((item) => item.id === "ENV-013").referenceIds.includes("REF-AARU-001"));
  const generatedPreviews = world.assetPlan.assets.filter((item) => item.mediaStatus === "generated-preview");
  assert.equal(generatedPreviews.length, 1);
  assert.equal(generatedPreviews[0].id, "ENV-003");
  assert.equal(generatedPreviews[0].approvalStatus, "not-approved");
  assert.equal(world.assetPlan.assets.filter((item) => item.mediaStatus === "not-generated").length, 42);
  assert.ok(world.assetPlan.assets.filter((item) => item.id !== "ENV-003").every((item) => item.status === "planned" && item.mediaStatus === "not-generated" && item.approvalStatus === "not-approved"));
  const file = first.assets.find((item) => item.id === "duat-asset-plan-v1");
  assert.ok(file && file.kind === "File" && file.mime === "application/json");
  assert.equal(JSON.parse(await file.blob.text()).assetCount, 43);
  assert.equal(JSON.parse(await file.blob.text()).oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.equal(JSON.parse(await file.blob.text()).referenceCoverage.assetsWithReferenceLinks, 16);
  const repeated = await initializeDatabase();
  assert.equal(repeated.assets.filter((item) => item.id === "duat-asset-plan-v1").length, 1);
});


test("Through the Dust imports 150 first-pass scripts and links every storyboard panel without claiming script approval", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const episodes = first.episodes.filter((item) => item.worldId === "world-through-the-dust-duat").sort((a,b)=>a.number-b.number);
  assert.equal(episodes.length, 150);
  assert.ok(episodes.every((item) => item.canonicalScriptDraft && item.scriptWordCount > 0 && item.scriptStatus === "draft-incomplete-gate"));
  assert.ok(episodes.every((item) => item.scriptAudit.hasDialogue && item.scriptAudit.hasLearningFocus && item.scriptAudit.hasContinuityDelta && item.scriptAudit.hasSoundDirection));
  assert.equal(episodes.filter((item) => item.scriptAudit.hasEndHook).length, 149);
  // No mutable cumulative counters. Verify exact IDs, actual final-image text,
  // and the source/packet/mechanic relations rather than just matching a count.
  const seedById = new Map(DUAT_SCRIPT_SEED_V1.map(row => [row.id, row]));
  for (const episode of episodes) {
    const row = seedById.get(episode.id);
    assert.equal(episode.canonicalScriptDraft, row.scriptText);
    assert.equal(episode.scriptAudit.hasFinalImage, row.hasFinalImage, episode.id);
    if (row.hasFinalImage) assert.ok(row.finalImage?.trim() || /\*\*final image:\*\*/i.test(row.scriptText), episode.id);
    for (const flag of ["hasExplicitSourceNote", "hasExplicitGameMechanic", "hasExplicitVisualDirection"]) {
      assert.equal(episode.scriptAudit[flag], row[flag], episode.id + ":" + flag);
    }
    if (row.hasExplicitSourceNote) assert.equal(row.sourceAnnotationId, episode.scriptSourceAnnotation.id);
    if (row.hasExplicitGameMechanic) assert.equal(row.gameMechanicId, episode.gameMechanic.id);
    if (row.productionPacketId) assert.equal(row.productionPacketId, episode.productionPacket.id);
  }
  for (const packet of DUAT_PACKET_MODULES) {
    const e = episodes.find(e=>e.id===packet.episodeId);
    assert.ok(e && e.productionPacket.id===packet.id);
    assert.ok(packet.visualDirection.storyboardPanelIds.every(id=>e.storyboardPanelIds.includes(id)));
  }
  const compiled = compileEstate(first, world.id, {sourceInventory:DUAT_SOURCE_INVENTORY,packetModules:DUAT_PACKET_MODULES});
  assert.equal(compiled.coverage.episodes, 150);
  assert.equal(compiled.coverage.structuredPackets, DUAT_PACKET_MODULES.length);
  assert.equal(compiled.coverage.sourcePacketDocuments, DUAT_SOURCE_INVENTORY.filter(s=>s.packetDocument).length);
  assert.ok(compiled.manifests.every(m=>m.worldId===world.id && m.status==="planning-only-not-approved"));
  assert.equal(compiled.coverage.verifiedPlayableMasters,0);
  assert.equal(episodes.filter((item) => item.scriptAudit.hasSceneHeading).length, 141);
  assert.equal(episodes.reduce((sum,item)=>sum+item.storyboardPanelCount,0), 760);
  assert.ok(episodes.every((item) => item.storyboardPanelIds.length === item.storyboardPanelCount));
  assert.ok(world.sourceDossier.documents.some((doc) => doc.category === "150-episode-first-pass-screenplay-drafts"));
  assert.equal(world.scriptAudit.episodes, 150);
  assert.equal(world.scriptAudit.sourceNoteCount, 150);
  const repeated = await initializeDatabase();
  assert.equal(repeated.episodes.filter((item) => item.worldId === "world-through-the-dust-duat" && item.canonicalScriptDraft).length, 150);
});


test("Through the Dust imports source annotations for all 150 episodes and keeps specialist review unmeasured", async () => {
  const first = await initializeDatabase();
  const episodes = first.episodes.filter((item) => item.worldId === "world-through-the-dust-duat").sort((a,b) => a.number-b.number);
  const annotated = episodes.filter((item) => item.scriptSourceAnnotationStatus === "present-unreviewed");
  const missing = episodes.filter((item) => item.scriptSourceAnnotationStatus === "MISSING");
  assert.equal(episodes.length, 150);
  assert.equal(annotated.length, 150);
  assert.equal(missing.length, 0);
  assert.deepEqual(episodes.map((item) => item.scriptSourceAnnotation.episodeNumber), Array.from({length:150}, (_,i)=>i+1));
  assert.ok(annotated.every((item) => item.scriptSourceAnnotation && item.scriptSourceAnnotation.learningClaim && item.scriptSourceAnnotation.evidence && item.scriptSourceAnnotation.dramaticInvention && item.scriptSourceAnnotation.openReview));
  assert.ok(annotated.every((item) => item.scriptSourceAnnotation.sources.length > 0));
  assert.ok(annotated.every((item) => item.scriptSourceAnnotation.status.startsWith("UNMEASURED")));
  assert.ok(annotated.every((item) => item.scriptAudit.sourceAnnotationStatus === "present-unreviewed"));
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const annotationDocs = world.sourceDossier.documents.filter((doc) => doc.category === "episode-source-provenance-annotations");
  assert.equal(annotationDocs.length, 8);
  assert.equal(world.scriptAudit.sourceNoteCount, 150);
  assert.match(world.sourceDossier.completeness, /EP001–150/);
  const repeated = await initializeDatabase();
  assert.equal(repeated.episodes.filter((item) => item.worldId === "world-through-the-dust-duat" && item.scriptSourceAnnotationStatus === "present-unreviewed").length, 150);
  assert.equal(repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").sourceDossier.documents.filter((doc) => doc.category === "episode-source-provenance-annotations").length, 8);
});


test("Through the Dust imports 150 non-historical game mechanic drafts and preserves the first three production packets", async () => {
  const first = await initializeDatabase();
  const episodes = first.episodes.filter((item) => item.worldId === "world-through-the-dust-duat").sort((a,b) => a.number-b.number);
  assert.equal(episodes.length, 150);
  assert.ok(episodes.every((item) => item.gameMechanic && item.gameMechanic.status === "draft-not-playtested"));
  assert.deepEqual(episodes.map((item) => item.gameMechanic.id).slice(0,3), ["BA-01","REN-01","BODY-01"]);
  assert.equal(new Set(episodes.map((item) => item.gameMechanic.id)).size, 150);
  assert.ok(episodes.every((item) => item.gameMechanic.isHistoricalClaim !== true));
  assert.ok(episodes.every((item) => item.scriptAudit.gameMechanicPacketStatus === "draft-not-playtested"));
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  assert.deepEqual(world.gameMechanicAudit, { designed: 150, missing: 0, playtested: 0, approved: 0, status: "DRAFT_NOT_PLAYTESTED" });
  assert.ok(world.sourceDossier.documents.some((doc) => doc.category === "episode-game-mechanics"));
  const repeated = await initializeDatabase();
  const repeatedEpisodes = repeated.episodes.filter((item) => item.worldId === "world-through-the-dust-duat");
  assert.equal(repeatedEpisodes.length, 150);
  assert.equal(new Set(repeatedEpisodes.map((item) => item.gameMechanic.id)).size, 150);
  assert.deepEqual(repeatedEpisodes.slice(0,3).map((item) => item.gameMechanic.id), ["BA-01","REN-01","BODY-01"]);
});


test("Through the Dust imports the EP001 production packet with explicit unapproved game, visual and continuity gates", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const episode = first.episodes.find((item) => item.id === "duat-s1-e001");
  assert.ok(episode.productionPacket);
  assert.equal(episode.productionPacket.gameMechanic.id, "BA-01");
  assert.equal(episode.productionPacket.gameMechanic.status, "draft-not-playtested");
  assert.equal(episode.productionPacket.visualDirection.status, "draft-not-art-approved");
  assert.equal(episode.productionPacket.visualDirection.storyboardPanelIds.length, 6);
  assert.equal(episode.productionPacket.continuity.localStatus, "PASS");
  assert.equal(episode.productionPacket.continuity.crossEpisodeStatus, "PASS_EP001_TO_EP002");
  assert.equal(episode.productionPacket.acceptance.scriptApproval, "NOT_APPROVED");
  assert.equal(episode.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(episode.assetDependencies.some((item) => item.id === "ONE-SHOT-CUP-001"));
  assert.ok(world.sourceDossier.documents.some((doc) => doc.category === "episode-production-packet"));
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  const repeated = await initializeDatabase();
  assert.equal(repeated.episodes.find((item) => item.id === "duat-s1-e001").productionPacket.version, "0.1.0");
});


test("Through the Dust imports EP002 and verifies the EP001-to-EP002 continuity handoff", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep001 = first.episodes.find((item) => item.id === "duat-s1-e001");
  const ep002 = first.episodes.find((item) => item.id === "duat-s1-e002");
  assert.equal(ep001.productionPacket.continuity.crossEpisodeStatus, "PASS_EP001_TO_EP002");
  assert.equal(ep001.productionPacket.acceptance.crossEpisodeContinuity, "PASS");
  assert.equal(ep001.continuityAudit.crossEpisodeStatus, "PASS_EP001_TO_EP002");
  assert.equal(ep001.scriptAudit.crossEpisodeContinuityStatus, "PASS");
  assert.equal(ep002.productionPacket.id, "duat-production-packet-e002-v1");
  assert.equal(ep002.scriptSourceAnnotation.id, "duat-source-note-e002");
  assert.equal(ep002.gameMechanic.id, "REN-01");
  assert.equal(ep002.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep002.visualDirection.status, "draft-not-art-approved");
  assert.equal(ep002.visualDirection.storyboardPanelIds.length, 6);
  assert.ok(ep002.assetDependencies.some((item) => item.id === "ONE-SHOT-THRESHOLD-GATEKEEPER-002"));
  assert.equal(ep002.continuityAudit.incomingHandoffStatus, "PASS_EP001_TO_EP002");
  assert.equal(ep002.continuityAudit.crossEpisodeStatus, "PASS_EP002_TO_EP003");
  assert.equal(ep002.productionPacket.acceptance.generatedMedia, 0);
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-CUP-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-THRESHOLD-GATEKEEPER-002"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-AMULET-EP003-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-RESIN-BOWL-EP003-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-EMBALMING-WORKCREW-003"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-RITUALIST-EP004-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-OPENING-MOUTH-IMPLEMENT-EP004-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-INCENSE-BURNER-EP004-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-COFFIN-PANEL-EYES-EP004-001"));
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  const planFile = first.assets.find((item) => item.id === "duat-asset-plan-v1");
  assert.equal(JSON.parse(await planFile.blob.text()).oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-001.md"));
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-002.md"));
  const repeated = await initializeDatabase();
  assert.equal(repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssetCount, repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssets.length);
  assert.equal(repeated.episodes.find((item) => item.id === "duat-s1-e002").productionPacket.id, "duat-production-packet-e002-v1");
});


test("Through the Dust imports EP003, its society template and the EP002-to-EP003 handoff", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep002 = first.episodes.find((item) => item.id === "duat-s1-e002");
  const ep003 = first.episodes.find((item) => item.id === "duat-s1-e003");
  assert.equal(ep002.productionPacket.continuity.crossEpisodeStatus, "PASS_EP002_TO_EP003");
  assert.equal(ep002.productionPacket.acceptance.crossEpisodeContinuity, "PASS");
  assert.equal(ep002.continuityAudit.crossEpisodeStatus, "PASS_EP002_TO_EP003");
  assert.equal(ep002.scriptAudit.crossEpisodeContinuityStatus, "PASS");
  assert.equal(ep003.productionPacket.id, "duat-production-packet-e003-v1");
  assert.equal(ep003.scriptSourceAnnotation.id, "duat-source-note-e003");
  assert.equal(ep003.gameMechanic.id, "BODY-01");
  assert.equal(ep003.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep003.visualDirection.status, "draft-not-art-approved");
  assert.equal(ep003.visualDirection.storyboardPanelIds.length, 6);
  assert.ok(ep003.assetDependencies.some((item) => item.id === "ONE-SHOT-AMULET-EP003-001"));
  assert.ok(ep003.assetDependencies.some((item) => item.id === "ONE-SHOT-RESIN-BOWL-EP003-001"));
  assert.ok(ep003.assetDependencies.some((item) => item.id === "ONE-SHOT-EMBALMING-WORKCREW-003"));
  assert.equal(ep003.continuityAudit.incomingHandoffStatus, "PASS_EP002_TO_EP003");
  assert.equal(ep003.continuityAudit.crossEpisodeStatus, "PASS_EP003_TO_EP004");
  assert.equal(ep003.societyTemplateId, "SOC-EMBALMING-WORKCREW-001");
  assert.ok(world.societyTemplates.some((item) => item.id === "SOC-EMBALMING-WORKCREW-001"));
  assert.equal(ep003.productionPacket.acceptance.generatedMedia, 0);
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-CUP-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-THRESHOLD-GATEKEEPER-002"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-AMULET-EP003-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-RESIN-BOWL-EP003-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-EMBALMING-WORKCREW-003"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-RITUALIST-EP004-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-OPENING-MOUTH-IMPLEMENT-EP004-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-INCENSE-BURNER-EP004-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-COFFIN-PANEL-EYES-EP004-001"));
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  const planFile = first.assets.find((item) => item.id === "duat-asset-plan-v1");
  assert.equal(JSON.parse(await planFile.blob.text()).oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-003.md"));
  const repeated = await initializeDatabase();
  assert.equal(repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").societyTemplates.length, 1);
  assert.equal(repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssetCount, repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssets.length);
  assert.equal(repeated.episodes.find((item) => item.id === "duat-s1-e003").productionPacket.id, "duat-production-packet-e003-v1");
});


test("Through the Dust imports EP008 shared-provision packet and closes the EP007 pole-strike hook", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep007 = first.episodes.find((item) => item.id === "duat-s1-e007");
  const ep008 = first.episodes.find((item) => item.id === "duat-s1-e008");
  assert.equal(ep007.continuityAudit.crossEpisodeStatus, "PASS_EP007_TO_EP008");
  assert.equal(ep008.productionPacket.id, "duat-production-packet-e008-v1");
  assert.equal(ep008.scriptSourceAnnotation.id, "duat-source-note-e008");
  assert.equal(ep008.gameMechanic.id, "PROVISION-01");
  assert.equal(ep008.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep008.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep008.gameMechanic.stateFlags.gold_seal_not_accepted, true);
  assert.equal(ep008.gameMechanic.stateFlags.bread_shared, true);
  assert.equal(ep008.gameMechanic.stateFlags.farmer_memory_unresolved, true);
  assert.equal(ep008.visualDirection.status, "draft-not-art-approved");
  assert.equal(ep008.visualDirection.storyboardPanelIds.length, 6);
  assert.ok(ep008.assetDependencies.some((item) => item.id === "CHR-008"));
  assert.ok(ep008.assetDependencies.some((item) => item.id === "ONE-SHOT-WATER-JAR-EP008-001"));
  assert.ok(ep008.assetDependencies.some((item) => item.id === "ONE-SHOT-LINEN-STRIP-EP008-001"));
  assert.equal(ep008.continuityAudit.incomingHandoffStatus, "PASS_EP007_TO_EP008");
  assert.equal(ep008.continuityAudit.crossEpisodeStatus, "PASS_EP008_TO_EP009");
  assert.equal(ep008.productionPacket.acceptance.generatedMedia, 0);
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.equal(world.assetPlan.oneShotAssetCount, 16);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-008.md"));
  const repeated = await initializeDatabase();
  assert.equal(repeated.episodes.find((item) => item.id === "duat-s1-e008").gameMechanic.id, "PROVISION-01");
  assert.equal(repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssetCount, 16);
});


test("Through the Dust imports EP009 Current Reading packet and keeps the solar route distinct", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep009 = first.episodes.find((item) => item.id === "duat-s1-e009");
  assert.equal(ep009.productionPacket.id, "duat-production-packet-e009-v1");
  assert.equal(ep009.gameMechanic.id, "DUAT-GM-009");
  assert.equal(ep009.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep009.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep009.visualDirection.storyboardPanelIds.length, 6);
  assert.equal(ep009.continuityAudit.incomingHandoffStatus, "PASS_EP008_TO_EP009");
  assert.equal(ep009.continuityAudit.crossEpisodeStatus, "UNMEASURED_HENU_IDENTITY");
  assert.equal(ep009.productionPacket.acceptance.ep009ToEp010, "UNMEASURED_HENU_IDENTITY");
  assert.equal(ep009.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-009.md"));
});

test("Through the Dust imports EP010 Memory Witness packet and preserves the Henu identity hold", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep010 = first.episodes.find((item) => item.id === "duat-s1-e010");
  assert.equal(ep010.productionPacket.id, "duat-production-packet-e010-v1");
  assert.equal(ep010.gameMechanic.id, "DUAT-GM-010");
  assert.equal(ep010.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep010.continuityAudit.incomingHandoffStatus, "UNMEASURED_HENU_IDENTITY");
  assert.equal(ep010.continuityAudit.crossEpisodeStatus, "PASS_EP010_TO_EP011");
  assert.equal(ep010.productionPacket.acceptance.ep009ToEp010, "UNMEASURED_HENU_IDENTITY");
  assert.equal(ep010.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-010.md"));
});

test("Through the Dust imports EP011 Concept Weaving packet and keeps corpus separation", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep011 = first.episodes.find((item) => item.id === "duat-s1-e011");
  assert.equal(ep011.productionPacket.id, "duat-production-packet-e011-v1");
  assert.equal(ep011.gameMechanic.id, "DUAT-GM-011");
  assert.equal(ep011.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep011.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep011.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep011.continuityAudit.incomingHandoffStatus, "PASS_EP010_TO_EP011");
  assert.equal(ep011.continuityAudit.crossEpisodeStatus, "PASS_EP011_TO_EP012");
  assert.equal(ep011.productionPacket.acceptance.ep010ToEp011, "PASS");
  assert.equal(ep011.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-011.md"));
});

test("Through the Dust imports EP012 Amduat chamber packet and preserves solar-route distinction", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep012 = first.episodes.find((item) => item.id === "duat-s1-e012");
  assert.equal(ep012.productionPacket.id, "duat-production-packet-e012-v1");
  assert.equal(ep012.gameMechanic.id, "DUAT-GM-012");
  assert.equal(ep012.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep012.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep012.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep012.continuityAudit.incomingHandoffStatus, "PASS_EP011_TO_EP012");
  assert.equal(ep012.continuityAudit.crossEpisodeStatus, "PASS_EP012_TO_EP013");
  assert.equal(ep012.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-012.md"));
});

test("Through the Dust imports EP013 Source Distinction packet and separates twelve-hour/twelve-division structures", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep013 = first.episodes.find((item) => item.id === "duat-s1-e013");
  assert.equal(ep013.productionPacket.id, "duat-production-packet-e013-v1");
  assert.equal(ep013.gameMechanic.id, "DUAT-GM-013");
  assert.equal(ep013.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep013.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep013.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep013.continuityAudit.incomingHandoffStatus, "PASS_EP012_TO_EP013");
  assert.equal(ep013.continuityAudit.crossEpisodeStatus, "PASS_EP013_TO_EP014");
  assert.equal(ep013.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-013.md"));
});

test("Through the Dust imports EP014 first-watch packet and keeps the solar barque separate", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep014 = first.episodes.find((item) => item.id === "duat-s1-e014");
  assert.equal(ep014.productionPacket.id, "duat-production-packet-e014-v1");
  assert.equal(ep014.gameMechanic.id, "DUAT-GM-014");
  assert.equal(ep014.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep014.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep014.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep014.continuityAudit.incomingHandoffStatus, "PASS_EP013_TO_EP014");
  assert.equal(ep014.continuityAudit.crossEpisodeStatus, "PASS_EP014_TO_EP015");
  assert.equal(ep014.productionPacket.acceptance.ep008FerrymanIdentity, "UNMEASURED");
  assert.equal(ep014.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-014.md"));
});

test("Through the Dust imports EP015 Role Inference packet without inventing attendant names", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep015 = first.episodes.find((item) => item.id === "duat-s1-e015");
  assert.equal(ep015.productionPacket.id, "duat-production-packet-e015-v1");
  assert.equal(ep015.gameMechanic.id, "DUAT-GM-015");
  assert.equal(ep015.gameMechanic.name, "Role Inference");
  assert.equal(ep015.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep015.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep015.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep015.continuityAudit.incomingHandoffStatus, "PASS_EP014_TO_EP015");
  assert.equal(ep015.continuityAudit.crossEpisodeStatus, "PASS_EP015_TO_EP016");
  assert.equal(ep015.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-015.md"));
});

test("Through the Dust imports EP016 Evidence Observation packet and preserves the fictional oar boundary", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep016 = first.episodes.find((item) => item.id === "duat-s1-e016");
  assert.equal(ep016.productionPacket.id, "duat-production-packet-e016-v1");
  assert.equal(ep016.gameMechanic.id, "DUAT-GM-016");
  assert.equal(ep016.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep016.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep016.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep016.continuityAudit.incomingHandoffStatus, "PASS_EP015_TO_EP016");
  assert.equal(ep016.continuityAudit.crossEpisodeStatus, "PASS_EP016_TO_EP017");
  assert.equal(ep016.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-016.md"));
});

test("Through the Dust imports EP017 Echo Navigation packet and preserves the fictional sound hazard", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep017 = first.episodes.find((item) => item.id === "duat-s1-e017");
  assert.equal(ep017.productionPacket.id, "duat-production-packet-e017-v1");
  assert.equal(ep017.gameMechanic.id, "DUAT-GM-017");
  assert.equal(ep017.gameMechanic.name, "Echo Navigation");
  assert.equal(ep017.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep017.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep017.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep017.continuityAudit.incomingHandoffStatus, "PASS_EP016_TO_EP017");
  assert.equal(ep017.continuityAudit.crossEpisodeStatus, "PASS_EP017_TO_EP018");
  assert.equal(ep017.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-017.md"));
});

test("Through the Dust imports EP018 Gate Recognition packet and preserves unnamed guardian status", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep018 = first.episodes.find((item) => item.id === "duat-s1-e018");
  assert.equal(ep018.productionPacket.id, "duat-production-packet-e018-v1");
  assert.equal(ep018.gameMechanic.id, "DUAT-GM-018");
  assert.equal(ep018.gameMechanic.name, "Gate Recognition");
  assert.equal(ep018.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep018.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep018.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep018.continuityAudit.incomingHandoffStatus, "PASS_EP017_TO_EP018");
  assert.equal(ep018.continuityAudit.crossEpisodeStatus, "PASS_EP018_TO_EP019");
  assert.equal(ep018.productionPacket.acceptance.guardianIdentity, "UNMEASURED");
  assert.equal(ep018.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-018.md"));
});

test("Through the Dust imports EP019 Three-Part Ledger packet and reconciles the remaining half-loaf", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep019 = first.episodes.find((item) => item.id === "duat-s1-e019");
  assert.equal(ep019.productionPacket.id, "duat-production-packet-e019-v1");
  assert.equal(ep019.gameMechanic.id, "DUAT-GM-019");
  assert.equal(ep019.gameMechanic.name, "Three-Part Ledger");
  assert.equal(ep019.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep019.gameMechanic.isHistoricalClaim, false);
  assert.ok(ep019.gameMechanic.playerAction.includes("remaining half-loaf"));
  assert.equal(ep019.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep019.continuityAudit.incomingHandoffStatus, "PASS_EP018_TO_EP019");
  assert.equal(ep019.continuityAudit.crossEpisodeStatus, "PASS_EP019_TO_EP020");
  assert.equal(ep019.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-019.md"));
});

test("Through the Dust imports EP020 Role Inference packet and preserves unnamed watcher status", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep020 = first.episodes.find((item) => item.id === "duat-s1-e020");
  assert.equal(ep020.productionPacket.id, "duat-production-packet-e020-v1");
  assert.equal(ep020.gameMechanic.id, "DUAT-GM-020");
  assert.equal(ep020.gameMechanic.name, "Role Inference");
  assert.equal(ep020.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep020.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep020.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep020.continuityAudit.incomingHandoffStatus, "PASS_EP019_TO_EP020");
  assert.equal(ep020.continuityAudit.crossEpisodeStatus, "PASS_EP020_TO_EP021");
  assert.equal(ep020.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-020.md"));
});

test("Through the Dust imports EP021 Hazard Observation packet and preserves fictional shoreline marks", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep021 = first.episodes.find((item) => item.id === "duat-s1-e021");
  assert.equal(ep021.productionPacket.id, "duat-production-packet-e021-v1");
  assert.equal(ep021.gameMechanic.id, "DUAT-GM-021");
  assert.equal(ep021.gameMechanic.name, "Hazard Observation");
  assert.equal(ep021.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep021.gameMechanic.isHistoricalClaim, false);
  assert.ok(ep021.gameMechanic.playerAction.includes("do not translate"));
  assert.equal(ep021.visualDirection.storyboardPanelIds.length, 5);
  assert.equal(ep021.continuityAudit.incomingHandoffStatus, "PASS_EP020_TO_EP021");
  assert.equal(ep021.continuityAudit.crossEpisodeStatus, "PASS_EP021_TO_EP022");
  assert.equal(ep021.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-021.md"));
});



test("Through the Dust imports EP007 witness-trail packet and preserves unresolved injustice", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep006 = first.episodes.find((item) => item.id === "duat-s1-e006");
  const ep007 = first.episodes.find((item) => item.id === "duat-s1-e007");
  assert.equal(ep007.productionPacket.id, "duat-production-packet-e007-v1");
  assert.equal(ep007.scriptSourceAnnotation.id, "duat-source-note-e007");
  assert.equal(ep007.gameMechanic.id, "MEMORY-02");
  assert.equal(ep007.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep007.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep007.gameMechanic.stateFlags.provisioning_injustice_memory_surfaced, true);
  assert.equal(ep007.gameMechanic.stateFlags.cause_of_shortage, "unresolved");
  assert.equal(ep007.gameMechanic.stateFlags.actual_provision_delivery, "unknown");
  assert.equal(ep007.gameMechanic.stateFlags.gate_open, false);
  assert.equal(ep007.visualDirection.status, "draft-not-art-approved");
  assert.equal(ep007.visualDirection.storyboardPanelIds.length, 6);
  assert.ok(ep007.assetDependencies.some((item) => item.id === "ONE-SHOT-GRANARY-EMPTY-EP007-001"));
  assert.ok(ep007.assetDependencies.some((item) => item.id === "ONE-SHOT-CLOSED-VILLAGE-GATE-EP007-001"));
  assert.ok(ep007.assetDependencies.some((item) => item.id === "ONE-SHOT-WORKERS-QUEUE-EP007-001"));
  assert.equal(ep006.continuityAudit.crossEpisodeStatus, "UNMEASURED_EP006_TO_EP007_CAUSE");
  assert.equal(ep007.continuityAudit.incomingHandoffStatus, "PASS_EP006_TO_EP007_VISUAL_BRIDGE");
  assert.equal(ep007.continuityAudit.crossEpisodeStatus, "PASS_EP007_TO_EP008");
  assert.equal(ep007.productionPacket.acceptance.generatedMedia, 0);
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-GRANARY-EMPTY-EP007-001"));
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-007.md"));
  const repeated = await initializeDatabase();
  assert.equal(repeated.episodes.find((item) => item.id === "duat-s1-e007").gameMechanic.id, "MEMORY-02");
  assert.equal(repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssetCount, repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssets.length);
});


test("Through the Dust imports EP006 ren-recognition packet and preserves the unresolved crossing terms", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep005 = first.episodes.find((item) => item.id === "duat-s1-e005");
  const ep006 = first.episodes.find((item) => item.id === "duat-s1-e006");
  assert.equal(ep006.productionPacket.id, "duat-production-packet-e006-v1");
  assert.equal(ep006.scriptSourceAnnotation.id, "duat-source-note-e006");
  assert.equal(ep006.gameMechanic.id, "REN-02");
  assert.equal(ep006.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep006.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep006.gameMechanic.stateFlags.first_gate_open, false);
  assert.equal(ep006.gameMechanic.stateFlags.pharaoh_personal_name, "unassigned");
  assert.equal(ep006.visualDirection.status, "draft-not-art-approved");
  assert.equal(ep006.visualDirection.storyboardPanelIds.length, 6);
  assert.ok(ep006.assetDependencies.some((item) => item.id === "ONE-SHOT-FIRST-GATE-GUARDIAN-EP006-001"));
  assert.equal(ep006.continuityAudit.incomingHandoffStatus, "PASS_EP005_TO_EP006_VISUAL_BRIDGE");
  assert.equal(ep006.continuityAudit.crossEpisodeStatus, "UNMEASURED_EP006_TO_EP007_CAUSE");
  assert.equal(ep005.continuityAudit.crossEpisodeStatus, "UNMEASURED_EP005_TO_EP006_TERMS");
  assert.equal(ep006.productionPacket.acceptance.generatedMedia, 0);
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-FIRST-GATE-GUARDIAN-EP006-001"));
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-006.md"));
  const repeated = await initializeDatabase();
  assert.equal(repeated.episodes.find((item) => item.id === "duat-s1-e006").gameMechanic.id, "REN-02");
  assert.equal(repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssetCount, repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssets.length);
});


test("Through the Dust imports EP005 ba/ka distinction and verifies the EP004-to-EP005 handoff", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep004 = first.episodes.find((item) => item.id === "duat-s1-e004");
  const ep005 = first.episodes.find((item) => item.id === "duat-s1-e005");
  assert.equal(ep004.continuityAudit.crossEpisodeStatus, "PASS_EP004_TO_EP005");
  assert.equal(ep005.productionPacket.id, "duat-production-packet-e005-v1");
  assert.equal(ep005.scriptSourceAnnotation.id, "duat-source-note-e005");
  assert.equal(ep005.gameMechanic.id, "COMPANIONS-01");
  assert.equal(ep005.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep005.gameMechanic.status, "draft-not-playtested");
  assert.equal(ep005.gameMechanic.stateFlags.ba_ka_distinction_understood, true);
  assert.equal(ep005.gameMechanic.stateFlags.offerings_resource_introduced, true);
  assert.equal(ep005.gameMechanic.stateFlags.boat_crossing_status, "not_shown");
  assert.equal(ep005.visualDirection.status, "draft-not-art-approved");
  assert.equal(ep005.visualDirection.storyboardPanelIds.length, 6);
  assert.ok(ep005.assetDependencies.some((item) => item.id === "CHR-004"));
  assert.ok(ep005.assetDependencies.some((item) => item.id === "ONE-SHOT-BOATMAN-EP005-001"));
  assert.ok(!ep005.assetDependencies.some((item) => item.id === "CHR-008"));
  assert.ok(ep005.productionPacket.assetDependencies.some((item) => item.id === "ONE-SHOT-BOATMAN-EP005-001"));
  assert.equal(ep005.continuityAudit.incomingHandoffStatus, "PASS_EP004_TO_EP005");
  assert.equal(ep005.continuityAudit.crossEpisodeStatus, "UNMEASURED_EP005_TO_EP006_TERMS");
  assert.equal(ep005.productionPacket.acceptance.generatedMedia, 0);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-005.md"));
  const repeated = await initializeDatabase();
  assert.equal(repeated.episodes.find((item) => item.id === "duat-s1-e005").gameMechanic.id, "COMPANIONS-01");
  assert.equal(repeated.episodes.find((item) => item.id === "duat-s1-e005").productionPacket.id, "duat-production-packet-e005-v1");
});


test("Through the Dust imports EP004 sensory restoration and verifies the EP003-to-EP004 handoff", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const ep003 = first.episodes.find((item) => item.id === "duat-s1-e003");
  const ep004 = first.episodes.find((item) => item.id === "duat-s1-e004");
  assert.equal(ep003.productionPacket.continuity.crossEpisodeStatus, "PASS_EP003_TO_EP004");
  assert.equal(ep003.productionPacket.acceptance.crossEpisodeContinuity, "PASS");
  assert.equal(ep003.continuityAudit.crossEpisodeStatus, "PASS_EP003_TO_EP004");
  assert.equal(ep003.scriptAudit.crossEpisodeContinuityStatus, "PASS");
  assert.equal(ep004.productionPacket.id, "duat-production-packet-e004-v1");
  assert.equal(ep004.scriptSourceAnnotation.id, "duat-source-note-e004");
  assert.equal(ep004.gameMechanic.id, "SENSE-01");
  assert.equal(ep004.gameMechanic.durationSeconds, 20);
  assert.ok(ep004.gameMechanic.accessibility.includes("No reflex-only"));
  assert.equal(ep004.productionPacket.gameMechanic.id, "SENSE-01");
  assert.equal(ep004.gameMechanic.isHistoricalClaim, false);
  assert.equal(ep004.gameMechanic.stateFlags.speech_to_living_available, false);
  assert.equal(ep004.gameMechanic.stateFlags.speech_to_liminal_companions_available, true);
  assert.equal(ep004.visualDirection.status, "draft-not-art-approved");
  assert.equal(ep004.visualDirection.storyboardPanelIds.length, 6);
  assert.ok(ep004.assetDependencies.some((item) => item.id === "ONE-SHOT-RITUALIST-EP004-001"));
  assert.ok(ep004.assetDependencies.some((item) => item.id === "ONE-SHOT-OPENING-MOUTH-IMPLEMENT-EP004-001"));
  assert.ok(ep004.assetDependencies.some((item) => item.id === "ONE-SHOT-INCENSE-BURNER-EP004-001"));
  assert.ok(ep004.assetDependencies.some((item) => item.id === "ONE-SHOT-COFFIN-PANEL-EYES-EP004-001"));
  assert.equal(ep004.continuityAudit.incomingHandoffStatus, "PASS_EP003_TO_EP004");
  assert.equal(ep004.continuityAudit.crossEpisodeStatus, "PASS_EP004_TO_EP005");
  assert.equal(ep004.productionPacket.acceptance.generatedMedia, 0);
  assert.equal(ep004.productionPacket.acceptance.crossEpisodeContinuity, "PASS");
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-CUP-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-THRESHOLD-GATEKEEPER-002"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-AMULET-EP003-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-RESIN-BOWL-EP003-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-EMBALMING-WORKCREW-003"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-RITUALIST-EP004-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-OPENING-MOUTH-IMPLEMENT-EP004-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-INCENSE-BURNER-EP004-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-COFFIN-PANEL-EYES-EP004-001"));
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  const planFile = first.assets.find((item) => item.id === "duat-asset-plan-v1");
  assert.equal(JSON.parse(await planFile.blob.text()).oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.ok(world.sourceDossier.documents.some((doc) => doc.path === "seeds/through-the-dust-duat/episode-production-packet-004.md"));
  const repeated = await initializeDatabase();
  assert.equal(repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssetCount, repeated.worlds.find((item) => item.id === "world-through-the-dust-duat").assetPlan.oneShotAssets.length);
  assert.equal(repeated.episodes.find((item) => item.id === "duat-s1-e004").productionPacket.id, "duat-production-packet-e004-v1");
});


test("Through the Dust reconciles the native asset registry to its versioned seed", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const planFile = first.assets.find((item) => item.id === "duat-asset-plan-v1");
  const storedPlan = JSON.parse(await planFile.blob.text());
  assert.equal(world.assetPlan.planVersion, "1.7.0");
  assert.equal(world.assetPlan.assetCount, world.assetPlan.assets.length);
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  assert.equal(storedPlan.planVersion, "1.7.0");
  assert.equal(storedPlan.oneShotAssetCount, storedPlan.oneShotAssets.length);
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-WORKERS-QUEUE-EP007-001"));
  assert.ok(world.assetPlan.oneShotAssets.some((item) => item.id === "ONE-SHOT-WATER-JAR-EP008-001"));
  const repeated = await initializeDatabase();
  const repeatedWorld = repeated.worlds.find((item) => item.id === "world-through-the-dust-duat");
  assert.equal(repeatedWorld.assetPlan.planVersion, "1.7.0");
  assert.equal(repeatedWorld.assetPlan.oneShotAssetCount, repeatedWorld.assetPlan.oneShotAssets.length);
});


test("Through the Dust imports the First Threshold concept preview into the Asset Library as pending review", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const asset = first.assets.find((item) => item.id === "ENV-003-THRESHOLD-HALL-CONCEPT-V1");
  assert.ok(asset);
  assert.equal(asset.kind, "Image");
  assert.equal(asset.mime, "image/webp");
  assert.equal(asset.size, 4542);
  assert.equal(asset.blob.size, 4542);
  assert.equal(asset.blob.type, "image/webp");
  assert.equal(asset.imageApprovalStatus, "Pending review");
  assert.equal(asset.worldId, "world-through-the-dust-duat");
  assert.equal(asset.episodeId, "duat-s1-e001");
  assert.equal(asset.sourceSha256, "ea0400696235b8f4f8bfd7c7eab9ecc731f62e2b43f2bcf588a24230b66e3dc6");
  assert.equal(world.assetPlan.planVersion, "1.7.0");
  const env = world.assetPlan.assets.find((item) => item.id === "ENV-003");
  assert.equal(env.mediaAssetId, asset.id);
  assert.equal(env.mediaStatus, "generated-preview");
  assert.equal(env.approvalStatus, "not-approved");
  assert.equal(env.previewPath, "/artwork/through-the-dust-duat-first-threshold-concept-v1.webp");
  assert.equal(world.assetPlan.oneShotAssetCount, world.assetPlan.oneShotAssets.length);
  const repeated = await initializeDatabase();
  assert.equal(repeated.assets.filter((item) => item.id === "ENV-003-THRESHOLD-HALL-CONCEPT-V1").length, 1);
});

test("Through the Dust surfaces Creator-approved Ta-Merry Kemet direction in the native Studio estate", async () => {
  const first = await initializeDatabase();
  const world = first.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const pharaoh = first.characters.find((item) => item.id === "duat-character-pharaoh");
  const visualBrief = world.sourceDossier.documents.find((doc) => doc.path === "seeds/through-the-dust-duat/visual-direction-bible.md");
  assert.ok(visualBrief);
  assert.equal(visualBrief.category, "visual-direction-bible");
  assert.match(visualBrief.content, /Ta-Merry Kemet/);
  assert.match(visualBrief.content, /Taharqa/);
  assert.match(visualBrief.content, /Queen Tiye/);
  assert.match(visualBrief.content, /NOT APPROVED/);
  assert.equal(world.visualDirection.status, "creator-approved-brief / final-art-unapproved");
  assert.match(pharaoh.canonicalAppearance, /African Nile Valley ruler/);
  assert.match(pharaoh.canonicalAppearance, /Avoid whitewashed/);
  assert.equal(pharaoh.visualDirectionStatus, "creator-approved-brief / final-likeness-unapproved");
  const repeated = await initializeDatabase();
  const repeatedWorld = repeated.worlds.find((item) => item.id === "world-through-the-dust-duat");
  const repeatedPharaoh = repeated.characters.find((item) => item.id === "duat-character-pharaoh");
  assert.equal(repeatedWorld.sourceDossier.documents.filter((doc) => doc.path === "seeds/through-the-dust-duat/visual-direction-bible.md").length, 1);
  assert.equal(repeatedPharaoh.visualDirectionStatus, "creator-approved-brief / final-likeness-unapproved");
});
