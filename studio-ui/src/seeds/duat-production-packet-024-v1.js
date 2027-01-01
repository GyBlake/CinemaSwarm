// EP024 production packet. Draft only; the solar barque's exact Amduat witness/hour remains unselected.
export const DUAT_PRODUCTION_PACKET_024_V1 = {
  id: "duat-production-packet-e024-v1",
  version: "0.1.0",
  worldId: "world-through-the-dust-duat",
  episodeId: "duat-s1-e024",
  episodeNumber: 24,
  title: "The Solar Boat",
  runtimeTarget: "80–95 seconds",
  scriptStatus: "first-pass-draft-unapproved",
  evidenceStatus: "source-annotation-present-unmeasured",
  artStatus: "directional-draft-no-approved-or-generated-media",
  sourceAnnotationId: "duat-source-note-e024",
  sourceBoundary: {
    evidence: "The Amduat is a specific New Kingdom Books of the Underworld composition depicting the sun god's nocturnal journey. The Met's papyri preserve particular witnesses; separate funerary boat models belong to different contexts and must not be substituted as direct solar-barque evidence.",
    sources: [
      { label: "The Met, Amduat Papyrus of Djedmutesankh", url: "https://www.metmuseum.org/art/collection/search/550898" },
      { label: "The Met, Amduat Papyrus of Henettawy", url: "https://www.metmuseum.org/art/collection/search/551100" },
      { label: "The Met, Model Sailing Boat Transporting a Mummy", url: "https://www.metmuseum.org/art/collection/search/555733" },
      { label: "Royal Collection Trust, Amduat seventh hour", url: "https://www.rct.uk/collection/1145260/amduat-seventh-hour" }
    ],
    dramaticInvention: "The solar vessel revealing this episode's safe channel and the Pharaoh's boat following it.",
    guardrail: "Do not blend the Amduat with generic funerary boat models or other Books of the Underworld. Exact textual witness, hour, crew and iconographic details require specialist selection."
  },
  gameMechanic: {
    id: "DUAT-GM-024",
    name: "Collective Rhythm",
    type: "timing / coordination",
    status: "draft-not-playtested",
    isHistoricalClaim: false,
    playerAction: "Listen to the evolving score and environmental pulse. Observe the vessel crew's repeated movement and the lake current. Coordinate the boat's response on the shared beat to enter the revealed channel.",
    feedback: "The environment responds to coordinated timing rather than force; the player vessel enters the channel but does not join the solar crew.",
    recovery: "The pulse loops with a clear cue; missed timing causes no damage or permanent failure.",
    durationSeconds: 20,
    sourceBoundary: "Modern game abstraction, not an ancient Egyptian ritual, historical navigation method or attested game.",
    acceptanceChecks: [
      "understandable without prior specialist knowledge",
      "no invented historical quotation or ritual step",
      "player boat remains distinct from the solar barque",
      "missed timing is recoverable without penalty",
      "incoming and outgoing continuity are preserved"
    ]
  },
  visualDirection: {
    status: "draft-not-art-approved",
    thesis: "The solar barque is a distinct textual image, not a generic ancient boat; show the Pharaoh's craft following its revealed channel without joining its crew.",
    keyBeats: [
      "great barque emerges from darkness; prow catches gold light",
      "crew positions are shown as an ordered composition, not improvised costume detail",
      "Pharaoh observes the channel revealed through the blade forms",
      "Henu cautions that the divine vessel's order is not Pharaoh's own crew",
      "ferryman guides the smaller boat into the channel; coil shadow moves beneath water"
    ],
    cameraGrammar: ["wide barque silhouette", "measured lateral track across crew positions", "close on reflected channel", "Henu/Pharaoh two-shot", "low waterline follow into the channel and shadow beneath"],
    guardrails: [
      "no final crew costume or iconography until a specific Amduat witness/hour is approved",
      "do not substitute generic funerary boat models for the solar barque",
      "Pharaoh's boat does not join the divine crew",
      "no fabricated hieroglyphic text or translated inscriptions",
      "vessel is a dramatic guide, not a claim of literal historical encounter"
    ],
    storyboardPanelIds: [
      "duat-s1-e024-p001",
      "duat-s1-e024-p002",
      "duat-s1-e024-p003",
      "duat-s1-e024-p004",
      "duat-s1-e024-p005"
    ]
  },
  assetDependencies: [
    { id: "CHR-001", name: "The Pharaoh", status: "planned-not-generated-not-approved" },
    { id: "CHR-002", name: "Henu", status: "planned-not-generated-not-approved" },
    { id: "ENV-024", name: "Solar barque dramatic composition", status: "planned-not-generated-not-approved-witness-selection-required" },
    { id: "CHR-012", name: "Solar barque crew composition", status: "planned-not-generated-not-approved-witness-selection-required" },
    { id: "ENV-021", name: "Black Lake dramatic composite", status: "planned-not-generated-not-approved" },
    { id: "ENV-025", name: "Underwater coil shadow", status: "planned-not-generated-not-approved" }
  ],
  continuity: {
    incoming: [
      "EP023 ends with a vessel shadow crossing the stars",
      "the lake crossing remains ahead until the channel is revealed",
      "farmer obligation remains unresolved"
    ],
    outgoing: [
      "solar-barque imagery becomes a parallel guide",
      "Pharaoh's boat enters the safe channel without joining the divine crew",
      "the channel closes behind them",
      "a vast coil moves beneath the surface and hands into EP025",
      "farmer-memory pulse remains part of the continuous score"
    ],
    crossEpisodeAcceptance: [
      "EP023 vessel-shadow hook resolves as a distinct solar-barque image",
      "Pharaoh's vessel remains separate from the solar crew",
      "EP024→EP025 coil hook is visible without prematurely identifying or resolving the threat"
    ]
  },
  audioPlan: {
    status: "cue-plan-only-not-recorded",
    score: "Expand EP023's low vessel-shadow tone into the solar motif. Preserve the farmer-memory pulse beneath the new harmonic layer. Introduce restrained boat percussion aligned to the crew/current rhythm; avoid a triumphal cadence. Let the coil's low-frequency disturbance enter the final seconds.",
    soundEffects: "Water against wood, restrained hull creak, coordinated oar/rigging texture only where supported by the selected visual witness, low underwater pressure at the final hook. No claim of historically reconstructed instrumentation.",
    continuity: "Solar motif expands but does not replace the unresolved farmer pulse; boat pulse hands into EP025's disrupted rhythm.",
    recordingStatus: "not-recorded"
  },
  productionGate: "draft-packet-only; specialist-review-playtest-art-audio-and-render-gates-open"
};

export const DUAT_PRODUCTION_PACKET_024_SOURCE = `# EP024 · The Solar Boat
Draft production packet. The Amduat is a specific Books of the Underworld composition; exact witness/hour and visual details remain unselected. Generic funerary boat models are not direct evidence for the solar barque. Pharaoh's craft follows a revealed channel but does not join the divine crew. Collective Rhythm is a modern game abstraction. The unresolved farmer pulse continues under the solar motif; the coil shadow hands into EP025. All specialist, gameplay, visual, audio, render and publication gates remain open.`;
