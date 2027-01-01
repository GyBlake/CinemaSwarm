const SCHEMA = "navel-gazer.cinema-swarm-world-seed.v1";

function text(value, label) {
  if (typeof value !== "string" || !value.trim()) throw new TypeError(label + " must be a non-empty string");
  return value.trim();
}

function token(value) {
  return encodeURIComponent(text(value, "identifier")).replaceAll("%", "_").replaceAll(".", "_");
}

function records(value, label) {
  if (!Array.isArray(value)) throw new TypeError(label + " must be an array");
  const seen = new Set();
  return value.map((item, index) => {
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new TypeError(label + "[" + index + "] must be an object");
    const id = text(item.id, label + "[" + index + "].id");
    if (seen.has(id)) throw new TypeError(label + " contains duplicate id: " + id);
    seen.add(id);
    return { ...item, id };
  });
}

export function validateNexusWorldSeed(seed) {
  if (!seed || typeof seed !== "object" || Array.isArray(seed)) throw new TypeError("Nexus seed must be an object");
  if (seed.schema !== SCHEMA) throw new TypeError("Unsupported Nexus seed schema");
  text(seed.worldId, "worldId");
  if (!Number.isSafeInteger(seed.revision) || seed.revision < 1) throw new TypeError("revision must be a positive integer");
  if (!seed.world || typeof seed.world !== "object" || Array.isArray(seed.world)) throw new TypeError("world must be an object");
  text(seed.world.name, "world.name");
  text(seed.world.domainId, "world.domainId");
  text(seed.world.description, "world.description");
  records(seed.characters, "characters");
  records(seed.scenes, "scenes");
  if (!seed.metadata || typeof seed.metadata !== "object" || Array.isArray(seed.metadata)) throw new TypeError("metadata must be an object");
  if (!seed.provenance || typeof seed.provenance !== "object" || Array.isArray(seed.provenance)) throw new TypeError("provenance must be an object");
  text(seed.provenance.source, "provenance.source");
  text(seed.provenance.createdAt, "provenance.createdAt");
  return true;
}

/**
 * Convert a validated Nexus envelope into additive CinemaSwarm records.
 * Re-imports of the same worldId are no-ops; existing worlds are never overwritten.
 */
export function buildNexusSeedImport(seed, existingWorlds = [], now = new Date().toISOString()) {
  validateNexusWorldSeed(seed);
  const existing = Array.isArray(existingWorlds) ? existingWorlds : [];
  if (existing.some((world) => world.nexusWorldId === seed.worldId || world.id === "nexus-world-" + token(seed.worldId))) {
    return { alreadyImported: true, worldId: seed.worldId, records: { worlds: [], characters: [], episodes: [], panels: [], reviews: [] } };
  }

  const worldId = "nexus-world-" + token(seed.worldId);
  const characterRecords = records(seed.characters, "characters").map((character) => ({
    id: "nexus-character-" + token(seed.worldId) + "-" + token(character.id),
    worldId,
    name: typeof character.name === "string" && character.name.trim() ? character.name.trim() : character.id,
    role: Array.isArray(character.roles) ? character.roles.join(", ") : "Nexus agent",
    identity: [
      "Imported from Nexus seed " + seed.worldId + ".",
      "Lifecycle: " + (character.lifecycleStatus || "not supplied") + ".",
      "Active role: " + (character.activeRole || "not supplied") + ".",
      "Nexus domain: " + (character.domainId || seed.world.domainId) + "."
    ].join(" "),
    canonicalAppearance: "",
    voice: "",
    abilities: "",
    relationships: "",
    referenceAssetIds: [],
    baselineWardrobe: "Not established",
    baselineEquipment: "Not established",
    notes: "Nexus seed character metadata: " + JSON.stringify(character),
    status: "Draft",
    createdAt: now,
    updatedAt: now
  }));

  const episodeRecords = [];
  const panelRecords = [];
  const reviewRecords = [];
  const scenes = records(seed.scenes, "scenes");
  if (scenes.length) {
    const episodeId = "nexus-episode-" + token(seed.worldId) + "-01";
    episodeRecords.push({
      id: episodeId,
      worldId,
      number: 1,
      title: seed.world.name + " · Arrival",
      synopsis: "Arrival scene imported from Nexus domain " + seed.world.domainId + ". " + seed.world.description,
      targetRuntime: "Unassigned",
      status: "Seed",
      nexusSourceWorldId: seed.worldId,
      createdAt: now,
      updatedAt: now
    });
    scenes.forEach((scene, index) => {
      const panelId = "nexus-panel-" + token(seed.worldId) + "-" + token(scene.id);
      panelRecords.push({
        id: panelId,
        episodeId,
        number: index + 1,
        title: typeof scene.name === "string" && scene.name.trim() ? scene.name.trim() : scene.id,
        beat: typeof scene.description === "string" && scene.description.trim() ? scene.description.trim() : "Imported scene from Nexus domain " + (scene.location || seed.world.domainId) + ".",
        shot: "Director review required. No camera or render instructions are inferred from the Nexus seed.",
        audio: "Sound and music direction not supplied by the Nexus seed.",
        status: "Planned",
        nexusSourceSceneId: scene.id,
        createdAt: now,
        updatedAt: now
      });
      for (const discipline of ["Narrative", "Canon integrity", "Visual continuity"]) {
        reviewRecords.push({
          id: panelId + "-review-" + token(discipline),
          panelId,
          discipline,
          reviewer: discipline + " review",
          status: "Not reviewed",
          notes: "Imported from Nexus. Human review required.",
          updatedAt: now
        });
      }
    });
  }

  const worldRecord = {
    id: worldId,
    nexusWorldId: seed.worldId,
    name: seed.world.name,
    displayTitle: seed.world.name,
    genre: seed.world.genre || "Nexus semantic domain",
    logline: seed.world.description,
    canon: "Nexus domain: " + seed.world.domainId + ". Imported as an isolated CinemaSwarm world estate. Seed data is descriptive input, not executable authority.",
    canonRules: [
      "Preserve the source world identity and Nexus domain provenance.",
      "Do not treat imported agent roles or lifecycle labels as authorization.",
      "Visual identity, voice, wardrobe, equipment, and canon remain unapproved until reviewed."
    ].join("\n"),
    status: "Draft",
    seedImportStatus: "Imported from Nexus · revision " + seed.revision,
    seedSource: seed.provenance.source,
    nexusSeed: seed,
    createdAt: now,
    updatedAt: now
  };

  return {
    alreadyImported: false,
    worldId: seed.worldId,
    records: {
      worlds: [worldRecord],
      characters: characterRecords,
      episodes: episodeRecords,
      panels: panelRecords,
      reviews: reviewRecords
    }
  };
}
