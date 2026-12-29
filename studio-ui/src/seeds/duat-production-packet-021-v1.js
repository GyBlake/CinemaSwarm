// EP021 production packet. Draft only; the lake and marks remain dramatic invention.
export const DUAT_PRODUCTION_PACKET_021_V1 = {
  id: "duat-production-packet-e021-v1",
  version: "0.1.0",
  worldId: "world-through-the-dust-duat",
  episodeId: "duat-s1-e021",
  episodeNumber: 21,
  title: "A Lake of Knives",
  runtimeTarget: "80–95 seconds",
  scriptStatus: "first-pass-draft-unapproved",
  evidenceStatus: "source-annotation-present-unmeasured",
  artStatus: "directional-draft-no-approved-or-generated-media",
  sourceAnnotationId: "duat-source-note-e021",
  sourceBoundary: {
    evidence: "Some funerary compositions include hazardous regions and protective formulae, but the episode's black lake, blade-like forms, shoreline marks and response to observation are not matched to a named composition or passage.",
    sources: [
      { label: "UCL Digital Egypt, Book of the Dead chapters by number", url: "https://www.ucl.ac.uk/museums-static/digitalegypt/literature/religious/bdbynumber.html" },
      { label: "Smarthistory, Ancient Egyptian mortuary texts: an introduction", url: "https://smarthistory.org/ancient-egyptian-mortuary-texts-an-introduction/" },
      { label: "Rune Nyord, The European Invention of the Ancient Egyptian Afterlife, 30 October 2025", url: "https://anetoday.org/european-egyptian-afterlife/" }
    ],
    dramaticInvention: "The black lake, blade-like forms, shoreline marks, safe interval, ferryman recognition and the exact hazard encounter.",
    guardrail: "Do not attribute this lake to the Amduat or Book of Gates without a specific textual witness. The shoreline marks are fictional design, not hieroglyphs or translated ancient text."
  },
  gameMechanic: {
    id: "DUAT-GM-021",
    name: "Hazard Observation",
    type: "environmental observation / safe-interval inference",
    status: "draft-not-playtested",
    isHistoricalClaim: false,
    playerAction: "Observe the current and the blade-like forms. Identify the narrow gap that holds when the current shifts. Treat shoreline marks as fictional, unassigned clues; do not translate them or claim historical provenance.",
    feedback: "The safe interval becomes visible; the player has not crossed and no historical sign has been decoded.",
    recovery: "The current resets gently and allows another observation cycle; no resource is lost and no forced guess is required.",
    durationSeconds: 20,
    sourceBoundary: "Modern game abstraction, not an ancient ritual, attested puzzle or historical navigation method.",
    acceptanceChecks: [
      "understandable without prior specialist knowledge",
      "no invented historical quotation, inscription or ritual step",
      "shoreline marks remain unread and unassigned",
      "failure or missed timing is recoverable without penalty",
      "incoming/outgoing continuity is preserved"
    ]
  },
  visualDirection: {
    status: "draft-not-art-approved",
    thesis: "A dangerous water threshold is communicated through current, reflection and synchronized blade movement; no invented hieroglyphic writing is shown.",
    keyBeats: [
      "wide lake surface with blade-like forms rising from water",
      "one blade turns toward Pharaoh's shadow",
      "unassigned abstract shoreline marks remain distant and unreadable",
      "current shifts and a narrow gap holds for one breath",
      "the ferryman notices one mark and turns away"
    ],
    cameraGrammar: ["wide lake establish", "shadow/blade insert", "distant abstract mark insert without readable glyphs", "low waterline observation", "ferryman reaction"],
    guardrails: [
      "do not render pseudo-hieroglyphs or readable invented signs",
      "no claim that the lake is an attested Amduat or Book of Gates scene",
      "group does not cross in EP021",
      "ferryman recognition remains fictional and unresolved",
      "farmer obligation remains unresolved"
    ],
    storyboardPanelIds: [
      "duat-s1-e021-p001",
      "duat-s1-e021-p002",
      "duat-s1-e021-p003",
      "duat-s1-e021-p004",
      "duat-s1-e021-p005"
    ]
  },
  assetDependencies: [
    { id: "CHR-001", name: "The Pharaoh", status: "planned-not-generated-not-approved" },
    { id: "CHR-002", name: "Henu", status: "planned-not-generated-not-approved-continuity-hold" },
    { id: "CHR-011", name: "Unnamed ferryman", status: "planned-not-generated-not-approved-identity-unverified" },
    { id: "ENV-021", name: "Black Lake dramatic composite", status: "planned-not-generated-not-approved" },
    { id: "PRP-016", name: "Abstract shoreline marks", status: "planned-not-generated-not-approved-fictional-no-hieroglyphs" }
  ],
  continuity: {
    incoming: [
      "EP020 watcher steps aside; water glitters beneath blade-like forms",
      "Pharaoh and Henu enter the lake threshold passage",
      "watcher identities remain unassigned",
      "farmer obligation remains unresolved"
    ],
    outgoing: [
      "Pharaoh observes current and blade movement instead of forcing passage",
      "group has not crossed",
      "shoreline marks remain unread and unassigned",
      "ferryman notices one mark and turns away; recognition is fictional and unresolved",
      "farmer obligation persists into EP022"
    ],
    localChecks: {
      "ep020WaterBladeHookToEp021": "STRUCTURAL PASS — visual hook continues",
      "hazardObservation": "SCRIPT/MECHANIC ALIGNED — no sign decoding",
      "shorelineMarkBoundary": "PASS — fictional abstract mark only, no historical reading",
      "ep021ToEp022FerrymanHook": "STRUCTURAL PASS — recognition continues as dramatic invention",
      "crossingState": "PASS — group has not crossed",
      "specialistReview": "UNMEASURED"
    }
  },
  musicScore: {
    status: "cue-design-only-no-recording",
    motifs: [
      "carry EP020's distant water harmonic into a held low string",
      "restrained metallic partials suggest blade movement without percussion",
      "safe interval appears through harmonic motion, not a triumphant cadence",
      "unresolved farmer pulse persists",
      "ferryman cue enters EP022"
    ],
    continuousScoreRequirement: "Continuous evolving score from EP020 through EP022; cue design only, no recording or mix exists."
  },
  acceptance: {
    sourceAnnotation: "present-unreviewed",
    gameMechanic: "draft-not-playtested",
    storyboard: "five textual panels-present-not-illustrated",
    visualDirection: "draft-not-art-approved",
    incomingHandoff: "structural-pass-pending-studio-ledger-reconciliation",
    outgoingHandoff: "structural-pass-pending-studio-ledger-reconciliation",
    scriptApproval: "not-approved",
    generatedMedia: 0,
    studioImport: "not-integrated"
  }
};

export const DUAT_PRODUCTION_PACKET_021_SOURCE = "# Through the Dust — Episode Production Packet 021\n\n## A Lake of Knives\n\n**World:** world-through-the-dust-duat  \n**Episode:** S01E021 · 80–95 seconds  \n**Status:** First-pass draft; not approved.\n\nThe black lake, blade-like forms, shoreline marks and ferryman recognition are dramatic invention. No named Amduat or Book of Gates scene has been selected. The marks are fictional graphic design, not hieroglyphs or translated ancient text. The modern game mechanic is Hazard Observation: observe current and blade movement, identify a recoverable safe interval, and do not force passage.\n\nFive storyboard references are textual shot plans, not illustrated boards. Assets remain planned; no generated media, recorded audio, rendered master or published episode is claimed.\n";
