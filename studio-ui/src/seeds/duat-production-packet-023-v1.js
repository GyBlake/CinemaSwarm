// EP023 production packet. Draft only; the Field of Reeds glimpse is a dramatic preview, not a universal itinerary claim.
export const DUAT_PRODUCTION_PACKET_023_V1 = {
  id: "duat-production-packet-e023-v1",
  version: "0.1.0",
  worldId: "world-through-the-dust-duat",
  episodeId: "duat-s1-e023",
  episodeNumber: 23,
  title: "A Field Without Dawn",
  runtimeTarget: "75–90 seconds",
  scriptStatus: "first-pass-draft-unapproved",
  evidenceStatus: "source-annotation-present-unmeasured",
  artStatus: "directional-draft-no-approved-or-generated-media",
  sourceAnnotationId: "duat-source-note-e023",
  sourceBoundary: {
    evidence: "Book of the Dead 110 is associated with the Fields of Hetep and includes agricultural and sailing imagery. This does not establish the episode's fleeting field vision as the next physical chamber on a universal Duat route.",
    sources: [
      { label: "UCL Digital Egypt, Book of the Dead chapters by number (Chapter 110)", url: "https://www.ucl.ac.uk/museums-static/digitalegypt/literature/religious/bdbynumber.html" },
      { label: "UCL Digital Egypt, Book of the Dead 99", url: "https://www.ucl.ac.uk/museums-static/digitalegypt/literature/religious/bd99.html" },
      { label: "Fitzwilliam Museum, Egyptian funerary literature", url: "https://book-of-the-dead.fitzmuseum.cam.ac.uk/explore/book-of-the-dead/funerary-literature" }
    ],
    dramaticInvention: "The distant field appearing across this particular lake, fading on command, and the vessel shadow that follows.",
    guardrail: "Keep Aaru/Fields of Hetep distinct from Duat geography and from specific Books of the Underworld. Do not render a universal route or claim the Pharaoh has arrived."
  },
  gameMechanic: {
    id: "DUAT-GM-023",
    name: "Field Stewardship",
    type: "environmental / cooperative planning",
    status: "draft-not-playtested",
    isHistoricalClaim: false,
    playerAction: "Read the field, canal and workers' needs in the vision. Route water or provisions to relevant places, then check whether the plan sustains the wider field rather than one privileged store.",
    feedback: "The field responds with visible flow, growth or shared activity; the vision remains a preview and does not become a completed arrival.",
    recovery: "Adjust the layout before committing the scene state; no resource is lost and no single correct historical irrigation plan is asserted.",
    durationSeconds: 20,
    sourceBoundary: "Modern game abstraction inspired by agricultural imagery in selected funerary compositions; not an ancient ritual, historical irrigation reconstruction or attested game.",
    acceptanceChecks: [
      "understandable without prior specialist knowledge",
      "no invented historical quotation, inscription or ritual step",
      "does not imply a universal afterlife itinerary",
      "the field remains a vision rather than an arrival",
      "recovery is non-punitive",
      "incoming and outgoing continuity are preserved"
    ]
  },
  visualDirection: {
    status: "draft-not-art-approved",
    thesis: "The blessed field is seen as a transient vision across the water; its visual grammar must not collapse Aaru into a literal Duat chamber.",
    keyBeats: [
      "distant reeds and waterways appear beyond the lake without sunrise",
      "Pharaoh steps toward the vision but does not leave the near shore",
      "Henu frames the field as an image of blessed existence, not a guaranteed endpoint",
      "the field fades and the lake's blade forms return",
      "a vast vessel shadow crosses the stars as the next threshold hook"
    ],
    cameraGrammar: ["long-lens field reveal", "measured push toward Pharaoh's halted step", "two-shot for Henu's distinction", "wide vision fade returning to lake geometry", "tilt from water reflection to vessel shadow in the stars"],
    guardrails: [
      "no sunrise or claim of final arrival",
      "no universal fixed Duat itinerary",
      "no invented hieroglyphic text or pseudo-inscriptions",
      "the lake crossing remains ahead",
      "the vessel shadow is a dramatic hook, not an identified historical object"
    ],
    storyboardPanelIds: [
      "duat-s1-e023-p001",
      "duat-s1-e023-p002",
      "duat-s1-e023-p003",
      "duat-s1-e023-p004",
      "duat-s1-e023-p005"
    ]
  },
  assetDependencies: [
    { id: "CHR-001", name: "The Pharaoh", status: "planned-not-generated-not-approved" },
    { id: "CHR-002", name: "Henu", status: "planned-not-generated-not-approved" },
    { id: "ENV-023", name: "Distant Field of Reeds vision", status: "planned-not-generated-not-approved-period-review-required" },
    { id: "ENV-021", name: "Black Lake dramatic composite", status: "planned-not-generated-not-approved" },
    { id: "ENV-024", name: "Vessel shadow / star field", status: "planned-not-generated-not-approved-unidentified-dramatic-hook" }
  ],
  continuity: {
    incoming: [
      "EP022 names the farmer debt but does not repair it",
      "gold seal remains on the near shore as a record token",
      "lake has opened in the distance but the group has not crossed"
    ],
    outgoing: [
      "Aaru/Field of Reeds appears as a vision only; Pharaoh has not entered it",
      "the lake crossing remains ahead",
      "blade forms return when the vision fades",
      "a great vessel shadow crosses the stars and becomes EP024's hook",
      "farmer obligation remains unresolved"
    ],
    crossEpisodeAcceptance: [
      "EP022-to-EP023 distant field is a vision, not physical arrival",
      "EP023-to-EP024 vessel shadow is a visual hook, not a claim that Pharaoh joined a divine crew",
      "farmer-memory pulse remains unresolved under the field motif"
    ]
  },
  audioPlan: {
    status: "cue-plan-only-not-recorded",
    score: "Carry EP022's unresolved farmer-memory pulse and lake metallic resonance. Introduce the distant reed-breath/Aaru motif briefly as a filtered harmonic color; withdraw it when the field fades. Let a low vessel-shadow tone enter the final seconds without cadence or triumph.",
    soundEffects: "Distant reed breath, soft water movement, metallic lake resonance returning as the vision fades, then a low airy pressure tone with the vessel shadow. No literal ancient instrument claim.",
    continuity: "Farmer-memory pulse remains unresolved; Aaru motif is a brief vision layer; vessel-shadow tone hands into EP024 without closing the score.",
    recordingStatus: "not-recorded"
  },
  productionGate: "draft-packet-only; specialist-review-playtest-art-audio-and-render-gates-open"
};

export const DUAT_PRODUCTION_PACKET_023_SOURCE = `# EP023 · A Field Without Dawn
Draft production packet. Book of the Dead 110 is associated with the Fields of Hetep, but this episode's distant field vision is a dramatic preview, not proof of a fixed Duat itinerary or completed arrival. The Field Stewardship interaction is a modern game abstraction, not a reconstructed ancient irrigation practice. The lake crossing remains ahead. The farmer-memory pulse stays unresolved; the brief reed motif withdraws as the vessel shadow appears. All specialist, gameplay, visual, audio, render and publication gates remain open.`;
