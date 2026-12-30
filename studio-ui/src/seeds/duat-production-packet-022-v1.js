// EP022 production packet. Draft only; the ferryman's price and restitution exchange are dramatic invention.
export const DUAT_PRODUCTION_PACKET_022_V1 = {
  id: "duat-production-packet-e022-v1",
  version: "0.1.0",
  worldId: "world-through-the-dust-duat",
  episodeId: "duat-s1-e022",
  episodeNumber: 22,
  title: "The Ferryman's Price",
  runtimeTarget: "85–100 seconds",
  scriptStatus: "first-pass-draft-unapproved",
  evidenceStatus: "source-annotation-present-unmeasured",
  artStatus: "directional-draft-no-approved-or-generated-media",
  sourceAnnotationId: "duat-source-note-e022",
  sourceBoundary: {
    evidence: "Book of the Dead 125C includes declarations concerning conduct and provision for people in need. It does not document this ferryman's demand, a plough-restitution toll, or this exchange as a universal funerary rite.",
    sources: [
      { label: "UCL Digital Egypt, Book of the Dead 125C", url: "https://www.ucl.ac.uk/museums-static/digitalegypt/literature/religious/bd125c.html" },
      { label: "UCL Digital Egypt, Book of the Dead 125A", url: "https://www.ucl.ac.uk/museums-static/digitalegypt/literature/religious/bd125a.html" },
      { label: "Fitzwilliam Museum, Egyptian funerary literature", url: "https://book-of-the-dead.fitzmuseum.cam.ac.uk/explore/book-of-the-dead/funerary-literature" }
    ],
    dramaticInvention: "The ferryman's price, farmer debt, luminous plough-memory, rejected gold seal and the lake parting toward a distant field.",
    guardrail: "Do not present a ferryman toll or restitution exchange as an attested Egyptian rite. Keep Book of the Dead 125C distinct from Pyramid Texts, Coffin Texts and Books of the Underworld."
  },
  gameMechanic: {
    id: "DUAT-GM-022",
    name: "Truthful Testimony",
    type: "dialogue / evidence-based choice",
    status: "draft-not-playtested",
    isHistoricalClaim: false,
    playerAction: "Review the known events and consequences. Choose a statement that admits the confiscated plough and royal levy without claiming the debt is repaired. If the evidence is incomplete, state uncertainty rather than inventing details.",
    feedback: "The ferryman's response changes through recognition of the Pharaoh's testimony, not points, payment or a morality meter.",
    recovery: "Revisit the known facts and reconsider the testimony; no resource is lost and no forced guess is required.",
    durationSeconds: 20,
    sourceBoundary: "Modern game abstraction, not an ancient Egyptian ritual, legal procedure or attested game.",
    acceptanceChecks: [
      "understandable without prior specialist knowledge",
      "does not invent historical quotation, inscription or ritual step",
      "distinguishes confession from restitution",
      "does not score morality or imply the debt is resolved",
      "recovery is non-punitive",
      "incoming and outgoing continuity are preserved"
    ]
  },
  visualDirection: {
    status: "draft-not-art-approved",
    thesis: "A rejected royal seal becomes a witness token beside a luminous memory of a farmer's plough; the lake opens only as a dramatic transition, not proof of passage.",
    keyBeats: [
      "ferryman's open hand held in a quiet medium frame",
      "gold seal falls into sand; no exchange or payment occurs",
      "brief memory of the farmer and plough, without asserting a specific historical tool design",
      "Pharaoh gives truthful testimony while the farmer-memory pulse returns",
      "gold seal remains beside the light-line as the distant field appears beyond the still-uncrossed lake"
    ],
    cameraGrammar: ["medium open-hand frame", "ground-level seal insert", "soft memory cutaway", "close testimony/reaction", "wide lake parting with shore foreground retained"],
    guardrails: [
      "ferryman's demand remains fictional",
      "no pseudo-hieroglyphic or fabricated historical inscription",
      "gold seal is a record token, not accepted payment",
      "confession does not equal restitution",
      "group has not crossed the lake by episode end",
      "do not imply Aaru is the fixed next chamber of every funerary itinerary"
    ],
    storyboardPanelIds: [
      "duat-s1-e022-p001",
      "duat-s1-e022-p002",
      "duat-s1-e022-p003",
      "duat-s1-e022-p004",
      "duat-s1-e022-p005"
    ]
  },
  assetDependencies: [
    { id: "CHR-001", name: "The Pharaoh", status: "planned-not-generated-not-approved" },
    { id: "CHR-002", name: "Henu", status: "planned-not-generated-not-approved" },
    { id: "CHR-011", name: "Unnamed ferryman", status: "planned-not-generated-not-approved-identity-unverified" },
    { id: "ENV-021", name: "Black Lake dramatic composite", status: "planned-not-generated-not-approved" },
    { id: "PRP-017", name: "Royal gold seal", status: "planned-not-generated-not-approved" },
    { id: "MEM-001", name: "Farmer and plough memory motif", status: "planned-not-generated-not-approved-fictional-memory-visual" }
  ],
  continuity: {
    incoming: [
      "EP021 ends at the lake shore; group has not crossed",
      "ferryman notices one unassigned shoreline mark; recognition remains fictional",
      "farmer obligation remains unresolved",
      "gold seal is still held by Pharaoh at entry"
    ],
    outgoing: [
      "Pharaoh identifies the confiscated plough and royal levy",
      "obligation is named but not repaired or resolved",
      "gold seal remains in the sand as a record token, not payment",
      "lake parts and reveals a distant field; group remains on the near shore",
      "EP023 may show a vision of the field but must not claim arrival or completed crossing"
    ],
    crossEpisodeAcceptance: [
      "EP021-to-EP022 ferryman recognition and unresolved farmer obligation are preserved",
      "EP022-to-EP023 distant-field image is a vision only; lake crossing remains ahead",
      "no historical toll custom is inferred from the fictional exchange"
    ]
  },
  audioPlan: {
    status: "cue-plan-only-not-recorded",
    score: "Carry EP021's low string and restrained metallic partials forward. Bring the farmer-memory pulse into focus under the testimony; add a muted wooden resonance, then let the unresolved pulse continue beneath the distant reed motif. Do not resolve the debt musically.",
    soundEffects: "Open-hand cloth movement, gold seal landing softly in sand, dry wooden scrape as the plough-memory appears, shallow water movement as the lake parts. Keep effects restrained and non-literal.",
    continuity: "Farmer-memory pulse is inherited from earlier episodes and remains unresolved through EP022 into EP023; the distant reed motif is a preview, not a cadence or final arrival.",
    recordingStatus: "not-recorded"
  },
  productionGate: "draft-packet-only; specialist-review-playtest-art-audio-and-render-gates-open"
};

export const DUAT_PRODUCTION_PACKET_022_SOURCE = `# EP022 · The Ferryman's Price
Draft production packet. The ferryman's demand, plough restitution exchange, luminous memory and lake parting are dramatic invention. Book of the Dead 125C is a separate New Kingdom composition and does not attest this toll. The player-facing mechanic is truthful testimony, not a morality score. Confession names the harm; it does not repair the debt. The gold seal remains a record token. The group does not cross the lake in this episode. The score carries the unresolved farmer-memory pulse into EP023. All visual, gameplay, historical, audio and script approvals remain open.`;
