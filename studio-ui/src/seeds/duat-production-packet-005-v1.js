// EP005 production packet. Draft only; no historical, art, gameplay or media approval is implied.
export const DUAT_PRODUCTION_PACKET_005_V1 = {
  "id": "duat-production-packet-e005-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e005",
  "episodeNumber": 5,
  "title": "The Two Companions",
  "runtimeTarget": "85–105 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e005",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "COMPANIONS-01",
    "name": "Distinct Aspects",
    "type": "concept differentiation / relationship mapping",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerExperience": [
      "Observe ba travel across water and return; note mobility and continuity with Pharaoh.",
      "Observe the warm ka visualization gather near Pharaoh; do not treat it as a humanoid companion or pet.",
      "Compare the two presences and keep their concepts distinct: ba movement/return and ka vitality/sustenance.",
      "Inspect the offering table and identify provision as a relationship maintained by the living, not currency or a combat pickup.",
      "Boatman raises the pole and asks what Pharaoh brings to the crossing; the question remains unanswered at the cut."
    ],
    "rules": [
      "Ba and ka are not interchangeable labels for one generic soul.",
      "Ba is not a pet, weapon, inventory carrier or independent puzzle solver.",
      "Ka is a non-humanoid visual metaphor, not a separate character with a locked face.",
      "Bread dissolving is dramatic visualization; player does not consume or permanently lose a resource.",
      "Offerings are a tracked narrative concept, not spendable currency or score.",
      "Boatman's question is a hook, not a confirmed payment requirement or historical ferry toll.",
      "No Ma'at points, combat experience or gate unlock."
    ],
    "stateFlags": {
      "ba_recognized": true,
      "ka_introduced": true,
      "ba_ka_distinction_understood": true,
      "offerings_resource_introduced": true,
      "boatman_present": true,
      "boat_crossing_status": "not_shown",
      "pharaoh_name_status": "incomplete",
      "speech_to_living_available": false,
      "speech_to_liminal_companions_available": true
    },
    "narrativePayoff": "Identity is layered and sustained through relationships; a crown is not complete provision for passage."
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "Distinguish two aspects through movement, light behavior and sound, not two humanoid character designs.",
    "keyBeats": [
      "wide black waterway and ba flight/return",
      "warm non-humanoid ka presence appears beside Pharaoh",
      "alternating ba/ka close-ups with distinct movement/light language",
      "offering-table still-life of bread, beer, fruit and water",
      "Pharaoh/Henu dialogue while boatman remains distant",
      "boatman raises pole; cut on the unanswered question"
    ],
    "cameraGrammar": [
      "wide waterway/ba flight",
      "medium ka appearance",
      "alternating ba/ka close-ups",
      "offering-table insert",
      "Pharaoh/Henu two-shot with boatman in depth",
      "low-angle pole raise and empty hands"
    ],
    "palette": [
      "black water",
      "muted reed",
      "dark wood",
      "restrained gold",
      "warm amber for ka metaphor only"
    ],
    "guardrails": [
      "no dual humanoid spirits",
      "no generic ghost haze",
      "no pseudo-hieroglyphs or invented ritual text",
      "REF-BA-001 is dated contextual evidence only",
      "no final character or period lock"
    ],
    "referenceIds": [
      "REF-BA-001"
    ],
    "storyboardPanelIds": [
      "duat-s1-e005-p001",
      "duat-s1-e005-p002",
      "duat-s1-e005-p003",
      "duat-s1-e005-p004",
      "duat-s1-e005-p005",
      "duat-s1-e005-p006"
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
      "id": "CHR-003",
      "name": "The ba",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "CHR-004",
      "name": "The ka",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "CHR-008",
      "name": "Ferryman",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-002",
      "name": "Henu's papyrus",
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
      "id": "PRP-007",
      "name": "Offering table",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-BOATMAN-EP005-001",
      "name": "Unnamed far-bank boatman",
      "status": "planned-not-generated-not-approved",
      "reusable": false
    }
  ],
  "continuity": {
    "incoming": [
      "EP004 sensory reception: can smell incense and hear living daughter",
      "cannot answer living daughter; can speak with Henu and liminal companions",
      "daughter voice-only; no apparition or face",
      "ba remains distinct; Henu retains papyrus",
      "body wrapped; amulet persists",
      "personal name incomplete"
    ],
    "outgoing": [
      "ba travels and returns without becoming pet",
      "ka introduced as distinct sustaining aspect via non-humanoid visual metaphor",
      "offerings become narrative resource, not currency",
      "boatman introduced; pole raised; question unanswered",
      "personal name incomplete; no crossing shown",
      "speech-to-living unavailable; speech-to-liminal companions available"
    ],
    "carryForwardLocks": [
      "EP006 guardian remains distinct from EP005 one-off boatman; EP008 first ferryman is a separate encounter",
      "if crossing occurs between episodes, show or explicitly account for it",
      "carry ba/ka distinction, offering resource and incomplete name",
      "gold/food/offerings are not universal payment for passage"
    ],
    "localChecks": {
      "baKaDistinction": "PASS",
      "kaVisualMetaphor": "PASS",
      "offeringsNotCurrency": "PASS",
      "daughterVoiceOnly": "PASS",
      "boatmanIdentity": "UNMEASURED",
      "ep004ToEp005": "PASS",
      "ep005ToEp006": "UNMEASURED",
      "specialistReview": "UNMEASURED"
    }
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved",
    "ep004ToEp005": "PASS",
    "ep005ToEp006": "UNMEASURED",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_005_SOURCE = "# Through the Dust — Episode Production Packet 005\n## The Two Companions\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E005 · 85–105 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved or generated media\n\n## 1. Continuity bridge from EP004\n\nEP004 restores sensory reception in the liminal scene. Pharaoh can hear the living daughter but cannot answer her; he can still speak with Henu and other liminal companions. The speech limitation is relational, not a total loss of speech.\n\n- Pharaoh can smell incense and hear the daughter's voice.\n- He cannot answer the living daughter; her voice remains off-screen.\n- Pharaoh can speak with Henu and other liminal beings.\n- The ba remains distinct from the daughter's voice and returns to Pharaoh's perceptual field.\n- The body remains wrapped; the amulet motif remains with it.\n- The personal name is incomplete; the boatman's question carries the missing-name thread forward.\n- The tomb-chapel incense hiss transitions into the black waterway's water texture.\n\nThis distinction repairs an ambiguity in EP004's broad `speech_available=false` flag. It does not add a new power or historical claim.\n\n## 2. Source provenance\n\nSee [Script Source Annotation EP005](script-source-annotations-001-020.md#ep005-the-two-companions).\n\n- **Material evidence:** British Museum EA61884 is a wooden human-headed ba-bird figure dated 747–30 BCE. It is one later-period example, not a universal template.\n- **Scholarly interpretation:** The University of Chicago study discusses feasts for the dead and ancestor veneration; the ka is treated in the project source matrix as a distinct aspect associated with vitality and sustenance.\n- **Primary-text anchor:** Book of the Dead Chapter 105 is a formula concerning the ka and food/provision. This is not a direct source for the episode's visible warm presence.\n- **Evidence boundary:** The ka's warm shoulder-shaped radiance is a modern visual metaphor. The black waterway, boatman exchange, and dissolving bread are dramatic invention.\n- **Open review:** Add a period-specific primary/material witness for the chosen ka representation and verify the dialogue against a named scholarly source.\n\nNo ancient quotation is used.\n\n## 3. Game mechanic — COMPANIONS-01: Distinct Aspects\n\n**Type:** Concept differentiation / relationship mapping  \n**Status:** Draft interaction rule · not playtested · modern game abstraction\n\n**Player experience**\n1. Observe the ba travel across the water and return; note its mobility and continuity with Pharaoh.\n2. Observe the warm ka visualization gather near Pharaoh; do not treat it as a humanoid companion or pet.\n3. Compare the two presences and keep their concepts distinct: ba movement/return and ka vitality/sustenance.\n4. Inspect the offering table and identify provision as a relationship maintained by the living, not a currency or combat pickup.\n5. The boatman raises the pole and asks what Pharaoh brings to the crossing. The question remains unanswered at the cut.\n\n**Rules**\n- The ba and ka are not interchangeable labels for one generic soul.\n- The ba is not a pet, weapon, inventory carrier or independent puzzle solver.\n- The ka is shown as a non-humanoid visual metaphor, not a separate character with a locked face.\n- Bread dissolving is a dramatic visualization; the player does not consume or permanently lose a resource.\n- Offerings become a tracked narrative concept, not a spendable currency or a score.\n- The boatman's question is a hook, not a confirmed payment requirement or a historical ferry toll.\n- No Ma'at points, combat experience or gate unlock is granted.\n\n**State flags:** `ba_recognized=true`, `ka_introduced=true`, `ba_ka_distinction_understood=true`, `offerings_resource_introduced=true`, `boatman_present=true`, `boat_crossing_status=not_shown`, `pharaoh_name_status=incomplete`, `speech_to_living_available=false`, `speech_to_liminal_companions_available=true`.\n\n**Narrative payoff:** Pharaoh learns that identity is layered and sustained through relationships; a crown is not a complete provision for passage.\n\n## 4. Visual direction\n\n**Visual thesis:** Distinguish two aspects through movement, light behavior and sound, not through two humanoid character designs.\n\n- **Black waterway:** ENV-005 · River Beneath River. Use the existing planned environment as a draft reference; the exact geography remains a composite.\n- **Pharaoh:** remain at the water's edge, not aboard the boat yet. His appearance and historical period remain unassigned.\n- **Ba:** CHR-003. A restrained bird-form movement crosses and returns. REF-BA-001 remains a dated Late Period/Ptolemaic example only; do not copy it as a universal form.\n- **Ka:** CHR-004. Use a warm, non-humanoid radiance near the shoulder line; no face, limbs, voice or pet-like behavior.\n- **Henu:** CHR-002, beside Pharaoh with PRP-002 papyrus retained.\n- **Offerings:** PRP-007 offering table and PRP-004 loaf; bread, beer, fruit and water are shown as a compact still-life. Do not imply a universal table layout.\n- **Boatman:** CHR-008 ferryman, introduced in the far/background plane with a pole. No name, deity identity or historical office is assigned.\n- **Gold seal:** PRP-003, shown as an object Pharaoh has brought, not as currency accepted by the boatman.\n- **Camera grammar:** wide waterway/ba flight; medium ka appearance; alternating ba/ka close-ups; offering-table insert; Pharaoh/Henu dialogue two-shot with boatman distant; low-angle pole raise and empty hands.\n- **Palette:** black water, muted reed, dark wood, restrained gold, warm amber only for the ka metaphor.\n- **Guardrails:** no dual humanoid spirits, no generic ghost haze, no pseudo-hieroglyphs, no invented ritual text, no final character/period lock.\n\n**Storyboard linkage:** Six textual shot plans, EP005 panels 1–6 in `storyboard-packet-001-005.md`. These are not illustrated boards.\n\n## 5. Asset dependencies\n\n| Planned asset | Use in this episode | Current state |\n|---|---|---|\n| ENV-005 · River Beneath River | Black waterway setting | Planned; composite visual; not generated or approved |\n| CHR-001 · The Pharaoh | Protagonist | Planned; appearance and period unassigned |\n| CHR-002 · Henu | Guide | Planned; appearance unassigned |\n| CHR-003 · The ba | Traveling and returning aspect | Planned; REF-BA-001 is dated contextual evidence only |\n| CHR-004 · The ka | Sustaining presence | Planned; visual form remains abstract and unapproved |\n| CHR-008 · Ferryman | Boatman at far bank | Planned; identity and historical office unassigned |\n| PRP-002 · Henu's papyrus | Carried continuity prop | Planned; retained |\n| PRP-003 · Gold seal | Pharaoh's attempted offering | Planned; not accepted as payment |\n| PRP-004 · Loaf | Offering table | Planned; material/period design unapproved |\n| PRP-007 · Offering table | Provision still-life | Planned; table form requires dated references |\n\nNo new one-shot asset is required in this packet. No generated image, model, animation, voice, sound master or rendered shot is claimed.\n\n## 6. Continuity audit\n\n**Incoming state from EP004**\n- Pharaoh smells incense and hears the living daughter.\n- He cannot answer the daughter; speech with Henu and liminal beings remains possible.\n- Daughter remains voice-only; no face or apparition is introduced.\n- Ba remains a distinct companion aspect.\n- Henu retains the papyrus; body remains wrapped and the amulet remains with it.\n- Pharaoh's personal name remains incomplete.\n\n**Outgoing state**\n- Ba movement/return is reiterated without becoming a pet mechanic.\n- Ka is introduced as a distinct sustaining aspect through a non-humanoid visual metaphor.\n- Offerings become a recurring narrative resource/concept, not currency.\n- Ferryman/boatman is introduced; the pole is raised and the question remains unanswered.\n- Pharaoh's personal name remains incomplete.\n- No crossing is shown or confirmed.\n- Speech to the living daughter remains unavailable; speech to liminal companions remains available.\n\n**Carry-forward to EP006**\n- The boatman's name question must be reconciled with the First Gate guardian's question; do not treat them as the same person or one repeated toll without explicit staging.\n- If the crossing occurs between episodes, show or explicitly account for the transition.\n- Carry ba/ka distinction, offering resource and incomplete name forward.\n- Do not imply that gold, food or offerings purchase passage as a universal historical rule.\n\n**Local checks**\n- Ba/ka distinction retained: PASS.\n- Ka visual remains metaphorical/non-humanoid: PASS.\n- Offerings not converted to currency: PASS.\n- Daughter voice-only; speech limitation scoped to living: PASS.\n- Boatman introduced without unverified historical identity: PASS.\n- EP004→EP005 state bridge: PASS after speech-scope clarification.\n- EP005→EP006 crossing and guardian relationship: UNMEASURED.\n- Specialist historical, canon and visual approval: UNMEASURED.\n\n## 7. Acceptance status\n\n| Gate | Result |\n|---|---|\n| Source annotation attached | PRESENT · UNREVIEWED |\n| Game mechanic specified | DRAFT · NOT PLAYTESTED |\n| Visual direction specified | DRAFT · NOT ART-APPROVED |\n| EP004→EP005 handoff | PASS |\n| EP005→EP006 handoff | UNMEASURED |\n| Script approval | NOT APPROVED |\n| Generated assets / rendered media | NONE |\n\n**Next dependency:** import this packet into Studio and resolve the boatman-to-guardian transition before marking EP005→EP006 continuity PASS.\n";
