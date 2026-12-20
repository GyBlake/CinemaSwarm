import test from "node:test";
import assert from "node:assert/strict";
import "fake-indexeddb/auto";
import { initializeDatabase } from "./db.js";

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
