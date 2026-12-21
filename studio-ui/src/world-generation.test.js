import test from "node:test";
import assert from "node:assert/strict";
import { buildCompleteWorldImport, validateCompleteWorldSeed } from "./world-generation.js";

function fixture() {
  const characters = ["Asha", "Bako", "Kemi", "Tari"].map((name, i) => ({
    id: "c" + i, name, kind: i === 0 ? "protagonist" : i === 1 ? "antagonist" : i === 2 ? "supporting" : "npc",
    roles: ["story role"], agePresentation: "adult", identity: name + " has a distinct identity and invariant purpose.",
    biography: name + " grew up in a richly described community and carries a formative history.",
    motivation: "Protect the community while confronting a personal contradiction.",
    conflict: "Their loyalties are tested by a concrete opposing force.",
    appearance: "Detailed face, build, complexion, hair, silhouette and distinguishing features for " + name + ".",
    wardrobe: "Layered woven travel garments, practical footwear and a consistent signature accessory.",
    equipment: "A named personal tool with a specific material, use and continuity state.",
    voice: "Measured alto delivery, warm timbre, precise diction and regionally grounded cadence.",
    abilities: ["A defined skill with a clear limitation."], relationships: ["Asha trusts Kemi; this trust is tested."],
    characterArc: "Moves from guarded self-preservation toward accountable leadership.",
    avatarPrompt: "Create a full-body cinematic character portrait of " + name + ", detailed facial identity, distinctive costume, coherent lighting, clean background, no text."
  }));
  const locations = ["Harbor", "Citadel", "Forest"].map((name, i) => ({
    id: "l" + i, name, region: "Northern reach", description: name + " is a richly detailed place with history, purpose and physical layout.",
    atmosphere: "Wind-shaped, textured, inhabited and emotionally distinct.",
    visualPrompt: "Wide cinematic environment concept art of " + name + ", distinctive architecture and atmospheric depth.",
    notableFeatures: ["A landmark with a story function.", "A material or environmental detail."]
  }));
  const factions = ["Tide Assembly", "Ash Court"].map((name) => ({
    id: name.toLowerCase().replaceAll(" ", "-"), name, purpose: "A clear political and narrative purpose within the world.",
    structure: "A defined hierarchy with named offices and decision rules.",
    resources: ["A specific source of influence."], relationships: ["A negotiated rivalry with the opposing faction."],
    visualIdentity: "A distinctive emblem, palette, materials and dress language."
  }));
  const scenes = (ep) => [0, 1, 2].map((n) => ({
    id: "e" + ep + "s" + n, title: "Scene " + n, locationId: "l" + n,
    purpose: "Advance the episode conflict and force a consequential choice.",
    summary: "A clear beginning, turning point and outcome specific to this scene.",
    action: "The participants cross the location, discover evidence and make a choice that changes their options.",
    participants: [characters[n].name],
    dialogue: characters[n].name + ": We cannot return to the old arrangement.",
    performance: "Controlled urgency, interrupted breath and a visible change in resolve.",
    camera: "35mm medium tracking shot, slow lateral dolly into a close reaction.",
    composition: "Foreground obstruction frames the subject; opposing character holds the background axis.",
    lighting: "Directional late-afternoon light, motivated practicals and readable skin tones.",
    visualPrompt: "Cinematic shot with clear character blocking, detailed environment, motivated light and consistent wardrobe.",
    videoPrompt: "Generate a 12-second continuous cinematic shot. Begin in a medium-wide 35mm frame, track laterally as the named character crosses the location, reveal the evidence in a controlled push-in, hold the reaction, preserve facial identity, costume, props and screen direction throughout.",
    negativePrompt: "No identity drift, no extra limbs, no text, no logos, no costume changes, no unexplained props, no jump cuts.",
    soundDesign: "Wind, footsteps, fabric and a specific environmental sound that changes with the action.",
    musicDirection: "A restrained pulse enters on the decision and leaves room for dialogue.",
    continuityIn: "The character enters carrying the same object and unresolved intention from the prior beat.",
    continuityOut: "The evidence is now known and the character's next objective changes.",
    durationSeconds: 12
  }));
  return {
    schema: "cinemaswarm.complete-world.v1", worldId: "test-world", revision: 1,
    world: {
      name: "The Tidebound", genre: "Afro-futurist maritime fantasy", logline: "A coastal society confronts an ancient force.",
      premise: "A richly developed premise with a clear protagonist, conflict and narrative engine.",
      themes: ["memory", "sovereignty", "inheritance"], tone: "Mythic, intimate and adventurous.",
      visualStyle: "Textured cinematic realism with strong material detail and expressive light.",
      historicalAndCulturalFrame: "Fictional setting informed by researched cultural references, with inventions clearly distinguished.",
      worldHistory: "A multi-generation history of migration, alliances and political transformation.",
      geography: "An archipelago of volcanic islands, reefs, highlands and tidal cities.",
      cosmology: "A coherent metaphysical system tied to oceanic cycles and ancestral memory.",
      technologyOrMagic: "A rule-bound system with costs, limits and observable consequences.",
      socialSystems: "Governance, kinship, trade, law and education are fully described.",
      canonRules: ["Rule one is specific and testable.", "Rule two is specific and testable.", "Rule three is specific and testable.", "Rule four is specific and testable.", "Rule five is specific and testable."],
      narrativeEngine: "Each story follows a concrete conflict that reveals a deeper systemic contradiction.",
      keyArtPrompt: "Wide cinematic key art of the archipelago with distinctive architecture, weather and atmosphere."
    },
    characters, locations, factions,
    seasons: [{
      id: "s1", number: 1, title: "The First Tide",
      premise: "The first season establishes the world and the cost of a broken treaty.",
      arc: "The protagonist gathers allies while exposing the structure behind the conflict.",
      finalePayoff: "The first victory changes the political balance but opens a larger mystery.",
      episodes: [1, 2, 3].map((n) => ({
        id: "ep" + n, number: n, title: "Episode " + n,
        logline: "A concise episode-level dramatic promise with a clear consequence.",
        synopsis: "A detailed synopsis with an opening situation, escalation, turning point and outcome.",
        emotionalArc: "Suspicion becomes trust, then is tested by a costly revelation.",
        openingState: "The characters begin with a specific objective and unresolved pressure.",
        closingState: "The objective changes and a new consequence becomes unavoidable.",
        runtimeSeconds: 120, scenes: scenes(n)
      }))
    }]
  };
}

test("validates a complete world with detailed scenes and named characters", () => {
  const result = validateCompleteWorldSeed(fixture(), { expectedEpisodes: 3 });
  assert.equal(result.complete, true);
  assert.equal(result.characterCount, 4);
  assert.equal(result.sceneCount, 9);
});

test("requires a protagonist, antagonist and explicit NPC identity", () => {
  const seed = fixture();
  seed.characters[3].kind = "supporting";
  assert.throws(() => validateCompleteWorldSeed(seed), /npc profile/);
});

test("rejects missing character names and incomplete avatar prompts", () => {
  const seed = fixture();
  seed.characters[0].name = "";
  assert.throws(() => validateCompleteWorldSeed(seed), /characters\[0\].name/);
  const next = fixture();
  next.characters[0].avatarPrompt = "";
  assert.throws(() => validateCompleteWorldSeed(next), /avatarPrompt/);
});

test("rejects thin video prompts and unresolved scene locations", () => {
  const seed = fixture();
  seed.seasons[0].episodes[0].scenes[0].videoPrompt = "A cinematic scene.";
  assert.throws(() => validateCompleteWorldSeed(seed), /videoPrompt/);
  const next = fixture();
  next.seasons[0].episodes[0].scenes[0].locationId = "missing-location";
  assert.throws(() => validateCompleteWorldSeed(next), /unknown location/);
});

test("rejects unresolved placeholders instead of treating them as completed fields", () => {
  const seed = fixture();
  seed.characters[0].voice = "Not specified";
  assert.throws(() => validateCompleteWorldSeed(seed), /unresolved placeholder/);
});

test("requires an actual generated avatar blob for every character", () => {
  const seed = fixture();
  assert.throws(() => buildCompleteWorldImport(seed, []), /Missing generated avatar image/);
});

test("builds a complete editable world estate with avatar assets and detailed scene prompts", () => {
  const seed = fixture();
  const avatars = seed.characters.map((character) => ({
    characterId: character.id, mime: "image/png", blob: new Blob(["png-data"], { type: "image/png" })
  }));
  const result = buildCompleteWorldImport(seed, avatars, "2026-12-20T00:00:00.000Z");
  assert.equal(result.records.worlds.length, 1);
  assert.equal(result.records.characters.length, 4);
  assert.equal(result.records.assets.length, 4);
  assert.equal(result.records.episodes.length, 3);
  assert.equal(result.records.panels.length, 9);
  assert.equal(result.records.reviews.length, 36);
  assert.equal(result.records.characters[0].referenceAssetIds.length, 1);
  assert.match(result.records.panels[0].shot, /VIDEO GENERATION PROMPT/);
  assert.match(result.records.panels[0].shot, /35mm/);
});
