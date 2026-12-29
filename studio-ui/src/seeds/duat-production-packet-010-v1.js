// EP010 production packet. Draft only; Henu identity continuity is explicitly held.
export const DUAT_PRODUCTION_PACKET_010_V1 = {
  "id": "duat-production-packet-e010-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e010",
  "episodeNumber": 10,
  "title": "Henu the Scribe",
  "runtimeTarget": "85–100 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-continuity-hold",
  "sourceAnnotationId": "duat-source-note-e010",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "DUAT-GM-010",
    "name": "Memory Witness",
    "type": "memory / identity association",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerAction": "Attend to the memory or identity clues shown in the scene. Connect only relationships supported by the evidence. Leave unrecovered names and biographies explicitly incomplete.",
    "playerExperience": [
      "Attend to the memory or identity clues shown in the scene.",
      "Connect only relationships supported by the evidence.",
      "Leave unrecovered names and biographies explicitly incomplete."
    ],
    "feedback": "Supported associations become visible; unsupported identity details remain veiled.",
    "recovery": "Review the clues again; guessing never locks an incorrect identity.",
    "durationSeconds": 20,
    "accessibility": "No reflex-only or fail-forward lock; clear visual/audio cue, repeatable interaction, non-punitive recovery.",
    "sourceBoundary": "Modern game abstraction only. Henu's fictional identity and this encounter are not historical claims.",
    "acceptanceChecks": [
      "understandable without prior specialist knowledge",
      "no invented historical quotation, inscription or ritual step",
      "failure or missed timing is recoverable without penalty",
      "incoming/outgoing episode continuity is preserved",
      "learning outcome is demonstrated, not scored as morality"
    ]
  },
  "visualDirection": {
    "status": "draft-not-art-approved-continuity-hold",
    "thesis": "A missing line mirrors the Pharaoh's incomplete name; Henu's knowledge is bounded, not omniscient.",
    "keyBeats": [
      "figure boards from floating platform carrying papyrus",
      "older appearance is shown without implying a second simultaneous Henu body",
      "blank line on papyrus remains unfilled",
      "Henu cannot complete the missing line",
      "Pharaoh compares the blank line with his broken cartouche",
      "single word Remember appears without pseudo-hieroglyphic text"
    ],
    "cameraGrammar": [
      "medium-wide platform and boarding figure",
      "papyrus insert",
      "shot/reverse-shot under dialogue",
      "blank line beside cartouche",
      "quiet two-shot",
      "extreme close-up on the single word"
    ],
    "palette": [
      "dark water",
      "muted papyrus",
      "linen",
      "restrained reed-gold highlight"
    ],
    "guardrails": [
      "Henu is a fictional project character, not an attested historical priest or deity",
      "do not depict two simultaneous Henu bodies until EP009→EP010 identity is resolved",
      "do not invent Henu biography or explain older appearance without canon support",
      "no pseudo-hieroglyphic text",
      "missing line and Pharaoh's personal name remain unrecovered",
      "no omniscient guide behavior"
    ],
    "referenceIds": [],
    "storyboardPanelIds": [
      "duat-s1-e010-p001",
      "duat-s1-e010-p002",
      "duat-s1-e010-p003",
      "duat-s1-e010-p004",
      "duat-s1-e010-p005",
      "duat-s1-e010-p006"
    ]
  },
  "assetDependencies": [
    {
      "id": "CHR-002",
      "name": "Henu",
      "status": "planned-not-generated-not-approved-continuity-hold"
    },
    {
      "id": "CHR-001",
      "name": "The Pharaoh",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-002",
      "name": "Henu's papyrus",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ENV-010",
      "name": "Floating platform",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-BLANK-LINE-EP010-001",
      "name": "Papyrus blank-line insert",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-REMEMBER-EP010-001",
      "name": "Single word Remember",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "EP009 ends with a figure on a floating platform holding a rolled papyrus",
      "Henu is already beside Pharaoh in EP009",
      "EP010 identifies the platform figure as Henu, older in appearance; identity/manifestation relation is UNMEASURED",
      "Pharaoh's personal name remains incomplete",
      "EP009's double river remains fictional synthesis; personal route distinct from Amduat solar journey"
    ],
    "outgoing": [
      "Henu's missing line/name becomes a parallel mystery",
      "Henu admits limits of knowledge rather than claiming omniscience",
      "Pharaoh and Henu begin a reciprocal learning relationship",
      "papyrus line remains blank; Pharaoh's name remains incomplete",
      "single word Remember appears; no further text or name is supplied"
    ],
    "carryForwardLocks": [
      "do not depict two simultaneous Henu bodies until identity continuity is resolved",
      "do not invent a manifestation, reflection or temporal explanation as canon",
      "Henu remains fictional; no historical biography is implied",
      "missing line and Pharaoh's name remain incomplete",
      "do not create pseudo-hieroglyphic text"
    ],
    "localChecks": {
      "ep009ToEp010": "UNMEASURED_HENU_IDENTITY — Henu already present beside Pharaoh; platform figure later identified as Henu",
      "henuKnowledgeBounded": "PASS — admits missing line and knowledge limit",
      "papyrusLineIncomplete": "PASS",
      "pharaohNameIncomplete": "PASS",
      "ep010ToEp011": "UNMEASURED — word Remember handoff requires adjacent script audit",
      "specialistReview": "UNMEASURED"
    }
  },
  "musicScore": {
    "status": "cue-design-only-no-recording",
    "motifs": [
      "Henu motif appears with a missing interval",
      "Pharaoh motif answers but does not complete Henu's interval",
      "water motif remains beneath the dialogue",
      "single reed note accompanies Remember and hands into EP011"
    ],
    "continuousScoreRequirement": "Keep Henu and Pharaoh motifs distinct; do not encode a missing name or line in melody. Continuous score plan only; no recording or mix exists."
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed-provenance-blocked",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved-continuity-hold",
    "ep009ToEp010": "UNMEASURED_HENU_IDENTITY",
    "ep010ToEp011": "UNMEASURED",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_010_SOURCE = "# Through the Dust — Episode Production Packet 010\n## Henu the Scribe\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E010 · 85–100 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED  \n**Art status:** Directional draft · continuity hold; no approved/generated media\n\n## 1. Incoming continuity hold\n\nEP009 places Henu beside Pharaoh and also ends with a figure waiting on a floating platform. EP010 identifies the figure as Henu, older in appearance. The current script does not explain the relationship.\n\n- Do not depict two simultaneous Henu bodies.\n- Do not invent a manifestation, reflection, time-shift or duplicate as canon.\n- Preserve this as UNMEASURED until the script gives a grounded explanation or creator approval is recorded.\n- Henu's missing line and Pharaoh's incomplete personal name remain unrecovered.\n\n## 2. Source boundary\n\nHenu is a fictional project character. The cited project canon/source-map paths in the source annotation were not found at their expected repository locations. His fictional status is retained as a project-canon assertion, but provenance recovery and specialist review remain open. A papyrus prop is not evidence that this fictional priest existed.\n\n## 3. Game mechanic — DUAT-GM-010: Memory Witness\n\n**Type:** Memory / identity association  \n**Status:** Draft interaction · not playtested\n\nAttend to memory and identity clues. Connect only relationships supported by evidence. Leave unrecovered names and biographies incomplete. No guessing lock, invented identity, or omniscient guide.\n\n## 4. Visual direction\n\nA missing line mirrors the Pharaoh's incomplete name. Henu admits the limits of his knowledge.\n\n- Keep Henu's identity staging on hold.\n- Do not depict two simultaneous Henu bodies.\n- Do not invent Henu's biography or explain the older appearance without canon support.\n- Keep the papyrus line blank and the Pharaoh's name incomplete.\n- The final word is “Remember”; no pseudo-hieroglyphic text is generated.\n\n## 5. Audio\n\nHenu's motif enters with a missing interval. The Pharaoh's motif answers without completing it. Water remains underneath; a single reed note accompanies “Remember” and hands into EP011. This is a cue plan only.\n\n## 6. Acceptance\n\n- Henu knowledge boundary: PASS.\n- Papyrus line and Pharaoh's name remain incomplete: PASS.\n- EP009→EP010 identity continuity: UNMEASURED.\n- EP010→EP011 handoff: UNMEASURED.\n- Gameplay, specialist review, visual approval and media generation: not complete.\n";
