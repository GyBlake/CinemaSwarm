// EP013 production packet. Draft only; hour/gate distinctions remain explicit.
export const DUAT_PRODUCTION_PACKET_013_V1 = {
  "id": "duat-production-packet-e013-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e013",
  "episodeNumber": 13,
  "title": "Twelve Divisions",
  "runtimeTarget": "80–95 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e013",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "DUAT-GM-013",
    "name": "Source Distinction",
    "type": "comparative source reading",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerAction": "Open the distinct source panels presented in the scene. Identify what each witness actually depicts or says. Keep differences visible rather than merging them into one map.",
    "playerExperience": [
      "Open the distinct source panels presented in the scene.",
      "Identify what each witness actually depicts or says.",
      "Keep differences visible rather than merging them into one map."
    ],
    "feedback": "A source-aware comparison reveals the next interpretive clue.",
    "recovery": "Return to each panel; no source is discarded for disagreeing with another.",
    "durationSeconds": 20,
    "accessibility": "No reflex-only or fail-forward lock; clear visual/audio cue, repeatable interaction, non-punitive recovery.",
    "sourceBoundary": "Modern game abstraction only. Not an ancient Egyptian ritual, historical practice or attested game.",
    "acceptanceChecks": [
      "Amduat hours and Book of Gates divisions remain separately labeled",
      "shared count does not imply identical composition",
      "no unsupported date, scene or text is assigned to either source",
      "no invented historical quotation or inscription",
      "learning is demonstrated through comparison, not morality scoring"
    ]
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "Two related compositions retain separate visual and textual identities even when both organize the nocturnal journey into twelve divisions.",
    "keyBeats": [
      "twelve lights ignite",
      "Pharaoh mistakes them for doors",
      "Henu distinguishes hours from gates",
      "two scrolls show separate twelve-part structures",
      "first light moves onto water and becomes distant solar barque",
      "Pharaoh's boat remains separate"
    ],
    "cameraGrammar": [
      "wide ceiling view",
      "close on first/second lights",
      "two-shot",
      "split composition with separate scrolls",
      "light-to-water transition",
      "long lens on distant barque"
    ],
    "palette": [
      "star gold",
      "deep water",
      "papyrus",
      "distant solar amber"
    ],
    "guardrails": [
      "do not equate hour with gate",
      "do not imply identical content or arrangement",
      "do not reproduce exact manuscript images without witness and date",
      "do not imply a universal shared clock",
      "solar barque remains separate from Pharaoh's boat",
      "Henu identity hold remains"
    ],
    "referenceIds": [],
    "storyboardPanelIds": [
      "duat-s1-e013-p001",
      "duat-s1-e013-p002",
      "duat-s1-e013-p003",
      "duat-s1-e013-p004",
      "duat-s1-e013-p005"
    ]
  },
  "assetDependencies": [
    {
      "id": "CHR-001",
      "name": "The Pharaoh",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "CHR-002",
      "name": "Henu",
      "status": "planned-not-generated-not-approved-continuity-hold"
    },
    {
      "id": "ENV-013",
      "name": "Star-ceiling twelve-light environment",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-008",
      "name": "Amduat didactic scroll",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-009",
      "name": "Book of Gates didactic scroll",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ENV-014",
      "name": "Distant solar barque",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "EP012 ends with twelve lights reflected on water",
      "EP013 opens with same twelve lights igniting",
      "Amduat and Book of Gates remain distinct compositions",
      "Henu identity hold from EP009/EP010 remains unresolved"
    ],
    "outgoing": [
      "first light moves onto water and becomes distant solar barque",
      "EP014 opens with the same distant luminous barque",
      "Pharaoh's boat remains separate and follows at respectful distance",
      "twelve-hour learning concept is tracked without equating gate count and hour count"
    ],
    "carryForwardLocks": [
      "Amduat twelve hours and Book of Gates twelve divisions are not interchangeable",
      "no single universal clock or route is asserted",
      "no specific hour/vignette is adapted without named witness",
      "solar barque is not Pharaoh's boat",
      "Henu identity hold remains"
    ],
    "localChecks": {
      "ep012ToEp013": "PASS — twelve-light handoff",
      "hourVsGate": "PASS — explicit distinction",
      "amduatVsBookOfGates": "PASS — separate scrolls and labels",
      "historicalWitnessAssignment": "UNMEASURED — no specific hour/scene assigned to the didactic sheets",
      "ep013ToEp014": "PASS — first light becomes distant barque; EP014 opens on barque",
      "henuIdentityHold": "UNMEASURED — carried forward",
      "specialistReview": "UNMEASURED"
    }
  },
  "musicScore": {
    "status": "cue-design-only-no-recording",
    "motifs": [
      "EP012 twelfth pulse enters",
      "twelve varied pulses complete",
      "first pulse moves onto water and transforms into distant solar-barque motif",
      "solar barque motif remains separate from Pharaoh's boat rhythm",
      "EP014 receives the distant solar motif"
    ],
    "continuousScoreRequirement": "Continuous evolving score; do not make twelve pulses identical gates or merge solar barque and Pharaoh boat motifs. No recording or mix exists."
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved",
    "ep012ToEp013": "PASS",
    "ep013ToEp014": "PASS",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_013_SOURCE = "# Through the Dust — Episode Production Packet 013\n## Twelve Divisions\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E013 · 80–95 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved/generated media\n\n## 1. Historical source distinction\n\nThe Amduat organizes the nocturnal solar journey into twelve hours. The Book of Gates is a distinct composition with twelve divisions/departments and its own gate/guardian structure. A shared count does not make the structures, iconography or text interchangeable. No single universal clock is asserted.\n\n## 2. Game mechanic — DUAT-GM-013: Source Distinction\n\n**Type:** Comparative source reading  \n**Status:** Draft interaction · not playtested\n\nOpen the distinct source panels, identify what each witness actually depicts or says, and keep differences visible rather than merging them into one map.\n\n## 3. Visual direction\n\n- Twelve lights do not equal twelve gates.\n- Two scrolls remain separate.\n- No exact manuscript image is reproduced without a named witness and date.\n- The first light becomes a distant solar barque; Pharaoh's boat remains separate.\n\n## 4. Continuity\n\nEP012's twelve lights carry into EP013. The first light moves onto water and becomes the distant barque shown in EP014. Henu identity hold remains unresolved.\n\n## 5. Audio\n\nTwelve varied pulses transform into a distant solar-barque motif; keep it separate from Pharaoh's boat rhythm. Cue plan only; no recording or mix exists.\n";
