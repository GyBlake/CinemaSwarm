// EP003 production packet and society role template. Draft only; no historical reconstruction or media approval is implied.
export const DUAT_PRODUCTION_PACKET_003_V1 = {
  "id": "duat-production-packet-e003-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e003",
  "episodeNumber": 3,
  "title": "The House of the Body",
  "runtimeTarget": "80–100 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e003",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "BODY-01",
    "name": "Preservation Thread",
    "type": "observation / relationship-link tutorial",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerExperience": [
      "Observe the living-world body preparation from the liminal edge.",
      "Attend to body, name and offerings as connected nodes.",
      "Recognize the link through Henu's explanation rather than treating each act as a separate token.",
      "Watch the ba circle the body and return to Pharaoh.",
      "Register the sealed body and amulet glow without unlocking physical passage or combat power."
    ],
    "rules": [
      "The player witnesses the work; they do not control workers or perform an unverified ritual sequence.",
      "The body is not a generic empty shell, loot container or horror prop.",
      "The ba's return is a relationship cue, not a summon or attack.",
      "The amulet is protective in the story, but exact iconography is unresolved.",
      "The heartbeat-like pulse is dramatic sound design, not a claim of literal movement."
    ],
    "stateFlags": {
      "body_preservation_witnessed": true,
      "ritual_nodes_linked": [
        "body",
        "name",
        "offerings"
      ],
      "amulet_motif_introduced": true,
      "ba_returned": true,
      "body_sealed": true
    },
    "narrativePayoff": "Leaving the body does not make the body meaningless; preservation belongs to a larger system of identity, ritual and remembrance."
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "Skilled, measured care; solemn material work, not horror spectacle.",
    "keyBeats": [
      "high wide embalming workspace with ordered linen and work surfaces",
      "macro water, resin and folded linen inserts",
      "Pharaoh watching from liminal edge",
      "protective amulet placed against wrappings with unresolved symbol",
      "body foreground and Henu beyond, papyrus retained",
      "ba circles body and returns; linen closes; amulet glows"
    ],
    "cameraGrammar": [
      "high-wide",
      "macro-material-inserts",
      "medium-pharaoh-reaction",
      "amulet-close-up",
      "split-depth-body-and-Henu",
      "slow-pullback-ba-return"
    ],
    "palette": [
      "water",
      "linen",
      "dark wood",
      "muted mineral pigments",
      "restrained warm glow"
    ],
    "guardrails": [
      "no gore or sensationalized mummification",
      "no unverified tools or procedural detail",
      "no invented hieroglyphs or pseudo-inscription",
      "no period-locking from mixed New Kingdom references",
      "no generic fantasy armour or ghost haze"
    ],
    "referenceIds": [
      "REF-EMB-001",
      "REF-EMB-002",
      "REF-EMB-003",
      "REF-BA-001"
    ],
    "storyboardPanelIds": [
      "duat-s1-e003-p001",
      "duat-s1-e003-p002",
      "duat-s1-e003-p003",
      "duat-s1-e003-p004",
      "duat-s1-e003-p005",
      "duat-s1-e003-p006"
    ]
  },
  "assetDependencies": [
    {
      "id": "ENV-002",
      "name": "Embalming House",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "CHR-001",
      "name": "The Pharaoh",
      "status": "planned-appearance-unassigned"
    },
    {
      "id": "CHR-002",
      "name": "Henu",
      "status": "planned-appearance-unassigned"
    },
    {
      "id": "CHR-003",
      "name": "The ba",
      "status": "planned-reference-context-only"
    },
    {
      "id": "PRP-002",
      "name": "Henu's papyrus",
      "status": "planned-continuity-prop"
    },
    {
      "id": "PRP-006",
      "name": "Crown",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-AMULET-EP003-001",
      "name": "Protective amulet",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-RESIN-BOWL-EP003-001",
      "name": "Shallow resin bowl",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-EMBALMING-WORKCREW-003",
      "name": "Embalming work crew",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "societyTemplate": {
    "id": "SOC-EMBALMING-WORKCREW-001",
    "name": "Embalming House Work Crew",
    "status": "draft-evidence-bound",
    "scope": "Episode-specific background labor ensemble; not a complete historical institution model.",
    "roles": [
      {
        "id": "embalmer",
        "function": "Visible body-preparation work",
        "status": "role-draft-period-unassigned"
      },
      {
        "id": "officiating-priest",
        "function": "Measures resin and marks ritual oversight in the scene",
        "status": "role-draft-title-unassigned"
      }
    ],
    "workflow": [
      "wash-body",
      "lay-linen",
      "measure-resin",
      "place-amulet",
      "close-wrappings"
    ],
    "workflowStatus": "screenplay-scene-order-not-universal-ancient-procedure",
    "coordination": "measured-coordinated-purposeful-labor",
    "hierarchy": "unassigned-pending-period-specific-research",
    "evidenceBoundary": "Material examples from distinct New Kingdom contexts; do not combine into one period-locked workshop.",
    "rules": [
      "No invented caste or rank ladder.",
      "No unsupported office titles.",
      "No individually named workers.",
      "No universal procedure claim.",
      "Final costume, tools and role structure require specialist review."
    ]
  },
  "continuity": {
    "incoming": [
      "EP002 inner gate remains closed; Pharaoh has not passed through it.",
      "Embalming house is a liminal cross-cut to the living body, not a physical destination beyond the gate.",
      "Henu remains with Pharaoh and retains the papyrus.",
      "The ba was off-screen in EP002 but remains an established aspect of Pharaoh.",
      "The personal name fragment remains incomplete."
    ],
    "outgoing": [
      "The living body is sealed.",
      "The amulet motif is introduced and glows after sealing.",
      "The ba circles the body and returns to Pharaoh.",
      "Henu remains the guide; papyrus continuity is retained.",
      "The name/cartouche puzzle remains unresolved.",
      "The gate's closed state is not changed by this cross-cut."
    ],
    "carryForwardLocks": [
      "Keep the amulet motif available without fixing its iconography.",
      "EP004 is a separate ritual sequence; instrument identification and exact recitation remain open pending source review.",
      "The daughter remains voice-only; do not invent face or identity.",
      "Do not reveal Pharaoh's personal name without script and Creator approval."
    ],
    "localChecks": {
      "ep002GateStateRetained": "PASS",
      "liminalCrossCutNotPhysicalTravel": "PASS",
      "henuPapyrusContinuity": "PASS",
      "baReturnMatchesScript": "PASS",
      "amuletIconographyUnresolved": "PASS"
    },
    "localStatus": "PASS",
    "incomingHandoffStatus": "PASS_EP002_TO_EP003",
    "crossEpisodeStatus": "PASS_EP003_TO_EP004"
  },
  "acceptance": {
    "sourceAnnotation": "PRESENT_UNREVIEWED",
    "gameMechanic": "DRAFT_NOT_PLAYTESTED",
    "visualDirection": "DRAFT_NOT_ART_APPROVED",
    "societyTemplate": "DRAFT_EVIDENCE_BOUND",
    "incomingHandoff": "PASS",
    "localContinuity": "PASS",
    "crossEpisodeContinuity": "PASS",
    "scriptApproval": "NOT_APPROVED",
    "generatedMedia": 0,
    "renderedMedia": 0
  },
  "sourcePath": "seeds/through-the-dust-duat/episode-production-packet-003.md"
};
export const DUAT_PRODUCTION_PACKET_003_SOURCE = "# Through the Dust — Episode Production Packet 003\n## The House of the Body\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E003 · 80–100 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved or generated media\n\n## 1. Continuity bridge from EP002\n\nEP002's inner gate remains closed. EP003 is a **liminal cross-cut** to the living-world embalming house where Pharaoh's body is being prepared; it is not a physical return through the gate.\n\n- Pharaoh and Henu remain in the liminal narrative perspective while the living workers prepare the body.\n- Henu retains the rolled papyrus from the previous episodes.\n- The ba, off-screen during EP002, circles the body and returns to Pharaoh here.\n- Pharaoh's personal name remains incomplete; the cartouche puzzle is not solved by this cut.\n- The sealed body and amulet glow become the episode's outgoing state.\n\nThis is a continuity/editing decision, not a claim that the embalming house is a literal region of the Duat.\n\n## 2. Source provenance\n\nSee [Script Source Annotation EP003](script-source-annotations-001-020.md#ep003-the-house-of-the-body).\n\n- **Material evidence:** The source dossier records the Met's Canopic box of Hatnefer (36.3.53a,b; ca. 1491–1473 BCE), canopic jar fragments of Senimen (ca. 1473–1458 BCE), and a linen mummy bandage from Tutankhamun's embalming cache (09.184.797; ca. 1328–1318 BCE).\n- **Evidence boundary:** These are distinct New Kingdom contexts and objects. They do not establish one universal workshop layout or one standard procedure.\n- **Dramatic invention:** Pharaoh observing the workers from beyond the linen screens, the ba's exact orbit, the heartbeat-like pulse and the amulet's glow are narrative staging.\n- **Open review:** Do not combine the cited objects into one period-locked workshop until the Creator selects a historical frame. The amulet's exact form and symbol remain unassigned.\n\nNo ancient quotation is used.\n\n## 3. Game mechanic — BODY-01: Preservation Thread\n\n**Type:** Observation / relationship-link tutorial  \n**Status:** Draft interaction rule · not playtested · modern game abstraction\n\n**Player experience**\n1. The player observes the living-world work from the liminal edge: washing, ordered linen, measured resin and the protective amulet.\n2. The player attends to three connected nodes: **body**, **name**, and **offerings**.\n3. Henu's explanation links the three acts; none is treated as a disposable inventory item or a standalone resurrection token.\n4. The ba circles the body and returns to Pharaoh, making the continuing relationship perceptible.\n5. The sealed body and amulet glow register the state change. The episode does not unlock physical access or combat power.\n\n**Rules**\n- The player witnesses the work; they do not control the embalmers or perform an unverified ritual sequence.\n- The body is not a generic empty shell, loot container or horror prop.\n- The ba's return is a relationship cue, not a summon or attack.\n- The amulet is a protective object in the story; its exact iconography is not locked.\n- The heartbeat-like pulse is dramatic sound design, not a claim that the sealed body literally beats.\n\n**State flags:** `body_preservation_witnessed=true`, `ritual_nodes_linked=body+name+offerings`, `amulet_motif_introduced=true`, `ba_returned=true`, `body_sealed=true`.\n\n**Narrative payoff:** Leaving the body does not make the body meaningless. Preservation belongs to a larger system of identity, ritual and remembrance.\n\n## 4. Society template — SOC-EMBALMING-WORKCREW-001\n\n**Name:** Embalming House Work Crew  \n**Status:** Draft role template · evidence-bound · not a historical reconstruction\n\n| Role | Episode function | Current boundary |\n|---|---|---|\n| Embalmers | Perform the visible body-preparation work | Individual titles, hierarchy and exact procedure remain unassigned |\n| Officiating priest | Measures resin and marks ritual oversight in the scene | No specific priestly title or office is asserted |\n\n**Workflow represented in this episode:** wash body → lay linen → measure resin → place amulet → close wrappings.\n\nThis is the screenplay's scene order, not a universal ancient procedure. The group has coordinated labor and purposeful agency, but no invented caste system, rank ladder, named individual, or unsupported ritual formula. Period-specific roles and tools must be researched before final art or simulation.\n\n## 5. Visual direction\n\n**Visual thesis:** Show skilled, measured care. The scene is solemn material work, not horror spectacle.\n\n- **Environment:** high wide of the embalming workspace; ordered linen strips, water, shallow bowl and work surfaces. ENV-002 references remain separate until a period is selected.\n- **Labor:** workers move with practiced focus. Avoid assembly-line staging, cultist silhouettes or invented rank costumes.\n- **Materials:** water, linen, resin, wood and muted mineral pigments. Use only the broad materials already present in the script; do not add unverified tools.\n- **Amulet:** close-up as it touches the wrappings. The symbol is deliberately unresolved; do not copy an artifact or invent pseudo-inscription.\n- **Pharaoh / Henu:** hold them at the liminal edge, visually distinct from the living workers. Keep Henu's papyrus with him.\n- **Ba:** one restrained orbit around the body, then a clear return to Pharaoh. No ghost haze, combat pose or supernatural attack.\n- **Final beat:** linen closes; one heartbeat-like pulse sounds despite no visible movement; the amulet glows after sealing.\n- **Camera grammar:** high wide; macro material inserts; medium Pharaoh reaction; close-up amulet placement; split-depth body/Henu composition; slow pullback for ba return and glow.\n- **Guardrails:** no gore, sensationalized mummification, invented hieroglyphs, generic fantasy armour, or period-locking from mixed references.\n\n**Storyboard linkage:** Six textual shot plans, EP003 panels 1–6. These are not illustrated boards.\n\n## 6. Asset dependencies\n\n| Planned asset | Use in this episode | Current state |\n|---|---|---|\n| ENV-002 · Embalming House | Living-world work location | Planned; three reference anchors from distinct contexts; not generated or approved |\n| CHR-001 · The Pharaoh | Liminal observer | Planned; appearance and period unassigned |\n| CHR-002 · Henu | Guide / explanation | Planned; appearance unassigned |\n| CHR-003 · The ba | Circles body and returns | Planned; REF-BA-001 is contextual evidence only |\n| PRP-002 · Henu's papyrus | Carried continuity prop | Planned; carry-forward from EP001–002 |\n| PRP-006 · Crown | Source of the recognized symbol | Planned; not shown as a locked design |\n| ONE-SHOT-AMULET-EP003-001 | Protective amulet | Planned one-shot prop; iconography unresolved |\n| ONE-SHOT-RESIN-BOWL-EP003-001 | Shallow bowl for measured resin | Planned one-shot prop |\n| ONE-SHOT-EMBALMING-WORKCREW-003 | Embalmers and officiating priest as a background ensemble | Planned one-shot group; roles not historically locked |\n\nNo generated image, model, animation, voice, sound master or rendered shot is claimed.\n\n## 7. Continuity audit\n\n**Incoming state from EP002**\n- The inner gate remains closed; Pharaoh has not passed through it.\n- The embalming house is a liminal cross-cut to the living body, not a physical destination beyond the gate.\n- Henu remains with Pharaoh and retains the papyrus.\n- The ba is off-screen in EP002 but remains an established aspect of Pharaoh.\n- The personal name fragment remains incomplete.\n\n**Outgoing state**\n- The living body is sealed.\n- The amulet motif is introduced and glows after the chamber is sealed.\n- The ba circles the body and returns to Pharaoh.\n- Henu remains the guide; papyrus continuity is retained.\n- The name/cartouche puzzle remains unresolved.\n- The gate's closed state is not changed by this cross-cut.\n\n**Carry-forward to EP004**\n- Keep the amulet motif available as a continuity cue; do not infer its exact iconography.\n- EP004's Opening of the Mouth scene is a separate ritual sequence and needs its own source-specific review.\n- The daughter remains voice-only as specified by the next script; do not invent her face or identity.\n- Do not reveal Pharaoh's personal name unless the script and Creator approval explicitly do so.\n\n**Local checks**\n- EP002 closed-gate state retained: PASS.\n- Liminal cross-cut distinguished from physical travel: PASS.\n- Henu/papyrus continuity retained: PASS.\n- Ba return matches EP003 script: PASS.\n- Amulet iconography remains unresolved: PASS.\n- EP003→EP004 state propagation: UNMEASURED.\n- Specialist historical, canon and visual approval: UNMEASURED.\n\n## 8. Acceptance status\n\n| Gate | Result |\n|---|---|\n| Source annotation attached | PRESENT · UNREVIEWED |\n| Game mechanic specified | DRAFT · NOT PLAYTESTED |\n| Visual direction specified | DRAFT · NOT ART-APPROVED |\n| Society role template specified | DRAFT · EVIDENCE-BOUND |\n| EP002→EP003 handoff | PASS |\n| Local continuity checks | PASS |\n| EP003→EP004 continuity | UNMEASURED |\n| Script approval | NOT APPROVED |\n| Generated assets / rendered media | NONE |\n\n**Next dependency:** import the packet and society template into Studio, then reconcile EP003's outgoing state with EP004's Opening of the Mouth sequence.\n";
