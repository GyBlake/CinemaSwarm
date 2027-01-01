// EP001 production packet structured for native Studio import. It is a plan, not generated media.
export const DUAT_PRODUCTION_PACKET_001_V1 = {
  "id": "duat-production-packet-e001-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e001",
  "title": "The Last Breath",
  "runtimeTarget": "75–90 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e001",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "BA-01",
    "name": "Recognition and Return",
    "type": "companion-observation / knowledge-unlock",
    "status": "draft-not-playtested",
    "playerExperience": [
      "ba-visible-after-death",
      "follow-one-orbit-around-bier",
      "recognize-ba-as-an-aspect-of-the-same-person",
      "threshold-becomes-perceptible-but-remains-closed"
    ],
    "rules": [
      "ba-is-not-a-pet-or-weapon",
      "ba-may-move-away-and-return",
      "ba-cannot-carry-inventory-or-bypass-gates",
      "pharaoh-remains-decision-maker",
      "ignoring-ba-does-not-create-punitive-failure",
      "modern-game-abstraction-not-ancient-ritual-claim"
    ],
    "stateFlags": {
      "ba_visible": true,
      "ba_recognized": true,
      "threshold_sensed": true,
      "threshold_open": false
    },
    "narrativePayoff": "Recognition supplies knowledge, not access."
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "Move from rigid royal order into uncertain perception without generic ghost fantasy.",
    "keyBeats": [
      "axial-symmetry-royal-chamber",
      "still-camera-death-beat",
      "shallow-focus-pharaoh-perception",
      "restrained-ba-bird-silhouette-orbit",
      "distant-henu-introduction",
      "threshold-revealed-through-negative-space"
    ],
    "cameraGrammar": [
      "low-close-up-cup",
      "locked-symmetrical-wide-body",
      "intimate-pharaoh-close-up",
      "slow-ba-tilt",
      "distant-henu-two-shot",
      "overhead-pullback"
    ],
    "palette": [
      "limestone",
      "dark-wood",
      "linen",
      "muted-mineral-pigments",
      "restrained-gold"
    ],
    "guardrails": [
      "no-neon-portal",
      "no-fabricated-hieroglyphs",
      "no-generic-fantasy-armour",
      "no-final-henu-face-or-costume-lock"
    ],
    "referenceIds": [
      "REF-BA-001"
    ],
    "storyboardPanelIds": [
      "duat-s1-e001-p001",
      "duat-s1-e001-p002",
      "duat-s1-e001-p003",
      "duat-s1-e001-p004",
      "duat-s1-e001-p005",
      "duat-s1-e001-p006"
    ]
  },
  "assetDependencies": [
    {
      "id": "ENV-001",
      "name": "Royal Chamber",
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
      "id": "CHR-003",
      "name": "The ba",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-002",
      "name": "Henu's papyrus",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-CUP-001",
      "name": "Cold-open cup",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "Pharaoh has died; body remains in royal chamber",
      "physician and attendants remain in living-world scene",
      "personal name and historical identity unassigned",
      "Henu not yet introduced"
    ],
    "outgoing": [
      "Pharaoh perceives beyond body but remains connected to it",
      "ba visible and makes one orbit; recognized as aspect of Pharaoh",
      "Henu enters as fictional deceased lector-priest with rolled papyrus",
      "first threshold visible but not opened or crossed",
      "Pharaoh still asks to return to throne"
    ],
    "carryForwardLocks": [
      "body remains in royal chamber unless transition accounts for it",
      "carry Henu and papyrus forward",
      "EP002 opens inside Threshold Hall reached through the EP001 entrance; its black-stone door is a separate inner gate",
      "do not infer personal name, dynasty or reign",
      "ba is not a combat companion or independent solver"
    ],
    "localChecks": {
      "bodyBaDistinction": "PASS",
      "henuFictionalStatus": "PASS",
      "thresholdNotCrossed": "PASS",
      "identityAndPeriodUnassigned": "PASS"
    },
    "localStatus": "PASS",
    "crossEpisodeStatus": "PASS_EP001_TO_EP002"
  },
  "acceptance": {
    "sourceAnnotation": "PRESENT_UNREVIEWED",
    "gameMechanic": "DRAFT_NOT_PLAYTESTED",
    "visualDirection": "DRAFT_NOT_ART_APPROVED",
    "localContinuity": "PASS",
    "crossEpisodeContinuity": "PASS",
    "scriptApproval": "NOT_APPROVED",
    "generatedMedia": 0,
    "renderedMedia": 0
  }
};
export const DUAT_PRODUCTION_PACKET_001_SOURCE = "# Through the Dust — Episode Production Packet 001\n## The Last Breath\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E001 · 75–90 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved or generated media\n\nThis packet adds the playable, visual and continuity layers to the first-pass screenplay. It does not change the Pharaoh's identity, historical period, or the source distinctions in the world canon.\n\n## 1. Source provenance\n\nSee [Script Source Annotation EP001](script-source-annotations-001-020.md#ep001-the-last-breath).\n\n- **Material evidence:** British Museum EA61884 is a wooden human-headed ba-bird figure dated 747–30 BCE. It is a specific Late Period to Ptolemaic witness, not a universal template and not evidence for the Pharaoh's unassigned period.\n- **Scholarly interpretation:** The project source matrix treats the ba as one dimension of personhood and keeps it distinct from the ka, ren, shadow, heart and akh.\n- **Dramatic invention:** The luminous duplicate rising from this Pharaoh, its exact movement, the physician's dialogue and the threshold appearing are fictional staging.\n- **Open review:** Verify the simplified dialogue line about the ba against a named primary-text translation. Do not copy EA61884's exact design into the series unless the Creator selects that visual period.\n\nNo ancient quotation is used in this episode.\n\n## 2. Game mechanic — BA-01: Recognition and Return\n\n**Type:** Companion observation / knowledge unlock  \n**Status:** Draft interaction rule · not playtested · modern game abstraction\n\n**Player experience**\n1. The ba becomes visible after the Pharaoh's body stops.\n2. The player follows its short orbit around the bier, observing the body from a second vantage.\n3. The ba returns to the Pharaoh's perceptual field. The player recognizes it as an aspect of the same person, not a separate ghost or summon.\n4. Recognition reveals the first threshold as perceptible. The threshold is visible, but it is not opened or crossed in this episode.\n\n**Rules**\n- The ba has its own movement and is not directly commanded as a pet or weapon.\n- It may move away from the body and return; it cannot carry inventory, attack, solve the episode's challenge by itself, or bypass a gate.\n- The Pharaoh remains the decision-maker. The ba provides a different vantage, not a substitute protagonist.\n- Ignoring the ba does not create a punitive failure state; the scene continues when the player attends to the evidence.\n- This mechanic does not claim that ancient funerary practice was a videogame system.\n\n**State flags:** `ba_visible=true`, `ba_recognized=true`, `threshold_sensed=true`, `threshold_open=false`.\n\n**Narrative payoff:** The Pharaoh learns that royal authority cannot command passage. Recognition supplies knowledge, not access.\n\n## 3. Visual direction\n\n**Visual thesis:** Move from the rigid order of royal space into the uncertainty of perception without turning the scene into generic ghost fantasy.\n\n- **Royal chamber:** axial symmetry, polished stone and restrained wood/linen materials. Keep the cup low in the foreground; the body and attendants occupy a controlled, balanced wide frame.\n- **Death beat:** hold the camera still as room tone drains. Avoid spectacle, gore, exaggerated collapse or rapid cutting.\n- **Pharaoh's perception:** shift to shallow focus and a restrained camera drift. The living attendants do not react to his speech.\n- **Ba:** readable bird-form silhouette, slow single orbit, restrained light. REF-BA-001 is a dated reference example only; do not copy its exact form or imply that this fictional Pharaoh belongs to that period. The luminous duplicate and gold line remain dramatic invention.\n- **Henu:** distant doorway introduction. Preserve his fictional status and do not invent a locked face, costume, age or ethnicity from this packet.\n- **Threshold:** reveal through negative space and a subtle change in the chamber's geometry. No neon portal, invented hieroglyphs, or inscription pretending to be authentic.\n- **Camera grammar:** low close-up for the cup; locked symmetrical wide for the body; intimate close-up for the Pharaoh; slow tilt for the ba; distant two-shot for Henu; overhead pullback for the final reveal.\n- **Palette:** limestone, dark wood, linen, muted mineral pigments and gold used sparingly. No generic fantasy armour or RPG overlays.\n\n**Storyboard linkage:** Six textual shot plans in `storyboard-packet-001-005.md`, EP001 shots 1–6. These are shot briefs, not illustrated boards.\n\n## 4. Asset dependencies\n\n| Planned asset | Use in this episode | Current state |\n|---|---|---|\n| ENV-001 · Royal Chamber | Primary location | Planned; reference-linked; not generated or approved |\n| CHR-001 · The Pharaoh | Protagonist identity master | Planned; appearance and period unassigned |\n| CHR-002 · Henu | Guide identity master | Planned; appearance unassigned |\n| CHR-003 · The ba | Companion identity master | Planned; REF-BA-001 is contextual evidence only |\n| PRP-002 · Henu's papyrus | Henu's carried object | Planned; no approved design |\n| One-shot cup | Cold-open foreground prop | Not yet represented in the 43-item reusable plan; create a scoped one-shot asset record before art |\n\nNo generated image, model, animation, voice, sound master or rendered shot is claimed.\n\n## 5. Continuity audit\n\n**Incoming state**\n- Pharaoh has died; his physical body remains in the royal chamber.\n- The physician and attendants are present in the living-world scene.\n- Pharaoh's personal name and historical identity remain unassigned.\n- Henu has not yet been introduced on screen.\n\n**Outgoing state**\n- Pharaoh perceives beyond his body but remains connected to it.\n- The ba is visible and makes one orbit; it is recognized as an aspect of Pharaoh, not a separate character.\n- Henu enters as a fictional deceased lector-priest carrying a rolled papyrus.\n- The first threshold becomes visible but is not crossed or opened.\n- Pharaoh still asks to return to his throne; his expectation of royal privilege remains unresolved.\n\n**Carry-forward locks for EP002**\n- Keep the body in the royal chamber unless a transition explicitly accounts for it.\n- Carry Henu and his papyrus forward; do not silently drop the prop.\n- Reconcile EP002's threshold hall with the first doorway revealed here. It is the next passage in the same sequence unless the script explicitly establishes otherwise.\n- Pharaoh's name remains unrecovered; no personal name, dynasty or reign may be inferred.\n- Do not turn the ba into a combat companion or independent problem-solver.\n\n**Local checks**\n- Body / ba distinction retained: PASS.\n- Henu's fictional status retained: PASS.\n- Threshold visible but not traversed: PASS.\n- Unassigned identity and period preserved: PASS.\n- Cross-episode state propagation: UNMEASURED pending EP002 reconciliation.\n- Specialist historical, canon and visual approval: UNMEASURED.\n\n## 6. Acceptance status\n\n| Gate | Result |\n|---|---|\n| Source annotation attached | PRESENT · UNREVIEWED |\n| Game mechanic specified | DRAFT · NOT PLAYTESTED |\n| Visual direction specified | DRAFT · NOT ART-APPROVED |\n| Local continuity checks | PASS |\n| EP002 continuity reconciliation | UNMEASURED |\n| Script approval | NOT APPROVED |\n| Generated assets / rendered media | NONE |\n\n**Next dependency:** import this packet into the native Studio episode record, then reconcile the EP001 outgoing state with EP002 before advancing the next script packet.\n";
