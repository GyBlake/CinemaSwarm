// EP016 production packet. Draft only; the memory-bearing oar is fictional.
export const DUAT_PRODUCTION_PACKET_016_V1 = {
  "id": "duat-production-packet-e016-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e016",
  "episodeNumber": 16,
  "title": "The Oar That Remembers",
  "runtimeTarget": "80–95 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e016",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "DUAT-GM-016",
    "name": "Evidence Observation",
    "type": "observation / evidence classification",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerAction": "Inspect the scene's visible clues. Select what is directly observable rather than inferred. Confirm the distinction between evidence and interpretation.",
    "playerExperience": [
      "Inspect the scene's visible clues.",
      "Select what is directly observable rather than inferred.",
      "Confirm the distinction between evidence and interpretation."
    ],
    "feedback": "The scene marks the observation as grounded, interpreted or still unknown.",
    "recovery": "Re-open the clue set and revise the classification; no resource or state is lost.",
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
    "thesis": "The oar is a fictional memory-bearing object that forces the Pharaoh to distinguish a signed command from its unverified consequence.",
    "keyBeats": [
      "abstractly marked oar lies across Pharaoh's knees",
      "oar refuses to move",
      "farmer's empty granary image flickers along grain",
      "Pharaoh admits he signed order but did not see delivery",
      "oar floats toward ferryman then rests within reach",
      "wind rises while sail moves silently"
    ],
    "cameraGrammar": [
      "insert on oar mark",
      "macro along wood grain",
      "farmer granary image insert",
      "two-shot Pharaoh/Henu",
      "wide boat drift",
      "silent sail close-up"
    ],
    "palette": [
      "dark wood",
      "granary dust",
      "water blue-black",
      "muted linen"
    ],
    "guardrails": [
      "oar memory function is dramatic invention",
      "no speaking-oar voice",
      "oar mark remains abstract and untranslated",
      "broken promise and village supply failure are fictional story events, not historical case record",
      "do not imply material boat models are this oar",
      "farmer obligation remains unresolved"
    ],
    "referenceIds": [],
    "storyboardPanelIds": [
      "duat-s1-e016-p001",
      "duat-s1-e016-p002",
      "duat-s1-e016-p003",
      "duat-s1-e016-p004",
      "duat-s1-e016-p005"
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
      "id": "CHR-008",
      "name": "Ferryman",
      "status": "planned-not-generated-not-approved-identity-unmeasured"
    },
    {
      "id": "PRP-011",
      "name": "Abstractly marked memory-bearing oar",
      "status": "planned-not-generated-not-approved-fictional"
    },
    {
      "id": "ONE-SHOT-FARMER-GRANARY-EP016-001",
      "name": "Empty granary memory image",
      "status": "planned-not-generated-not-approved-fictional"
    }
  ],
  "continuity": {
    "incoming": [
      "EP015 oar with abstract familiar mark enters Pharaoh's boat",
      "attendants remain unnamed and separate from Pharaoh's crew",
      "Henu identity hold remains unresolved"
    ],
    "outgoing": [
      "Pharaoh's broken promise to villages becomes a named unresolved obligation",
      "he distinguishes intention from consequence and command from delivery",
      "oar turns and rests within reach",
      "wind rises while sail moves silently; EP017 opens in near-silence"
    ],
    "carryForwardLocks": [
      "oar's memory function is dramatic invention, not an attested artifact or spell",
      "village-supply failure is fictional story evidence, not a historical case",
      "farmer obligation remains unresolved; no verdict/restitution/forgiveness",
      "oar mark remains abstract and untranslated",
      "Henu identity hold remains"
    ],
    "localChecks": {
      "ep015ToEp016": "PASS — oar mark carries into opening",
      "materialOarVsFictionalOar": "PASS — boat models distinguished from memory oar",
      "commandVsConsequence": "PASS — script separates signed order from observed delivery",
      "farmerObligation": "OPEN — unresolved, no moral closure",
      "ep016ToEp017": "PASS — silent wind hands into soundless dune",
      "henuIdentityHold": "UNMEASURED — carried forward",
      "specialistReview": "UNMEASURED"
    }
  },
  "musicScore": {
    "status": "cue-design-only-no-recording",
    "motifs": [
      "EP015 wooden oar knock enters",
      "Pharaoh motif interrupted",
      "farmer-memory pulse returns beneath dialogue",
      "no moral victory cadence",
      "wind rises and sound layer disappears into EP017 silence"
    ],
    "continuousScoreRequirement": "Continuous evolving score with deliberate subtraction into silence; no detached loop reset. No recording or mix exists."
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved",
    "ep015ToEp016": "PASS",
    "ep016ToEp017": "PASS",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_016_SOURCE = "# Through the Dust — Episode Production Packet 016\n## The Oar That Remembers\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E016 · 80–95 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED  \n**Art status:** Directional draft · no approved/generated media\n\n## 1. Source boundary\n\nThe Met's Middle Kingdom funerary boat model and separate solar boat model document distinct vessel representations. Neither is a speaking or memory-bearing oar. The oar's memory function, abstract mark and the Pharaoh's broken village-supply promise are fictional narrative elements, not an ancient artifact, spell or historical case record.\n\n## 2. Game mechanic — DUAT-GM-016: Evidence Observation\n\n**Type:** Observation / evidence classification  \n**Status:** Draft interaction · not playtested\n\nInspect visible clues and classify what is directly observable versus inferred. The player may revise classifications; no resource or state is lost.\n\n## 3. Visual direction\n\n- Keep the oar mark abstract and untranslated.\n- Do not give the oar a speaking voice.\n- The empty granary is a fictional memory image, not a documented historical event.\n- The Pharaoh's signed order and failed delivery are story evidence, not a claim about a named historical Pharaoh.\n- Farmer obligation remains unresolved.\n\n## 4. Continuity\n\nEP015's abstractly marked oar enters the boat. EP016 makes the obligation explicit but does not resolve it. Wind rises and sound disappears into EP017.\n\n## 5. Audio\n\nWood knock interrupts the Pharaoh motif; farmer-memory pulse returns; no moral victory cadence. Wind rises and the sound layer is removed into silence. Cue plan only; no recording or mix exists.\n";
