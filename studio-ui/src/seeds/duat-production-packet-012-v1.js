// EP012 production packet. Draft only; chamber imagery remains a composite environment.
export const DUAT_PRODUCTION_PACKET_012_V1 = {
  "id": "duat-production-packet-e012-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e012",
  "episodeNumber": 12,
  "title": "The Hidden Chamber",
  "runtimeTarget": "75–90 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e012",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "DUAT-GM-012",
    "name": "Collective Rhythm",
    "type": "timing / coordination",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerAction": "Listen to the evolving score or environmental pulse. Observe the crew or current's repeating movement. Act on the shared beat to reveal a safe passage or coordinated response.",
    "playerExperience": [
      "Listen to the evolving score or environmental pulse.",
      "Observe the crew or current's repeating movement.",
      "Act on the shared beat to reveal a safe passage or coordinated response."
    ],
    "feedback": "The environment responds to coordinated timing, not force.",
    "recovery": "The pulse loops with a clear cue; missed timing causes no damage or permanent failure.",
    "durationSeconds": 20,
    "accessibility": "No reflex-only or fail-forward lock; clear visual/audio cue, repeatable interaction, non-punitive recovery.",
    "sourceBoundary": "Modern game abstraction only. Not an ancient Egyptian ritual, historical practice or attested game.",
    "acceptanceChecks": [
      "understandable without prior specialist knowledge",
      "no invented historical quotation, inscription or ritual step",
      "failure or missed timing is recoverable without penalty",
      "incoming/outgoing episode continuity is preserved",
      "learning outcome is demonstrated, not scored as morality"
    ]
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "An Amduat-inspired composite chamber is a teaching visualization, not a direct copy of one papyrus witness or hour.",
    "keyBeats": [
      "boat enters star-ceiling chamber",
      "figures arranged in registers",
      "sun disk moves through painted darkness",
      "Pharaoh asks whether figures are prisoners",
      "Henu explains Amduat context and distinguishes Pharaoh from sun god",
      "twelve lights appear along ceiling and reflect on water"
    ],
    "cameraGrammar": [
      "crane into chamber",
      "tracking across registers",
      "close on Pharaoh's hand stopping before wall",
      "medium Henu pointing to solar disk",
      "tilt to twelve lights",
      "water reflection insert"
    ],
    "palette": [
      "painted dark",
      "star gold",
      "deep water",
      "muted stone"
    ],
    "guardrails": [
      "no specific hour/vignette is reproduced unless a witness is named",
      "do not merge distinct Djedmutesankh and Henettawy manuscript sections",
      "do not imply every Amduat witness contains the same figures",
      "do not equate Pharaoh with the sun god",
      "no pseudo-hieroglyphic text",
      "Henu identity hold from EP009/EP010 remains unresolved"
    ],
    "referenceIds": [],
    "storyboardPanelIds": [
      "duat-s1-e012-p001",
      "duat-s1-e012-p002",
      "duat-s1-e012-p003",
      "duat-s1-e012-p004",
      "duat-s1-e012-p005"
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
      "id": "ENV-012",
      "name": "Star-ceiling chamber",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-SUN-DISK-EP012-001",
      "name": "Sun disk in painted darkness",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-TWELVE-LIGHTS-EP012-001",
      "name": "Twelve ceiling lights",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "EP011 wall opens into star-ceiling chamber",
      "EP011's two compositions remain distinct",
      "Henu identity hold from EP009/EP010 remains unresolved",
      "Pharaoh's personal route remains distinct from solar journey"
    ],
    "outgoing": [
      "twelve lights appear along the ceiling",
      "EP013 opens with the same twelve lights igniting",
      "Amduat's twelve-hour structure becomes a tracked learning concept",
      "Henu identity hold remains unresolved"
    ],
    "carryForwardLocks": [
      "this chamber is a composite dramatic environment, not one complete historical manuscript",
      "no specific hour/vignette is reproduced without a witness",
      "do not merge Djedmutesankh and Henettawy papyrus sections",
      "do not equate Pharaoh with sun god",
      "Henu identity hold remains"
    ],
    "localChecks": {
      "ep011ToEp012": "PASS — wall opens to star-ceiling chamber; EP012 opens inside",
      "solarJourneyVsPersonalRoute": "PASS — explicit script distinction",
      "papyrusHourAttribution": "UNMEASURED — no specific hour/vignette assigned",
      "ep012ToEp013": "PASS — twelve lights carry to EP013 opening",
      "henuIdentityHold": "UNMEASURED — carried forward",
      "specialistReview": "UNMEASURED"
    }
  },
  "musicScore": {
    "status": "cue-design-only-no-recording",
    "motifs": [
      "EP011 chamber resonance and water motif continue",
      "low solar motif emerges, distinct from Pharaoh's boat motif",
      "twelve varied pulses form as lights appear",
      "twelfth pulse carries into EP013"
    ],
    "continuousScoreRequirement": "Continuous evolving score, no detached loop reset; preserve solar and personal-route motif distinction. No recording or mix exists."
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved",
    "ep011ToEp012": "PASS",
    "ep012ToEp013": "PASS",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_012_SOURCE = "# Through the Dust — Episode Production Packet 012\n## The Hidden Chamber\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E012 · 75–90 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved/generated media\n\n## 1. Source boundary\n\nThe Amduat describes the sun god's nocturnal journey through the Duat. The Djedmutesankh and Henettawy papyri are distinct Dynasty 21 manuscripts preserving selected hour sections; neither is a complete template for this fictional chamber. The chamber is a composite dramatic environment. No specific hour or vignette is reproduced.\n\n## 2. Game mechanic — DUAT-GM-012: Collective Rhythm\n\n**Type:** Timing / coordination  \n**Status:** Draft interaction · not playtested\n\nListen to the evolving score or environmental pulse, observe the crew/current movement, and act on the shared beat to reveal a safe passage or coordinated response. Missed timing loops with a clear cue; no damage or permanent failure. This is a modern game abstraction, not an ancient ritual or historical practice.\n\n## 3. Visual direction\n\n- Register-arranged figures and a sun disk are a composite teaching visualization.\n- Do not imply every Amduat witness contains the same figures.\n- Do not equate Pharaoh with the sun god.\n- Do not invent hieroglyphs or pseudo-inscriptions.\n- Henu identity hold from EP009/EP010 remains unresolved.\n\n## 4. Continuity\n\nEP011 opens the star-ceiling chamber; EP012 enters it. Twelve lights appear at the end and carry into EP013's opening. The solar journey and Pharaoh's personal route remain distinct.\n\n## 5. Audio\n\nEP011's chamber resonance and water motif continue. A low solar motif emerges, distinct from Pharaoh's boat motif. Twelve varied pulses form; the twelfth carries into EP013. Cue plan only; no recording or mix exists.\n";
