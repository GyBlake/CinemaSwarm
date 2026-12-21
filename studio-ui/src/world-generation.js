const SCHEMA = "cinemaswarm.complete-world.v1";

const nonEmpty = (value, label, min = 1) => {
  if (typeof value !== "string" || value.trim().length < min) throw new TypeError(label + " must contain at least " + min + " characters");
  const normalized = value.trim();
  if (/\b(?:tbd|todo|not specified|not established|to be determined|placeholder|director review required)\b/i.test(normalized)) {
    throw new TypeError(label + " contains an unresolved placeholder");
  }
  return normalized;
};
const list = (value, label, min = 1) => {
  if (!Array.isArray(value) || value.length < min) throw new TypeError(label + " must contain at least " + min + " items");
  return value;
};
const textList = (value, label, min = 1) => list(value, label, min).map((item, index) => nonEmpty(item, label + "[" + index + "]", 2));
const uniqueIds = (items, label) => {
  const seen = new Set();
  for (const [index, item] of items.entries()) {
    const id = nonEmpty(item?.id, label + "[" + index + "].id");
    if (seen.has(id)) throw new TypeError(label + " contains duplicate id: " + id);
    seen.add(id);
  }
};

function object(properties) {
  return { type: "object", additionalProperties: false, properties, required: Object.keys(properties) };
}
function strings(minItems = 1) {
  return { type: "array", minItems, items: { type: "string" } };
}
function arrayOf(item, minItems = 1) {
  return { type: "array", minItems, items: item };
}
const str = { type: "string" };
const characterSchema = object({
  id: str, name: str, kind: { type: "string", enum: ["protagonist", "antagonist", "supporting", "npc", "companion"] },
  roles: strings(1), agePresentation: str, identity: str, biography: str, motivation: str, conflict: str,
  appearance: str, wardrobe: str, equipment: str, voice: str, abilities: strings(1), relationships: strings(1),
  characterArc: str, avatarPrompt: str
});
const locationSchema = object({
  id: str, name: str, region: str, description: str, atmosphere: str, visualPrompt: str, notableFeatures: strings(2)
});
const factionSchema = object({
  id: str, name: str, purpose: str, structure: str, resources: strings(1), relationships: strings(1), visualIdentity: str
});
const sceneSchema = object({
  id: str, title: str, locationId: str, purpose: str, summary: str, action: str, participants: strings(1),
  dialogue: { type: "string", minLength: 1 },
  performance: { type: "string", minLength: 40 },
  camera: { type: "string", minLength: 35 },
  composition: { type: "string", minLength: 35 },
  lighting: { type: "string", minLength: 35 },
  visualPrompt: { type: "string", minLength: 80 },
  videoPrompt: { type: "string", minLength: 180 },
  negativePrompt: { type: "string", minLength: 40 },
  soundDesign: { type: "string", minLength: 35 },
  musicDirection: { type: "string", minLength: 35 },
  continuityIn: { type: "string", minLength: 30 },
  continuityOut: { type: "string", minLength: 30 }, durationSeconds: { type: "integer", minimum: 5, maximum: 180 }
});
const episodeSchema = object({
  id: str, number: { type: "integer", minimum: 1 }, title: str, logline: str, synopsis: str,
  emotionalArc: str, openingState: str, closingState: str, runtimeSeconds: { type: "integer", minimum: 30, maximum: 1800 },
  scenes: arrayOf(sceneSchema, 3)
});
const seasonSchema = object({
  id: str, number: { type: "integer", minimum: 1 }, title: str, premise: str, arc: str,
  finalePayoff: str, episodes: arrayOf(episodeSchema, 1)
});

export const COMPLETE_WORLD_OUTPUT_SCHEMA = object({
  world: object({
    name: str, genre: str, logline: str, premise: str, themes: strings(3), tone: str, visualStyle: str,
    historicalAndCulturalFrame: str, worldHistory: str, geography: str, cosmology: str, technologyOrMagic: str,
    socialSystems: str, canonRules: strings(5), narrativeEngine: str, keyArtPrompt: str
  }),
  characters: { ...arrayOf(characterSchema, 4), maxItems: 16 },
  locations: arrayOf(locationSchema, 3),
  factions: arrayOf(factionSchema, 2),
  seasons: arrayOf(seasonSchema, 1)
});

export function validateCompleteWorldSeed(seed, options = {}) {
  if (!seed || typeof seed !== "object" || Array.isArray(seed)) throw new TypeError("World package must be an object");
  if (seed.schema !== SCHEMA) throw new TypeError("Unsupported complete-world schema");
  nonEmpty(seed.worldId, "worldId");
  if (!Number.isSafeInteger(seed.revision) || seed.revision < 1) throw new TypeError("revision must be a positive integer");
  const w = seed.world;
  if (!w || typeof w !== "object") throw new TypeError("world is required");
  nonEmpty(w.name, "world.name", 2);
  for (const key of ["genre", "logline", "premise", "tone", "visualStyle", "historicalAndCulturalFrame", "worldHistory", "geography", "cosmology", "technologyOrMagic", "socialSystems", "narrativeEngine", "keyArtPrompt"]) nonEmpty(w[key], "world." + key, 12);
  list(w.themes, "world.themes", 3);
  list(w.canonRules, "world.canonRules", 5);
  const characters = list(seed.characters, "characters", 4);
  if (characters.length > 16) throw new TypeError("World cast exceeds the initial genesis limit of 16 avatar profiles.");
  uniqueIds(characters, "characters");
  for (const requiredKind of ["protagonist", "antagonist", "npc"]) if (!characters.some((character) => character.kind === requiredKind)) throw new TypeError("World cast must include at least one " + requiredKind + " profile with an avatar.");
  const characterNames = new Set();
  for (const [i, c] of characters.entries()) {
    nonEmpty(c.name, "characters[" + i + "].name", 2);
    nonEmpty(c.agePresentation, "characters[" + i + "].agePresentation", 2);
    for (const key of ["identity", "biography", "motivation", "conflict", "appearance", "wardrobe", "equipment", "voice", "characterArc", "avatarPrompt"]) nonEmpty(c[key], "characters[" + i + "]." + key, 12);
    list(c.roles, "characters[" + i + "].roles", 1);
    list(c.abilities, "characters[" + i + "].abilities", 1);
    list(c.relationships, "characters[" + i + "].relationships", 1);
    const normalized = c.name.trim().toLocaleLowerCase();
    if (characterNames.has(normalized)) throw new TypeError("Character names must be unique: " + c.name);
    characterNames.add(normalized);
  }
  const locations = list(seed.locations, "locations", 3);
  uniqueIds(locations, "locations");
  for (const [i, item] of locations.entries()) { nonEmpty(item.name, "locations[" + i + "].name", 2); for (const key of ["region", "description", "atmosphere", "visualPrompt"]) nonEmpty(item[key], "locations[" + i + "]." + key, 12); }
  const locationIds = new Set(locations.map((x) => x.id));
  for (const [i, item] of locations.entries()) textList(item.notableFeatures, "locations[" + i + "].notableFeatures", 2);

  const factions = list(seed.factions, "factions", 2);
  uniqueIds(factions, "factions");
  for (const [i, f] of factions.entries()) { nonEmpty(f.name, "factions[" + i + "].name", 2); for (const key of ["purpose", "structure", "visualIdentity"]) nonEmpty(f[key], "factions[" + i + "]." + key, 12); textList(f.resources, "factions[" + i + "].resources", 1); textList(f.relationships, "factions[" + i + "].relationships", 1); }
  const seasons = list(seed.seasons, "seasons", 1);
  uniqueIds(seasons, "seasons");
  const episodeIds = new Set();
  let episodeCount = 0;
  let sceneCount = 0;
  for (const [si, season] of seasons.entries()) {
    nonEmpty(season.title, "seasons[" + si + "].title", 2);
    for (const key of ["premise", "arc", "finalePayoff"]) nonEmpty(season[key], "seasons[" + si + "]." + key, 12);
    const episodes = list(season.episodes, "seasons[" + si + "].episodes", 1);
    uniqueIds(episodes, "seasons[" + si + "].episodes");
    for (const [ei, episode] of episodes.entries()) {
      episodeCount++;
      if (!Number.isSafeInteger(episode.runtimeSeconds) || episode.runtimeSeconds < 30 || episode.runtimeSeconds > 1800) throw new TypeError("Episode " + episode.id + " needs a valid runtime.");
      if (episodeIds.has(episode.id)) throw new TypeError("Episode IDs must be globally unique: " + episode.id);
      episodeIds.add(episode.id);
      nonEmpty(episode.title, "episode.title", 2);
      for (const key of ["logline", "synopsis", "emotionalArc", "openingState", "closingState"]) nonEmpty(episode[key], "episode." + key, 20);
      const scenes = list(episode.scenes, "episode.scenes", 3);
      uniqueIds(scenes, "episode " + episode.id + " scenes");
      for (const [xi, scene] of scenes.entries()) {
        sceneCount++;
        const sceneMinimums = { title: 2, purpose: 30, summary: 40, action: 60, dialogue: 1, performance: 40, camera: 35, composition: 35, lighting: 35, visualPrompt: 80, videoPrompt: 180, negativePrompt: 40, soundDesign: 35, musicDirection: 35, continuityIn: 30, continuityOut: 30 };
        for (const [key, minimum] of Object.entries(sceneMinimums)) nonEmpty(scene[key], "scene." + key, minimum);
        textList(scene.participants, "scene.participants", 1);
        for (const participant of scene.participants) if (!characterNames.has(String(participant).trim().toLocaleLowerCase())) throw new TypeError("Scene " + scene.id + " references unknown character " + participant);
        if (!locationIds.has(scene.locationId)) throw new TypeError("Scene " + scene.id + " references unknown location " + scene.locationId);
        if (!Number.isSafeInteger(scene.durationSeconds) || scene.durationSeconds < 5 || scene.durationSeconds > 180) throw new TypeError("Scene " + scene.id + " needs a valid 5–180 second duration");
      }
      const sceneRuntime = scenes.reduce((total, scene) => total + scene.durationSeconds, 0);
      const runtimeTolerance = Math.max(10, episode.runtimeSeconds * 0.2);
      if (Math.abs(sceneRuntime - episode.runtimeSeconds) > runtimeTolerance) throw new TypeError("Episode " + episode.id + " scene durations do not cover its declared runtime.");
    }
  }
  const expected = Number(options.expectedEpisodes || 0);
  if (expected && episodeCount !== expected) throw new TypeError("Generated " + episodeCount + " episodes; expected exactly " + expected);
  return { complete: true, characterCount: characters.length, locationCount: locations.length, factionCount: factions.length, seasonCount: seasons.length, episodeCount, sceneCount };
}

const token = (value) => encodeURIComponent(value).replaceAll("%", "_").replaceAll(".", "_");
const id = (prefix, ...parts) => prefix + "-" + parts.map(token).join("-");
const asText = (value) => Array.isArray(value) ? value.join("\n") : String(value || "");

export function buildCompleteWorldImport(seed, avatarAssets = [], now = new Date().toISOString()) {
  const audit = validateCompleteWorldSeed(seed);
  const worldId = id("world", seed.worldId);
  const avatars = new Map(avatarAssets.map((asset) => [asset.characterId, asset]));
  for (const character of seed.characters) {
    const avatar = avatars.get(character.id);
    if (!avatar || !(avatar.blob instanceof Blob)) throw new TypeError("Missing generated avatar image for " + character.name);
  }
  const assets = [];
  const characters = seed.characters.map((character) => {
    const avatar = avatars.get(character.id);
    const assetId = id("avatar", seed.worldId, character.id);
    assets.push({
      id: assetId, name: character.name + " · canonical avatar", kind: "Image", mime: avatar.mime || "image/png",
      size: avatar.blob.size, blob: avatar.blob, episodeId: "", panelId: "", tags: ["world-genesis", "character-avatar", character.kind],
      assetRole: "Character avatar", characterId: id("character", seed.worldId, character.id),
      imageApprovalStatus: "Pending review", imageApprovalNotes: "AI-generated during world genesis; creator review required.",
      imageApprovalHistory: [], source: "CinemaSwarm world genesis", sourcePrompt: character.avatarPrompt,
      status: "Generated · pending creator review", createdAt: now
    });
    return {
      id: id("character", seed.worldId, character.id), worldId, sourceCharacterId: character.id,
      name: character.name, role: character.roles.join(", "), kind: character.kind,
      identity: character.identity, biography: character.biography, motivation: character.motivation, conflict: character.conflict,
      canonicalAppearance: character.appearance, voice: character.voice, abilities: asText(character.abilities),
      relationships: asText(character.relationships), baselineWardrobe: character.wardrobe, baselineEquipment: character.equipment,
      characterArc: character.characterArc, avatarPrompt: character.avatarPrompt, avatarAssetId: assetId, avatarStatus: "Generated · pending creator review",
      referenceAssetIds: [assetId], notes: "Generated as part of complete world genesis. Review before canon lock.",
      status: "Draft", createdAt: now, updatedAt: now
    };
  });
  const episodes = [];
  const panels = [];
  const reviews = [];
  const locationById = Object.fromEntries(seed.locations.map((location) => [location.id, location]));
  let panelNumber = 0;
  for (const season of seed.seasons) {
    for (const episode of season.episodes) {
      const episodeId = id("episode", seed.worldId, season.id, episode.id);
      episodes.push({
        id: episodeId, worldId, seasonId: season.id, seasonNumber: season.number,
        number: episode.number, title: episode.title, synopsis: episode.synopsis,
        logline: episode.logline, emotionalArc: episode.emotionalArc, openingState: episode.openingState,
        closingState: episode.closingState, targetRuntime: Math.round(episode.runtimeSeconds / 60) + " min",
        runtimeSeconds: episode.runtimeSeconds, status: "Generated · editable", createdAt: now, updatedAt: now
      });
      for (const scene of episode.scenes) {
        panelNumber++;
        const panelId = id("scene", seed.worldId, episode.id, scene.id);
        const location = locationById[scene.locationId];
        panels.push({
          id: panelId, episodeId, number: episode.scenes.indexOf(scene) + 1, title: scene.title,
          beat: scene.purpose + "\n\n" + scene.summary + "\n\nACTION: " + scene.action,
          shot: "CAMERA: " + scene.camera + "\nCOMPOSITION: " + scene.composition + "\nLIGHTING: " + scene.lighting + "\nVISUAL PROMPT: " + scene.visualPrompt + "\nVIDEO GENERATION PROMPT: " + scene.videoPrompt + "\nNEGATIVE PROMPT: " + scene.negativePrompt,
          audio: "SOUND DESIGN: " + scene.soundDesign + "\nMUSIC DIRECTION: " + scene.musicDirection,
          dialogue: scene.dialogue, performance: scene.performance, videoPrompt: scene.videoPrompt,
          visualPrompt: scene.visualPrompt, negativePrompt: scene.negativePrompt, camera: scene.camera,
          composition: scene.composition, lighting: scene.lighting, soundDesign: scene.soundDesign,
          musicDirection: scene.musicDirection, continuityNotes: "IN: " + scene.continuityIn + "\nOUT: " + scene.continuityOut,
          locationId: scene.locationId, locationName: location.name,
          characterNames: scene.participants, durationSeconds: scene.durationSeconds,
          status: "Generated · editable", sourceSceneId: scene.id, createdAt: now, updatedAt: now
        });
        for (const discipline of ["Narrative", "Canon integrity", "Visual continuity", "Production readiness"]) reviews.push({
          id: id("review", seed.worldId, scene.id, discipline), panelId, discipline,
          reviewer: discipline + " review", status: "Not reviewed", notes: "Generated package. Creator review required.", updatedAt: now
        });
      }
    }
  }
  const world = {
    id: worldId, worldId: seed.worldId, name: seed.world.name, displayTitle: seed.world.name,
    genre: seed.world.genre, logline: seed.world.logline, premise: seed.world.premise,
    canon: seed.world.worldHistory + "\n\nGEOGRAPHY: " + seed.world.geography + "\n\nCOSMOLOGY: " + seed.world.cosmology + "\n\nTECHNOLOGY / MAGIC: " + seed.world.technologyOrMagic + "\n\nSOCIAL SYSTEMS: " + seed.world.socialSystems,
    canonRules: seed.world.canonRules.join("\n"), tone: seed.world.tone, visualStyle: seed.world.visualStyle,
    themes: seed.world.themes, historicalAndCulturalFrame: seed.world.historicalAndCulturalFrame,
    worldHistory: seed.world.worldHistory, geography: seed.world.geography, cosmology: seed.world.cosmology,
    technologyOrMagic: seed.world.technologyOrMagic, socialSystems: seed.world.socialSystems,
    narrativeEngine: seed.world.narrativeEngine, keyArtPrompt: seed.world.keyArtPrompt,
    locations: seed.locations, factions: seed.factions, seasons: seed.seasons,
    generationStatus: "Complete package generated · editable", completeness: audit,
    status: "Draft", seedSource: "CinemaSwarm prompt-to-world genesis", seedData: seed,
    createdAt: now, updatedAt: now
  };
  return { alreadyImported: false, audit, records: { worlds: [world], characters, episodes, panels, assets, reviews } };
}
