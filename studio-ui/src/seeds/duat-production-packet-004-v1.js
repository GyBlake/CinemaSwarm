// EP004 production packet. Draft only; no historical, visual or media approval is implied.
export const DUAT_PRODUCTION_PACKET_004_V1 = {
  "id": "duat-production-packet-e004-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e004",
  "episodeNumber": 4,
  "title": "The Mouth Opens",
  "runtimeTarget": "75–95 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e004",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "SENSE-01",
    "name": "Faculties Return",
    "type": "sensory-state progression / listening tutorial",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerExperience": [
      "Observe the ritualist's actions at lips and eyes, incense and painted coffin eyes.",
      "Track the episode's three faculty channels: mouth, eyes and ears.",
      "Pharaoh first registers smell, then hears the living.",
      "The daughter becomes audible but remains unreachable.",
      "Listen to the living daughter and note the missing sign; Pharaoh cannot answer her but can still speak with Henu and liminal companions."
    ],
    "rules": [
      "This is a narrative-state mechanic, not a medical procedure or literal supernatural skill tree.",
      "The exact implement remains unnamed until the research gate passes.",
      "The daughter's voice remains off-screen and spatially distinct from the ba.",
      "Hearing a name does not recover the full name; the missing sign remains unresolved.",
      "Speech limitation is relational: Pharaoh cannot answer the living daughter, but can speak with Henu and liminal companions.",
      "No combat, inventory reward or Ma'at score is granted."
    ],
    "stateFlags": {
      "sense_smell": true,
      "sense_hearing": true,
      "sense_sight": "unchanged",
      "speech_to_living_available": false,
      "speech_to_liminal_companions_available": true,
      "daughter_voice_heard": true,
      "name_fragment_complete": false
    },
    "narrativePayoff": "The dead can hear the living, but hearing is not the same as being able to answer.",
    "durationSeconds": 20,
    "playerAction": "Observe the material objects and actions shown in the scene; order only actions explicitly presented; mark uncertain steps as unverified rather than adding a missing ritual action.",
    "feedback": "The player understands the scene's stated relationship without claiming a universal procedure.",
    "recovery": "Replay the observation sequence; no missing ritual step is invented.",
    "accessibility": "No reflex-only or fail-forward lock; clear visual/audio cue, repeatable interaction, non-punitive recovery.",
    "acceptanceChecks": [
      "understandable without prior specialist knowledge",
      "no invented historical quotation, inscription or ritual step",
      "failure or missed timing is recoverable without penalty",
      "incoming/outgoing episode continuity is preserved",
      "learning outcome is demonstrated, not scored as morality"
    ],
    "sourceBoundary": "Modern game abstraction only. Not an ancient Egyptian ritual, historical practice, or attested game."
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "Ritual restoration is shown through careful action, sound and sensory response, without medical spectacle or invented historical precision.",
    "keyBeats": [
      "ritualist and wrapped body in tomb-chapel profile",
      "generic unnamed implement touches lips then eyes",
      "incense hiss and painted coffin eyes catch flame",
      "Pharaoh's smell and hearing responses",
      "Pharaoh and ba two-shot; daughter remains voice-only",
      "coffin-eye insert cuts to missing sign"
    ],
    "cameraGrammar": [
      "profile-medium-wide",
      "generic-implement-insert",
      "incense-and-coffin-eye-inserts",
      "nostril-and-eye-reaction-close-ups",
      "Pharaoh-ba-two-shot",
      "coffin-eye-cut-to-missing-sign"
    ],
    "guardrails": [
      "no named instrument until verified",
      "no invented ritual text or pseudo-hieroglyphs",
      "no direct ancient quotation",
      "no gore or medical framing",
      "daughter remains voice-only with no face or apparition",
      "ba motif remains distinct from daughter's voice"
    ],
    "storyboardPanelIds": [
      "duat-s1-e004-p001",
      "duat-s1-e004-p002",
      "duat-s1-e004-p003",
      "duat-s1-e004-p004",
      "duat-s1-e004-p005",
      "duat-s1-e004-p006"
    ],
    "sourceIds": [
      "UCL-DIGITAL-EGYPT-BD-CH23",
      "MET-RAEMKAI-WEST-WALL"
    ]
  },
  "assetDependencies": [
    {
      "id": "ENV-014",
      "name": "House of Eternity",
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
      "id": "CHR-007",
      "name": "Daughter",
      "status": "voice-only-no-visual-depiction"
    },
    {
      "id": "PRP-002",
      "name": "Henu's papyrus",
      "status": "planned-continuity-prop"
    },
    {
      "id": "ONE-SHOT-RITUALIST-EP004-001",
      "name": "Officiating ritualist",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-OPENING-MOUTH-IMPLEMENT-EP004-001",
      "name": "Unidentified ritual implement",
      "status": "planned-form-unassigned-pending-source-review"
    },
    {
      "id": "ONE-SHOT-INCENSE-BURNER-EP004-001",
      "name": "Incense burner",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-COFFIN-PANEL-EYES-EP004-001",
      "name": "Painted coffin-eye panel",
      "status": "planned-iconography-unapproved"
    }
  ],
  "continuity": {
    "incoming": [
      "The body is sealed; the amulet motif has been introduced.",
      "The ba has returned to Pharaoh.",
      "Henu remains the guide and retains the papyrus.",
      "The name/cartouche fragment remains incomplete.",
      "The scene is a tomb chapel and does not undo EP003's living-world cross-cut."
    ],
    "outgoing": [
      "Pharaoh can smell incense and hear the living.",
      "Speech remains unavailable; he cannot answer his daughter.",
      "The daughter is voice-only and repeats the name with one sign missing.",
      "The ba remains a distinct companion presence.",
      "The body stays wrapped; the amulet remains with it."
    ],
    "carryForwardLocks": [
      "The missing sign and incomplete name persist.",
      "The daughter's voice remains off-screen unless the script explicitly changes that.",
      "Hearing is available; speech is not yet restored.",
      "The incense hiss hands off to EP005's water texture.",
      "Do not turn the ritual into a medical procedure or reveal the daughter's appearance."
    ],
    "localChecks": {
      "sealedBodyRetained": "PASS",
      "amuletContinuity": "PASS",
      "daughterVoiceOnly": "PASS",
      "baAndDaughterVoiceDistinct": "PASS",
      "noInstrumentOrRitualTextInvented": "PASS"
    },
    "localStatus": "PASS",
    "incomingHandoffStatus": "PASS_EP003_TO_EP004",
    "crossEpisodeStatus": "UNMEASURED_PENDING_EP005"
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
  "sourcePath": "seeds/through-the-dust-duat/episode-production-packet-004.md"
};
export const DUAT_PRODUCTION_PACKET_004_SOURCE = "# Through the Dust — Episode Production Packet 004\n## The Mouth Opens\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E004 · 75–95 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved or generated media\n\n## 1. Continuity bridge from EP003\n\nEP003's sealed body and amulet motif carry into the tomb chapel. EP004 stages the Opening of the Mouth as a funerary rite, not a medical procedure.\n\n- The body remains sealed; the ritualist touches the lips and eyes without opening the wrappings.\n- The amulet introduced in EP003 remains with the body; its exact iconography stays unresolved.\n- Pharaoh and Henu observe from the liminal perspective; Henu retains the papyrus.\n- The ba remains an established companion presence.\n- The daughter is introduced by voice only. No apparition, face or biography is created.\n- The personal name remains incomplete; the end hook confirms one sign is still missing.\n\n## 2. Source provenance\n\nSee [Script Source Annotation EP004](script-source-annotations-001-020.md#ep004-the-mouth-opens).\n\n- **Primary-text witness:** UCL Digital Egypt's Book of the Dead Chapter 23 page records the formula and notes earlier Coffin Texts parallels and New Kingdom manuscript witnesses.\n- **Material witness:** The Met's tomb chapel of Raemkai, west wall, is a separate visual witness for tomb-chapel ritual imagery.\n- **Evidence boundary:** The exact instrument and sequence used in this fictional scene are not locked to a specific dated witness. Do not identify the implement as an adze or another named tool until a source is selected.\n- **Dramatic invention:** Pharaoh smelling incense, hearing the living, the first audible breath, and the daughter's voice crossing the chamber are sensory visualization.\n- **Dialogue boundary:** The ritualist's spoken line is original dramatic language, not a direct ancient quotation or translation.\n\n## 3. Game mechanic — SENSE-01: Faculties Return\n\n**Type:** Sensory-state progression / listening tutorial  \n**Status:** Draft interaction rule · not playtested · modern game abstraction\n\n**Player experience**\n1. The player observes the ritualist's actions at the lips and eyes, the incense, and the painted coffin eyes.\n2. The ritual recitation establishes the episode's three faculty channels: mouth, eyes and ears.\n3. Pharaoh first registers smell, then hears the living. The daughter becomes audible but remains unreachable.\n4. The player can listen to the daughter's voice and identify the missing sign as an unresolved identity clue, but cannot answer her.\n5. The scene ends with hearing available and speech still unavailable.\n\n**Rules**\n- This is a narrative-state mechanic, not a medical procedure or a literal supernatural skill tree.\n- The exact implement remains unnamed until the research gate passes.\n- The daughter's voice remains off-screen and spatially distinct from the ba.\n- Hearing a name does not recover the full name; the missing sign remains unresolved.\n- No combat, inventory reward or Ma'at score is granted.\n\n**State flags:** `sense_smell=true`, `sense_hearing=true`, `sense_sight=unchanged`, `speech_available=false`, `daughter_voice_heard=true`, `name_fragment_complete=false`.\n\n**Narrative payoff:** The dead can hear the living, but hearing is not the same as being able to answer.\n\n## 4. Visual direction\n\n**Visual thesis:** Ritual restoration is shown through careful action, sound and sensory response. Avoid medical spectacle or invented historical precision.\n\n- **Tomb chapel:** restrained medium-wide profile of ritualist and wrapped body. Use ENV-014 as a planned environment reference, not a locked period reconstruction.\n- **Instrument:** show only a generic ritual implement silhouette touching lips and eyes. No named tool, exact blade geometry or period-specific grip until the source gate is satisfied.\n- **Incense:** thin smoke and a measured hiss; no overwhelming fog or fantasy aura.\n- **Coffin eyes:** painted eyes catch the flame in a brief, controlled reflection. Do not add pseudo-hieroglyphs or invented inscriptions.\n- **Pharaoh:** reaction close-ups on nostrils and eyes; the first audible breath is a sound event, not a visible medical recovery.\n- **Ba:** keep its motif distinct from the daughter's voice. The ba is a companion aspect, not the source of the voice.\n- **Daughter:** voice only, off-screen. No silhouette, apparition, face, age, costume or inferred relationship details beyond the script's explicit “daughter.”\n- **Camera grammar:** profile medium-wide; generic implement and incense inserts; Pharaoh reaction; sensory close-ups; Pharaoh/ba two-shot with body distant; coffin-eye insert and cut to the missing sign.\n- **Guardrails:** no gore, no medical framing, no direct ancient quotation, no invented ritual text, no named instrument until verified.\n\n**Storyboard linkage:** Six textual shot plans, EP004 panels 1–6. These are not illustrated boards.\n\n## 5. Asset dependencies\n\n| Planned asset | Use in this episode | Current state |\n|---|---|---|\n| ENV-014 · House of Eternity | Tomb chapel setting | Planned; not generated or approved |\n| CHR-001 · The Pharaoh | Liminal observer | Planned; appearance and period unassigned |\n| CHR-002 · Henu | Guide | Planned; appearance unassigned |\n| CHR-003 · The ba | Companion presence | Planned; reference context only |\n| CHR-007 · Daughter | Voice-only introduction | Planned voice/character record; no visual depiction |\n| PRP-002 · Henu's papyrus | Carried continuity prop | Planned; retained |\n| ONE-SHOT-RITUALIST-EP004-001 | Officiating ritualist | Planned one-shot character; identity and office unassigned |\n| ONE-SHOT-OPENING-MOUTH-IMPLEMENT-EP004-001 | Unidentified ritual implement | Planned one-shot prop; form unassigned pending source review |\n| ONE-SHOT-INCENSE-BURNER-EP004-001 | Incense source | Planned one-shot prop |\n| ONE-SHOT-COFFIN-PANEL-EYES-EP004-001 | Painted coffin-eye panel | Planned one-shot prop; iconography unapproved |\n\nNo generated image, model, animation, voice, sound master or rendered shot is claimed.\n\n## 6. Continuity audit\n\n**Incoming state from EP003**\n- The body is sealed; the amulet motif has been introduced.\n- The ba has returned to Pharaoh.\n- Henu remains the guide and retains the papyrus.\n- The name/cartouche fragment remains incomplete.\n- The scene begins in a tomb chapel; it does not undo EP003's living-world cross-cut.\n\n**Outgoing state**\n- Pharaoh can smell incense and hear the living.\n- Speech remains unavailable; he cannot answer his daughter.\n- The daughter is voice-only and repeats the name with one sign missing.\n- The ba remains a distinct companion presence.\n- The body stays wrapped; the amulet remains with it.\n\n**Carry-forward to EP005**\n- The missing sign and incomplete name persist.\n- The daughter's voice remains off-screen unless the script explicitly changes that.\n- Hearing is available; speech is not yet restored.\n- The incense hiss hands off to EP005's water texture.\n- Do not turn the ritual into a medical procedure or reveal the daughter's appearance.\n\n**Local checks**\n- EP003 sealed-body state retained: PASS.\n- Amulet continuity retained without locking iconography: PASS.\n- Daughter voice-only: PASS.\n- Ba / daughter voice distinction: PASS.\n- No exact instrument or ritual text invented: PASS.\n- EP004→EP005 state propagation: UNMEASURED.\n- Specialist historical, canon and visual approval: UNMEASURED.\n\n## 7. Acceptance status\n\n| Gate | Result |\n|---|---|\n| Source annotation attached | PRESENT · UNREVIEWED |\n| Game mechanic specified | DRAFT · NOT PLAYTESTED |\n| Visual direction specified | DRAFT · NOT ART-APPROVED |\n| EP003→EP004 handoff | PASS |\n| Local continuity checks | PASS |\n| EP004→EP005 continuity | UNMEASURED |\n| Script approval | NOT APPROVED |\n| Generated assets / rendered media | NONE |\n\n**Next dependency:** import this packet into Studio, then reconcile EP004's outgoing sensory/name state with EP005's water transition.\n";
