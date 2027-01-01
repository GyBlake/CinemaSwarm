// EP018 production packet. Draft only; guardian identity remains unverified.
export const DUAT_PRODUCTION_PACKET_018_V1 = {
  "id": "duat-production-packet-e018-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e018",
  "episodeNumber": 18,
  "title": "The First Gate",
  "runtimeTarget": "85–100 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e018",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "DUAT-GM-018",
    "name": "Gate Recognition",
    "type": "source-aware gate observation",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerAction": "Observe the carved gate and guardian posture. Identify the scene as a guarded passage in a Book of Gates-inspired sequence. Leave the guardian's name blank until a specific textual witness is selected.",
    "playerExperience": [
      "Observe the carved gate and guardian posture.",
      "Identify the scene as a guarded passage in a Book of Gates-inspired sequence.",
      "Leave the guardian's name blank until a specific textual witness is selected."
    ],
    "feedback": "The gate acknowledges source-aware restraint with a narrow line of light; no full passage is granted.",
    "recovery": "Re-inspect the gate and source cues; random name guessing is not required and has no penalty.",
    "durationSeconds": 20,
    "accessibility": "No reflex-only or fail-forward lock; clear visual/audio cue, repeatable observation, non-punitive recovery.",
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
    "thesis": "A formal Book of Gates-inspired guarded passage is distinct from the earlier unnamed threshold; the guardian remains unidentified.",
    "keyBeats": [
      "returned note enters carved gate",
      "figures line lintel",
      "Pharaoh recognizes posture but not identity",
      "Henu distinguishes preliminary threshold from formal sequence",
      "guardian asks for passage name",
      "Pharaoh admits he does not know required name",
      "guardian lowers staff; narrow light opens",
      "three marks illuminate"
    ],
    "cameraGrammar": [
      "symmetrical wide gate",
      "close on threshold motif",
      "two-shot with Henu",
      "close guardian/staff",
      "Pharaoh studies carved scene",
      "three-mark insert"
    ],
    "palette": [
      "stone charcoal",
      "muted gold",
      "deep water",
      "narrow line of light"
    ],
    "guardrails": [
      "Book of Gates-inspired, not a direct copy of a named gate passage",
      "guardian identity/name remains unverified",
      "earlier unnamed threshold remains distinct",
      "no invented hieroglyphic name or pseudo-inscription",
      "gate opens only narrowly; no full passage",
      "do not merge Amduat guarded scenes into Book of Gates"
    ],
    "referenceIds": [],
    "storyboardPanelIds": [
      "duat-s1-e018-p001",
      "duat-s1-e018-p002",
      "duat-s1-e018-p003",
      "duat-s1-e018-p004",
      "duat-s1-e018-p005"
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
      "id": "CHR-009",
      "name": "Unnamed formal gate guardian",
      "status": "planned-not-generated-not-approved-identity-unverified"
    },
    {
      "id": "ENV-018",
      "name": "Formal stone gate",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-012",
      "name": "Three illuminated gate marks",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "EP017 returned note enters the stone doorway and becomes gate tone",
      "earlier EP007 threshold remains an unnamed preliminary encounter",
      "Henu identity hold remains unresolved"
    ],
    "outgoing": [
      "three marks illuminate on the gate",
      "EP019 opens on same three marks: boat, name-sign and hands",
      "guardian name remains unknown",
      "gate opens only narrowly; no full passage"
    ],
    "carryForwardLocks": [
      "do not conflate EP007 preliminary threshold with EP018 formal Book of Gates-inspired sequence",
      "do not assign guardian a name without specific textual witness",
      "do not reproduce exact gate design without source witness",
      "do not merge Amduat and Book of Gates guarded scenes",
      "Henu identity hold remains"
    ],
    "localChecks": {
      "ep017ToEp018": "PASS — returned note becomes gate tone",
      "preliminaryVsFormalGate": "PASS — script explicitly distinguishes them",
      "guardianIdentity": "UNMEASURED — no named passage selected",
      "ep018ToEp019": "PASS — three marks carry into next episode",
      "gateOpensOnlyNarrowly": "PASS",
      "specialistReview": "UNMEASURED"
    }
  },
  "musicScore": {
    "status": "cue-design-only-no-recording",
    "motifs": [
      "EP017 returned note becomes gate tone",
      "restrained stone resonance joins low strings",
      "three marks produce three measured accents",
      "no victory cadence; three-note hook carries into EP019"
    ],
    "continuousScoreRequirement": "Continuous evolving score; preserve the gate as partly closed and guardian identity as unknown. No recording or mix exists."
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved",
    "ep017ToEp018": "PASS",
    "ep018ToEp019": "PASS",
    "guardianIdentity": "UNMEASURED",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_018_SOURCE = "# Through the Dust — Episode Production Packet 018\n## The First Gate\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E018 · 85–100 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED  \n**Art status:** Directional draft · no approved/generated media\n\n## 1. Source boundary\n\nThis is a Book of Gates-inspired formal gate, not a direct reproduction of a named passage. The earlier EP007 threshold remains a distinct preliminary encounter. The guardian is not identified by name because no specific textual witness/passage has been selected.\n\n## 2. Game mechanic — DUAT-GM-018: Gate Recognition\n\n**Type:** Source-aware gate observation  \n**Status:** Draft interaction · not playtested\n\nObserve the carved gate and guardian posture. Recognize the guarded-passage structure, but leave the guardian's name blank until a specific witness is selected. Random guessing is not required.\n\n## 3. Visual direction\n\n- Keep the preliminary threshold and formal gate distinct.\n- Do not merge Amduat guarded scenes into Book of Gates.\n- No invented guardian name or pseudo-inscription.\n- Gate opens only narrowly; no full passage.\n- Three marks carry into EP019.\n\n## 4. Continuity\n\nEP017's returned note becomes the gate tone. Three marks illuminate and carry into EP019. Guardian identity remains unverified.\n\n## 5. Audio\n\nReturned note becomes gate tone; stone resonance and three measured accents carry into EP019. Cue plan only; no recording or mix exists.\n";
