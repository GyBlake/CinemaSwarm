import test from "node:test";
import assert from "node:assert/strict";
import { buildNexusSeedImport, validateNexusWorldSeed } from "./nexus-seed-import.js";

const fixture = () => ({
  schema: "navel-gazer.cinema-swarm-world-seed.v1",
  worldId: "nexus-world:forge",
  revision: 3,
  world: { name: "Forge World", genre: "Nexus semantic domain", domainId: "forge", description: "A creative domain for multimedia and generative systems.", spawn: { x: 0, y: 0, z: 12 } },
  characters: [{ id: "siren.instance.001", name: "Siren", roles: ["companion", "assistant"], activeRole: "companion", domainId: "forge", lifecycleStatus: "GENESIS" }],
  scenes: [{ id: "forge-arrival", name: "Forge Arrival", location: "forge", interactive: true }],
  metadata: { handoffStatus: "LOCAL_SEED_PREVIEW", target: "CinemaSwarm", imported: false },
  provenance: { source: "Navel-Gazer Nexus 3D runtime", createdAt: "2026-12-20T00:00:00.000Z", sourceRevision: "morphogenesis-vertical-slice" }
});

test("validates the shared Nexus seed envelope", () => {
  assert.equal(validateNexusWorldSeed(fixture()), true);
});

test("creates an isolated world estate, character, episode, panel and three review gates", () => {
  const result = buildNexusSeedImport(fixture(), [], "2026-12-20T00:00:00.000Z");
  assert.equal(result.alreadyImported, false);
  assert.equal(result.records.worlds[0].nexusWorldId, "nexus-world:forge");
  assert.equal(result.records.characters[0].name, "Siren");
  assert.equal(result.records.episodes[0].worldId, result.records.worlds[0].id);
  assert.equal(result.records.panels[0].episodeId, result.records.episodes[0].id);
  assert.equal(result.records.reviews.length, 3);
  assert.match(result.records.worlds[0].canonRules, /not authorization/);
});

test("re-import is idempotent and never overwrites the existing world", () => {
  const existing = [{ id: "nexus-world-nexus-world_3Aforge", nexusWorldId: "nexus-world:forge", name: "Creator-edited title" }];
  const result = buildNexusSeedImport(fixture(), existing);
  assert.equal(result.alreadyImported, true);
  assert.equal(result.records.worlds.length, 0);
});

test("rejects malformed seeds and duplicate scene or character identifiers", () => {
  assert.throws(() => buildNexusSeedImport({ ...fixture(), schema: "unknown" }), /schema/);
  assert.throws(() => buildNexusSeedImport({ ...fixture(), scenes: [{ id: "same" }, { id: "same" }] }), /duplicate id/);
  assert.throws(() => buildNexusSeedImport({ ...fixture(), characters: [{ id: "same" }, { id: "same" }] }), /duplicate id/);
});
