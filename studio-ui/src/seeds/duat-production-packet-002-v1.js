// EP002 production packet. Draft only; not historical, art, gameplay or script approval.
export const DUAT_PRODUCTION_PACKET_002_V1 = {
  "id": "duat-production-packet-e002-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e002",
  "episodeNumber": 2,
  "title": "Who Is Still Here?",
  "runtimeTarget": "70–90 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e002",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "REN-01",
    "name": "Memory Witness",
    "type": "identity / memory puzzle",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerExperience": [
      "The gatekeeper asks for the name by which the living knew Pharaoh.",
      "A royal title is rejected as a title, not a personal name.",
      "The player attends to three unresolved memory fragments rather than guessing a name.",
      "A first syllable becomes perceptible; the full name remains unrecovered.",
      "The gatekeeper's stance changes slightly, but the inner gate remains closed."
    ],
    "rules": [
      "The gate test is dramatic invention, not a universal funerary ritual.",
      "Ren is not reduced to a password.",
      "The player cannot invent, select or autocomplete Pharaoh's personal name.",
      "Do not assign the naming act to a specific woman or caregiver without Creator approval.",
      "Partial recognition does not open the gate.",
      "No Ma'at points or combat experience are awarded."
    ],
    "stateFlags": {
      "ren_status": "fragment-recovered",
      "family_memory_seeded": true,
      "cartouche_condition": "damaged",
      "gate_recognition": "partial",
      "gate_open": false
    },
    "narrativePayoff": "A royal title cannot substitute for personal identity; remembering requires relationship, not label repetition."
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "A designed liminal threshold hall, still and materially grounded, with two readable thresholds.",
    "keyBeats": [
      "open royal-chamber entrance behind Pharaoh and Henu",
      "separate black-stone inner gate ahead",
      "gatekeeper in pale linen and shadow",
      "blank worn cartouche with no fabricated signs",
      "three tactile memory fragments without locked faces",
      "second sign appears while gate remains closed"
    ],
    "cameraGrammar": [
      "wide two-threshold establishing frame",
      "static medium gatekeeper",
      "over-shoulder to Henu",
      "close-up mouth and cartouche",
      "three short tactile memory inserts",
      "final insert on new sign and closed gate"
    ],
    "palette": [
      "black stone",
      "pale linen",
      "wet clay",
      "muted mineral pigments",
      "restrained warm memory light"
    ],
    "guardrails": [
      "no invented hieroglyphs or pseudo-signs",
      "no period-specific cartouche form until selected",
      "gatekeeper is not identified as a deity or historical person",
      "no invented face/biography for the woman or royal nurse",
      "no neon portal, fantasy armour or RPG overlays"
    ],
    "referenceIds": [],
    "storyboardPanelIds": [
      "duat-s1-e002-p001",
      "duat-s1-e002-p002",
      "duat-s1-e002-p003",
      "duat-s1-e002-p004",
      "duat-s1-e002-p005",
      "duat-s1-e002-p006"
    ]
  },
  "assetDependencies": [
    {
      "id": "ENV-003",
      "name": "First Threshold",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-001",
      "name": "Blank symbolic cartouche",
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
      "id": "PRP-002",
      "name": "Henu's papyrus",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-THRESHOLD-GATEKEEPER-002",
      "name": "Threshold gatekeeper",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "The chamber doorway is the entrance behind Pharaoh and Henu into the Threshold Hall.",
      "Henu still carries the rolled papyrus.",
      "The ba is off-screen but remains an established aspect of Pharaoh.",
      "Pharaoh's personal name is unrecovered; his royal title remains attached to his identity."
    ],
    "outgoing": [
      "The inner gate's cartouche is damaged; a family memory is seeded.",
      "Pharaoh hears the first syllable but cannot complete it.",
      "A second sign appears inside the cartouche.",
      "The gatekeeper steps aside by the width of a finger; the gate remains closed.",
      "Henu remains with Pharaoh and retains the papyrus.",
      "The full ren/name remains unrecovered."
    ],
    "carryForwardLocks": [
      "EP003's embalming-house scene is a liminal cross-cut to the living body's preparation, not a physical return through the gate.",
      "Keep the name fragment incomplete.",
      "Do not erase the family-memory seed or Henu's papyrus.",
      "The ba may remain off-screen, but its established identity and agency persist."
    ],
    "localChecks": {
      "ep001EntranceEp002InnerGate": "PASS",
      "henuPapyrusContinuity": "PASS",
      "baOffscreenNotRemoved": "PASS",
      "noPersonalNameInvented": "PASS",
      "gateRemainsClosed": "PASS"
    },
    "localStatus": "PASS",
    "incomingHandoffStatus": "PASS_EP001_TO_EP002",
    "crossEpisodeStatus": "UNMEASURED_PENDING_EP003"
  },
  "acceptance": {
    "sourceAnnotation": "PRESENT_UNREVIEWED",
    "gameMechanic": "DRAFT_NOT_PLAYTESTED",
    "visualDirection": "DRAFT_NOT_ART_APPROVED",
    "incomingHandoff": "PASS",
    "localContinuity": "PASS",
    "crossEpisodeContinuity": "UNMEASURED",
    "scriptApproval": "NOT_APPROVED",
    "generatedMedia": 0,
    "renderedMedia": 0
  },
  "sourcePath": "seeds/through-the-dust-duat/episode-production-packet-002.md"
};
export const DUAT_PRODUCTION_PACKET_002_SOURCE = "# Through the Dust — Episode Production Packet 002\n## Who Is Still Here?\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E002 · 70–90 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved or generated media\n\n## 1. Continuity bridge from EP001\n\nThe doorway revealed at the end of EP001 is the entrance into the Threshold Hall. EP002 opens on the far side of that entrance. The black stone door bearing the worn cartouche is a separate, inner gate within the hall. The establishing shot must show the chamber entrance behind Pharaoh and Henu and the black stone gate ahead.\n\n- Henu carries the rolled papyrus forward from EP001.\n- The ba is off-screen in this episode, not absent or discarded.\n- Pharaoh's personal name remains unrecovered.\n- The first doorway has been crossed during the inter-episode cut; the inner gate remains closed.\n\nThis is an editorial continuity bridge, not a new ancient Egyptian architectural claim.\n\n## 2. Source provenance\n\nSee [Script Source Annotation EP002](script-source-annotations-001-020.md#ep002-who-is-still-here).\n\n- **Scholarly interpretation:** Ren/name is treated in the project source matrix as a dimension of identity and remembrance.\n- **Evidence limit:** The current source dossier does not identify a primary text for this exact gate test.\n- **Dramatic invention:** The black stone gate, its damaged cartouche, the gatekeeper's demand, the title rejection, and the partial recognition response are invented story mechanics.\n- **Open review:** Add a specific primary-text or artifact witness for the episode's ren claim before presenting the gate test as historical practice. Until then, label the gate puzzle as DRAMATIC INVENTION.\n\nNo ancient quotation or fabricated hieroglyphic text is used.\n\n## 3. Game mechanic — REN-01: Memory Witness\n\n**Type:** Identity / memory puzzle  \n**Status:** Draft interaction rule · not playtested · modern game abstraction\n\n**Player experience**\n1. The gatekeeper asks for the name by which the living knew Pharaoh.\n2. The player may repeat the royal title, but the gate does not accept a title as a personal name.\n3. The player shifts attention to the three memory fragments shown in the script: a child's hand tracing signs in wet clay, a woman speaking softly, and a royal nurse laughing.\n4. The player recognizes that the answer must be recovered through memory and relationship, not guessed or brute-forced.\n5. A first syllable becomes perceptible, but the full name remains unrecovered. The gatekeeper's stance changes slightly; the gate stays closed.\n\n**Rules**\n- Ren is not reduced to a password. The gate test is fictional and is not claimed as a universal funerary ritual.\n- The player cannot invent, select or autocomplete Pharaoh's personal name.\n- The memory fragments remain unresolved; do not assign the naming act to a specific woman or caregiver without Creator approval.\n- The gatekeeper's partial response is recognition, not passage.\n- The puzzle advances memory and identity knowledge; it does not award Ma'at points or combat experience.\n\n**State flags:** `ren_status=fragment-recovered`, `family_memory_seeded=true`, `cartouche_condition=damaged`, `gate_recognition=partial`, `gate_open=false`.\n\n**Narrative payoff:** A royal title cannot substitute for personal identity. Remembering requires more than repeating a label.\n\n## 4. Visual direction\n\n**Visual thesis:** The threshold hall is a designed liminal space, not a claim about one universal Egyptian underworld map. Keep the gate legible, still and materially grounded.\n\n- **Spatial continuity:** show the open entrance to the royal chamber behind the pair; frame the separate black stone gate ahead. The audience must read two distinct thresholds.\n- **Gate and cartouche:** black stone, shallow blank cartouche form, worn surface. Do not invent hieroglyphs, pseudo-signs, or a period-specific cartouche shape.\n- **Gatekeeper:** pale linen and shadow, still posture, controlled silhouette. Do not identify the figure as a deity, historical official, or recurring named character.\n- **Henu:** remains beside Pharaoh and carries the rolled papyrus. Keep the prop visible or audibly present; do not silently drop it.\n- **Memory fragments:** tactile inserts only: wet clay under a child's hand; a woman's speaking mouth or hand; the royal nurse's gesture and laughter. Avoid locking faces, ages, names or biography.\n- **Pharaoh:** frontal, restrained; the royal motif appears briefly but does not overpower the memory sequence.\n- **Camera grammar:** wide two-threshold establishing frame; static medium on gatekeeper; over-shoulder to Henu; close-up on mouth/cartouche; three short tactile memory inserts; final insert on the new sign and still-closed gate.\n- **Palette:** black stone, pale linen, wet clay, muted mineral pigments and restrained warm memory light. No neon portal, fantasy armour or RPG overlays.\n\n**Storyboard linkage:** Six textual shot plans, EP002 panels 1–6. These are not illustrated boards.\n\n## 5. Asset dependencies\n\n| Planned asset | Use in this episode | Current state |\n|---|---|---|\n| ENV-003 · First Threshold | Threshold Hall / inner gate space | Planned; dramatic invention; not generated or approved |\n| PRP-001 · Blank symbolic cartouche | Worn identity surface | Planned; blank/abstract only; not generated |\n| CHR-001 · The Pharaoh | Protagonist | Planned; appearance and period unassigned |\n| CHR-002 · Henu | Guide | Planned; appearance unassigned |\n| PRP-002 · Henu's papyrus | Carried prop | Planned; continuity carry-forward from EP001 |\n| ONE-SHOT-THRESHOLD-GATEKEEPER-002 | Threshold gatekeeper | Planned one-shot character asset; not reusable, generated or approved |\n\nThe ba remains a continuity entity but is not an on-screen asset dependency in this episode. No generated image, model, animation, voice, sound master or rendered shot is claimed.\n\n## 6. Continuity audit\n\n**Incoming state from EP001**\n- The chamber doorway is now the entrance behind Pharaoh and Henu into the Threshold Hall.\n- Henu still carries the rolled papyrus.\n- The ba is off-screen but remains an established aspect of Pharaoh.\n- Pharaoh's personal name is still unrecovered; his royal title remains attached to his identity.\n\n**Outgoing state**\n- The inner gate's cartouche is damaged; a family memory is seeded.\n- Pharaoh hears the first syllable but cannot complete it.\n- A second sign appears inside the cartouche.\n- The gatekeeper steps aside by the width of a finger; the gate remains closed.\n- Henu remains with Pharaoh and retains the papyrus.\n- The full ren/name remains unrecovered.\n\n**Carry-forward to EP003**\n- EP003's embalming-house scene is a liminal cross-cut to the living body's preparation, not a physical return through the gate.\n- Keep the name fragment incomplete.\n- Do not silently erase the family-memory seed or Henu's papyrus.\n- The ba may remain off-screen, but its established identity and agency persist.\n\n**Local checks**\n- EP001 entrance / EP002 inner gate distinction: PASS.\n- Henu and papyrus continuity: PASS.\n- Ba off-screen rather than removed: PASS.\n- No personal name invented: PASS.\n- Gate remains closed: PASS.\n- EP002→EP003 state propagation: UNMEASURED.\n- Specialist historical, canon and visual approval: UNMEASURED.\n\n## 7. Acceptance status\n\n| Gate | Result |\n|---|---|\n| Source annotation attached | PRESENT · UNREVIEWED |\n| Game mechanic specified | DRAFT · NOT PLAYTESTED |\n| Visual direction specified | DRAFT · NOT ART-APPROVED |\n| EP001→EP002 handoff | PASS |\n| Local continuity checks | PASS |\n| EP002→EP003 continuity | UNMEASURED |\n| Script approval | NOT APPROVED |\n| Generated assets / rendered media | NONE |\n\n**Next dependency:** import this packet into Studio, then reconcile the EP002 outgoing state with EP003's liminal cross-cut.\n";
