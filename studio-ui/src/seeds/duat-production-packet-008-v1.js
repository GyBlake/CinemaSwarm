// EP008 production packet. Draft only; no historical, art, gameplay or media approval is implied.
export const DUAT_PRODUCTION_PACKET_008_V1 = {
  "id": "duat-production-packet-e008-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e008",
  "episodeNumber": 8,
  "title": "The First Ferryman",
  "runtimeTarget": "75–90 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e008",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "PROVISION-01",
    "name": "Shared Provision",
    "type": "cooperative resource stewardship / non-monetary choice",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerExperience": [
      "Observe Pharaoh offer gold seal; ferryman does not take it.",
      "Inspect loaf, water jar and folded linen Henu places on bank.",
      "Recognize gold and royal status do not perform the work of sustaining a crossing.",
      "Divide bread and place half beside water; no food is consumed or removed from world state.",
      "Observe ferryman take pole and prepare boat.",
      "Current begins to flow away from stars; crossing is permitted in this story scene."
    ],
    "rules": [
      "Ferryman's exchange is dramatic invention, not universal ancient toll or ritual.",
      "Gold is not accepted as payment; it remains with Pharaoh.",
      "Bread, water and linen are signs of provision and remembrance, not currency or score.",
      "Player does not purchase passage or gain a morality reward.",
      "Sharing is visible action, not proof one act repairs the unresolved provisioning injustice.",
      "Boat is river craft; do not copy solar barque or treat museum model as universal template.",
      "Current reversal is fictional story-world geography."
    ],
    "stateFlags": {
      "provision_resource_introduced": true,
      "bread_shared": true,
      "water_provided": true,
      "linen_provided": true,
      "gold_seal_not_accepted": true,
      "ferryman_present": true,
      "crossing_permitted": true,
      "farmer_memory_unresolved": true,
      "current_flows_away_from_stars": true
    },
    "narrativePayoff": "Pharaoh chooses sharing over purchase; provision becomes an active relationship rather than a royal possession.",
    "durationSeconds": 25,
    "playerAction": "Inspect the gold seal and provisions, then divide the bread and place it beside the water.",
    "feedback": "The ferryman prepares the boat after the shared provision action; no currency or score is awarded.",
    "recovery": "Revisit the provisions and sharing choice; no resource is permanently consumed.",
    "accessibility": "No reflex-only lock; clear visual/audio cues, repeatable interaction, non-punitive recovery.",
    "acceptanceChecks": [
      "gold seal remains with Pharaoh",
      "bread/water/linen not converted to currency",
      "farmer memory remains unresolved",
      "boat craft distinct from solar barque",
      "no universal historical toll claim"
    ],
    "sourceBoundary": "Modern game abstraction; ferryman exchange and current reversal are dramatic invention."
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "Quiet practical refusal; provision is material care, not magical currency.",
    "keyBeats": [
      "wide bank with ferryman and narrow boat",
      "gold seal offered and refused",
      "Henu places loaf, water and linen",
      "Pharaoh divides bread",
      "ferryman takes pole",
      "river flows away from star reflection"
    ],
    "cameraGrammar": [
      "wide bank/boat/ferryman",
      "gold seal insert",
      "medium Henu placing provisions",
      "bread division close-up",
      "low-angle pole",
      "river current/star reflection insert"
    ],
    "palette": [
      "dark water",
      "muted wood",
      "linen",
      "bread ochre",
      "restrained gold"
    ],
    "guardrails": [
      "no toll payment",
      "no gold acceptance",
      "no solar barque confusion",
      "no invented ritual",
      "no final period lock"
    ],
    "referenceIds": [
      "REF-BOAT-001"
    ],
    "storyboardPanelIds": [
      "duat-s1-e008-p001",
      "duat-s1-e008-p002",
      "duat-s1-e008-p003",
      "duat-s1-e008-p004",
      "duat-s1-e008-p005",
      "duat-s1-e008-p006"
    ]
  },
  "assetDependencies": [
    {
      "id": "ENV-005",
      "name": "River Beneath River",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "CHR-001",
      "name": "The Pharaoh",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "CHR-002",
      "name": "Henu",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "CHR-008",
      "name": "Ferryman",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-003",
      "name": "Gold seal",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-004",
      "name": "Loaf",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-WATER-JAR-EP008-001",
      "name": "Water jar",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-LINEN-STRIP-EP008-001",
      "name": "Folded linen strip",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "EP007 pole strike repeats at EP008 opening and is revealed when the ferryman's pole tip touches stone",
      "provisioning injustice remains unresolved; no verdict or restitution",
      "EP005 one-off boatman and EP008 ferryman distinct",
      "No EP005 or EP006 crossing is implied; EP008 is a later river encounter and passage is only permitted after shared provision in this scene",
      "personal name incomplete",
      "daughter voice-only; cannot answer"
    ],
    "outgoing": [
      "gold seal refused and remains with Pharaoh",
      "bread divided; water and linen offered as provision",
      "sharing makes passage possible; EP009 opens with the boat leaving the bank",
      "ferryman takes pole",
      "farmer/provisioning memory remains unresolved",
      "river flows away from stars"
    ],
    "carryForwardLocks": [
      "current reversal remains fictional geography",
      "provision is narrative concept, not currency",
      "gold seal remains with Pharaoh",
      "farmer memory remains unresolved",
      "ferryman distinct from EP005 boatman and EP006 guardian"
    ],
    "localChecks": {
      "ep007PoleStrike": "PASS",
      "ep005BoatmanVsEp008Ferryman": "PASS",
      "goldNotAccepted": "PASS",
      "sharingNotRestitution": "PASS",
      "provisionNotCurrency": "PASS",
      "ep008ToEp009": "PASS — current-away-from-stars hook hands to boat leaving bank",
      "specialistReview": "UNMEASURED"
    }
  },
  "musicScore": {
    "status": "cue-design-only-no-recording",
    "motifs": [
      "bread cloth and water against hull",
      "pole scrape",
      "first clear pulse of Pharaoh motif softens",
      "ka motif enters",
      "water motif inverts into EP009"
    ],
    "continuousScoreRequirement": "Evolve continuously through the pole scrape and current inversion; no detached loop reset."
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved",
    "ep007ToEp008": "PASS",
    "ep008ToEp009": "PASS — current-away-from-stars hook hands to boat leaving bank",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_008_SOURCE = "# Through the Dust — Episode Production Packet 008\n## The First Ferryman\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E008 · 75–90 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved or generated media\n\n## 1. Continuity bridge from EP007\n\nEP007 ends with a pole striking stone beyond the dunes. EP008 opens on a riverbank with a ferryman beside a narrow boat; the opening pole strike is the sound's source.\n\n- The EP008 ferryman is CHR-008, a recurring role, and is distinct from the unnamed one-off boatman in EP005.\n- The EP005 boatman and EP006 First Gate guardian are separate figures.\n- The EP005 and EP006 do not depict a crossing. EP008 is a later river encounter; the ferryman's preparation permits passage in this story scene, but the episode does not retroactively imply an earlier crossing.\n- The provisioning injustice from EP007 remains unresolved. Sharing bread is a first act of provision, not restitution for the farmer.\n- The gold seal is not accepted as payment.\n- No universal historical ferry toll is asserted.\n- The river's current flowing away from the stars is a story-world transition, not a historical map.\n\n## 2. Source provenance\n\nSee [Script Source Annotation EP008](script-source-annotations-001-020.md#ep008-the-first-ferryman).\n\n- **Material evidence:** The Met's Middle Kingdom model sailing boat transporting a mummy (32.1.124a; ca. 1900–1885 BCE) documents one funerary bark model. It is not proof of this boat's design or a universal ferry.\n- **Material comparison:** The Met's Model Solar Boat of Imhotep is a separate object and must not be conflated with this river craft or the Amduat's solar barque.\n- **Dramatic invention:** The ferryman's exact bargain, Pharaoh's sharing action and this route are fictional teaching devices.\n- **Open review:** Keep model boat evidence distinct from nocturnal solar barque imagery. Any named ferryman or adapted formula requires a separate primary source.\n\nNo ancient quotation is used.\n\n## 3. Game mechanic — PROVISION-01: Shared Provision\n\n**Type:** Cooperative resource stewardship / non-monetary choice  \n**Status:** Draft interaction rule · not playtested · modern game abstraction\n\n**Player experience**\n1. Observe Pharaoh offer the gold seal; the ferryman does not take it.\n2. Inspect the loaf, water jar and folded linen Henu places on the bank.\n3. Recognize that gold and royal status do not perform the work of sustaining a crossing.\n4. Divide the bread and place half beside the water; no food is consumed or removed from the world state.\n5. Observe the ferryman take the pole and prepare the boat.\n6. The current begins to flow away from the stars; the crossing is permitted in this story scene.\n\n**Rules**\n- The ferryman's exchange is dramatic invention, not a universal ancient toll or ritual.\n- Gold is not accepted as payment; it remains with Pharaoh.\n- Bread, water and linen are signs of provision and remembrance, not currency or a score.\n- The player does not purchase passage or gain a morality reward.\n- Sharing is a visible action, not a claim that one act repairs the unresolved provisioning injustice.\n- The boat is a river craft; do not copy the solar barque or treat a museum model as a universal template.\n- The current reversal is fictional story-world geography.\n\n**State flags:** `provision_resource_introduced=true`, `bread_shared=true`, `water_provided=true`, `linen_provided=true`, `gold_seal_not_accepted=true`, `ferryman_present=true`, `crossing_permitted=true`, `farmer_memory_unresolved=true`, `current_flows_away_from_stars=true`.\n\n**Narrative payoff:** Pharaoh chooses sharing over purchase; provision becomes an active relationship rather than a royal possession.\n\n## 4. Visual direction\n\n**Visual thesis:** The ferryman's refusal is quiet and practical. Provision is shown as ordinary material care, not a magical currency exchange.\n\n- **Riverbank:** ENV-005 · River Beneath River. Composite setting; do not label as a historical named waterway.\n- **Ferryman:** CHR-008, a recurring role with no personal name, deity identity or period-specific office locked.\n- **Pharaoh:** CHR-001, holds PRP-003 gold seal in open palm; it remains in his possession.\n- **Henu:** CHR-002, places PRP-004 loaf, ONE-SHOT-WATER-JAR-EP008-001 and ONE-SHOT-LINEN-STRIP-EP008-001 on the bank.\n- **Boat:** narrow river craft, visually distinct from the solar barque. Use the Met model only as one dated contextual reference, not a universal design.\n- **Camera grammar:** wide bank/boat/ferryman; insert gold seal; medium Henu placing provisions; close-up bread division; low-angle pole lowering; river current and star reflection insert.\n- **Palette:** dark water, muted wood, linen, bread ochre, restrained gold.\n- **Sound/music:** bread cloth, water against hull, pole scrape; first clear pulse of Pharaoh's motif softens; ka motif enters; water motif inverts into EP009. The score must evolve continuously without a detached loop reset.\n- **Guardrails:** no toll payment, no gold acceptance, no solar barque confusion, no invented ritual, no final period lock.\n\n**Storyboard linkage:** Six textual shot plans, EP008 panels 1–6 in `storyboard-packet-006-010.md`. These are not illustrated boards.\n\n## 5. Asset dependencies\n\n| Planned asset | Use in this episode | Current state |\n|---|---|---|\n| ENV-005 · River Beneath River | Riverbank setting | Planned; composite geography |\n| CHR-001 · The Pharaoh | Protagonist | Planned; period unassigned |\n| CHR-002 · Henu | Guide | Planned; appearance unassigned |\n| CHR-008 · Ferryman | First ferryman encounter | Planned; no deity identity or historical office assigned |\n| PRP-003 · Gold seal | Offered and refused | Planned; remains with Pharaoh |\n| PRP-004 · Loaf | Bread divided and shared | Planned; period form unapproved |\n| ONE-SHOT-WATER-JAR-EP008-001 | Water placed on bank | Planned; not generated |\n| ONE-SHOT-LINEN-STRIP-EP008-001 | Folded linen placed on bank | Planned; not generated |\n\nNo generated image, model, animation, voice, sound master or rendered shot is claimed.\n\n## 6. Continuity audit\n\n**Incoming state from EP007**\n- Pole strike is identified as the EP008 ferryman's pole.\n- Provisioning injustice remains unresolved; no verdict or restitution has occurred.\n- The one-off EP005 boatman and EP008 ferryman remain distinct.\n- The EP005 crossing has already occurred off-screen; EP008 is a later encounter.\n- Pharaoh's personal name remains incomplete.\n- Daughter remains voice-only; Pharaoh cannot answer her.\n\n**Outgoing state**\n- Gold seal is refused and remains with Pharaoh.\n- Bread is divided; water and linen are offered as provision.\n- Sharing, not purchase, permits this story crossing.\n- Ferryman takes the pole.\n- Farmer/provisioning memory remains unresolved and must return during judgment.\n- River flows away from the stars; EP009 must establish the next state without retroactive map claims.\n\n**Carry-forward to EP009**\n- Keep the current reversal as fictional geography.\n- Provision resource persists as a narrative concept, not a consumable currency.\n- Gold seal remains in inventory/continuity; do not silently remove it.\n- Farmer memory remains unresolved.\n- The ferryman's identity remains separate from the EP005 boatman and EP006 guardian.\n\n**Local checks**\n- EP007 pole-strike source identified: PASS.\n- EP005 boatman / EP008 ferryman distinction: PASS.\n- Gold not accepted or consumed: PASS.\n- Bread sharing not treated as restitution: PASS.\n- Provision remains non-monetary: PASS.\n- EP008→EP009 current transition: UNMEASURED.\n- Specialist historical, canon and visual approval: UNMEASURED.\n\n## 7. Acceptance status\n\n| Gate | Result |\n|---|---|\n| Source annotation attached | PRESENT · UNREVIEWED |\n| Game mechanic specified | DRAFT · NOT PLAYTESTED |\n| Visual direction specified | DRAFT · NOT ART-APPROVED |\n| EP007→EP008 pole-strike hook | PASS |\n| EP008→EP009 current transition | UNMEASURED |\n| Script approval | NOT APPROVED |\n| Generated assets / rendered media | NONE |\n\n**Next dependency:** import this packet into Studio and reconcile the reversed current with EP009 before passing the next handoff.\n";
