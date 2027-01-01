// EP020 production packet. Draft only; no watcher is identified without a composition-specific witness.
export const DUAT_PRODUCTION_PACKET_020_V1 = {
  id: "duat-production-packet-e020-v1",
  version: "0.1.0",
  worldId: "world-through-the-dust-duat",
  episodeId: "duat-s1-e020",
  episodeNumber: 20,
  title: "The Watchers Who Do Not Sleep",
  runtimeTarget: "80–95 seconds",
  scriptStatus: "first-pass-draft-unapproved",
  evidenceStatus: "source-annotation-present-unmeasured",
  artStatus: "directional-draft-no-approved-or-generated-media",
  sourceAnnotationId: "duat-source-note-e020",
  sourceBoundary: {
    evidence: "Selected funerary compositions contain distinct figures and arrangements. The Amduat and Book of Gates are separate compositions; no watcher in this episode has been matched to a named figure, hour, division, or textual passage.",
    sources: [
      { label: "The Metropolitan Museum of Art, Amduat Papyrus of Henettawy", url: "https://www.metmuseum.org/art/collection/search/551100" },
      { label: "Global Egyptian Museum, Book of Gates", url: "https://www.globalegyptianmuseum.org/glossary.aspx?id=373" },
      { label: "Smarthistory, Ancient Egyptian mortuary texts: an introduction", url: "https://smarthistory.org/ancient-egyptian-mortuary-texts-an-introduction/" },
      { label: "Rune Nyord, The European Invention of the Ancient Egyptian Afterlife, 30 October 2025", url: "https://anetoday.org/european-egyptian-afterlife/" }
    ],
    dramaticInvention: "The passage, vessel, sealed doorway, unnamed watchers, their dialogue, their exact roles, and the watcher stepping aside.",
    guardrail: "Do not merge Amduat and Book of Gates figures or imply that this fictional passage is a literal map or universal afterlife itinerary."
  },
  gameMechanic: {
    id: "DUAT-GM-020",
    name: "Role Inference",
    type: "visual observation / contextual inference",
    status: "draft-not-playtested",
    isHistoricalClaim: false,
    playerAction: "Observe each figure's visible orientation and relation to the vessel, doorway, and path. Match only the role directly supported by the visible scene, or leave it unassigned.",
    feedback: "The player distinguishes observation from interpretation; no hidden historical name is revealed.",
    recovery: "Review the visible arrangement and leave uncertain roles blank. No penalty or forced guess.",
    durationSeconds: 20,
    sourceBoundary: "Modern game abstraction, not an ancient ritual, attested puzzle, or historical classification system.",
    acceptanceChecks: [
      "no named watcher without a specific textual witness",
      "no invented inscription or symbol",
      "observation is distinguished from interpretation",
      "uncertain roles can remain unassigned",
      "non-punitive recovery and no moral score"
    ]
  },
  visualDirection: {
    status: "draft-not-art-approved",
    thesis: "A quiet passage of differentiated silhouettes; the camera records orientation and distance without converting the figures into named deities.",
    keyBeats: [
      "Pharaoh enters through the narrow opening; Henu remains behind the light line",
      "a vessel and sealed doorway are seen in separate compositions within the fictional set",
      "Pharaoh reaches toward the vessel, then withdraws his hand",
      "the camera tracks distinct watcher orientations without assigning identities",
      "one unnamed watcher steps aside; water and blade-like reeds shimmer beyond"
    ],
    cameraGrammar: ["deep wide", "vessel/doorway inserts", "Henu and Pharaoh medium two-shot", "slow lateral pan", "wide reveal toward water"],
    guardrails: [
      "no deity identification or copied named figure",
      "no fabricated hieroglyphs or inscriptions",
      "no universal guardian roster",
      "Henu remains behind the light line until the watcher steps aside",
      "water/blade image is a fictional hook into EP021"
    ],
    storyboardPanelIds: [
      "duat-s1-e020-p001",
      "duat-s1-e020-p002",
      "duat-s1-e020-p003",
      "duat-s1-e020-p004",
      "duat-s1-e020-p005"
    ]
  },
  assetDependencies: [
    { id: "CHR-001", name: "The Pharaoh", status: "planned-not-generated-not-approved" },
    { id: "CHR-002", name: "Henu", status: "planned-not-generated-not-approved-continuity-hold" },
    { id: "CHR-010", name: "Unnamed watchers", status: "planned-not-generated-not-approved-no-identities-assigned" },
    { id: "ENV-019", name: "Passage of Watchers", status: "planned-not-generated-not-approved-fictional-composite" },
    { id: "PRP-015", name: "Vessel", status: "planned-not-generated-not-approved-fictional-prop" },
    { id: "ENV-020", name: "Water and blade field", status: "planned-not-generated-not-approved-fictional-transition-to-EP021" }
  ],
  continuity: {
    incoming: [
      "EP019 gate opens only narrowly; Pharaoh passes through",
      "Henu is with Pharaoh but remains behind the line of light at the opening",
      "EP019 three-mark puzzle is original teaching device, not ancient ritual",
      "ren remains incomplete",
      "farmer obligation remains unresolved"
    ],
    outgoing: [
      "Pharaoh withdraws his hand and does not take the vessel",
      "watcher identities and composition-specific roles remain unassigned",
      "one watcher steps aside; Henu joins Pharaoh",
      "water glitters beneath blade-like forms beyond the passage",
      "farmer obligation and incomplete ren persist"
    ],
    localChecks: {
      "ep019NarrowOpeningToEp020Entry": "STRUCTURAL PASS — source script says Pharaoh enters; Henu remains behind line of light",
      "restraintAndUntakenVessel": "PRESENT IN SCRIPT — needs playable mechanic review",
      "watcherIdentity": "UNMEASURED — no named composition-specific witness",
      "ep020ToEp021WaterBladeHook": "STRUCTURAL PASS — script and five textual storyboard panels carry the image",
      "specialistReview": "UNMEASURED"
    }
  },
  musicScore: {
    status: "cue-design-only-no-recording",
    motifs: [
      "carry EP019's three accents into a held, unresolved tone",
      "thin the arrangement under the vessel warning and dialogue",
      "retain the farmer-memory pulse below the watcher passage",
      "introduce a glassy water harmonic and restrained metallic partials for EP021",
      "no triumph cadence and no full resolution"
    ],
    continuousScoreRequirement: "Maintain a continuous evolving score across EP019–EP021. Cue design only; no recording, mix, or playable master exists."
  },
  acceptance: {
    sourceAnnotation: "present-unreviewed",
    gameMechanic: "draft-not-playtested",
    storyboard: "five textual panels-present-not-illustrated",
    visualDirection: "draft-not-art-approved",
    incomingHandoff: "structural-pass-needs-studio-ledger-reconciliation",
    outgoingHandoff: "structural-pass-needs-studio-ledger-reconciliation",
    scriptApproval: "not-approved",
    generatedMedia: 0,
    studioImport: "not-integrated"
  }
};

export const DUAT_PRODUCTION_PACKET_020_SOURCE = "# Through the Dust — Episode Production Packet 020\n\n## The Watchers Who Do Not Sleep\n\n**World:** world-through-the-dust-duat  \n**Episode:** S01E020 · 80–95 seconds  \n**Status:** First-pass draft; not approved.\n\nThe watchers, vessel, sealed doorway, exact encounter and dialogue are dramatic invention. No watcher is assigned to a named Amduat or Book of Gates figure. The two compositions remain distinct. The player observes visible orientation and context; uncertain roles remain unassigned. The mechanic is a modern game abstraction, not an ancient ritual or inscription test.\n\nFive storyboard references are textual shot plans, not illustrated boards. All character, environment and prop assets remain planned, not generated or approved. Audio cues are design only; no recording or mix exists.\n";
