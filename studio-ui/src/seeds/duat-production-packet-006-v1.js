// EP006 production packet. Draft only; no historical, art, gameplay or media approval is implied.
export const DUAT_PRODUCTION_PACKET_006_V1 = {
  "id": "duat-production-packet-e006-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e006",
  "episodeNumber": 6,
  "title": "A Name Is a Door",
  "runtimeTarget": "75–90 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e006",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "REN-02",
    "name": "Name as Recognition",
    "type": "memory / symbol observation / non-punitive threshold puzzle",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerExperience": [
      "Guardian asks who approaches; Pharaoh answers with a royal title.",
      "Compare title, blank cartouche and daughter's distant broken syllable.",
      "Recognize that title, possessions and victories do not complete the personal name.",
      "Trace only the broken cartouche outline; do not invent or fill a sign.",
      "One missing sign glows; gate remains closed and personal name remains unrecovered."
    ],
    "rules": [
      "Ren is not a universal password; this gate test is dramatic invention.",
      "Player cannot type, select, guess or autocomplete Pharaoh's personal name.",
      "Daughter remains voice-only; no apparition or inferred biography.",
      "Guardian is not identified as Anubis, deity, historical official or EP005 boatman.",
      "No striking, attack or brute-force gate action.",
      "Partial recognition reveals a clue but grants no passage, reward points or gate change.",
      "Glowing sign is fictional feedback, not an ancient hieroglyph."
    ],
    "stateFlags": {
      "ren_status": "fragment-recalled",
      "cartouche_condition": "blank-center",
      "missing_sign_visible": true,
      "guardian_present": true,
      "first_gate_open": false,
      "pharaoh_personal_name": "unassigned",
      "daughter_voice_only": true
    },
    "narrativePayoff": "Pharaoh distinguishes royal status from personal identity; recognition advances, but access is not granted.",
    "durationSeconds": 20,
    "playerAction": "Compare the title, blank cartouche and broken syllable; trace only the outline and leave the name incomplete.",
    "feedback": "The missing sign becomes visible while the gate remains closed.",
    "recovery": "Review the memory/symbol clues; guessing never locks an incorrect name.",
    "accessibility": "No reflex-only lock; clear visual/audio cue, repeatable interaction, non-punitive recovery.",
    "acceptanceChecks": [
      "no fabricated sign or name",
      "guardian remains unidentified",
      "gate remains closed",
      "incoming boat/offerings/ba-ka state retained",
      "learning outcome demonstrated without morality score"
    ],
    "sourceBoundary": "Modern game abstraction only; not an ancient ritual, historical password or attested gate test."
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "Quiet threshold encounter; gate stillness and Pharaoh's humility carry the scene; guardian remains silhouette.",
    "keyBeats": [
      "wide centered gate on the same bank; boat remains moored behind Pharaoh and Henu",
      "guardian silhouette at lintel",
      "blank cartouche insert",
      "daughter's distant voice and Pharaoh listening",
      "hand traces broken cartouche in dust",
      "abstract missing sign glows while gate remains closed"
    ],
    "cameraGrammar": [
      "wide centered gate/boat arrival",
      "medium guardian/Pharaoh two-shot",
      "blank cartouche insert",
      "tight listening close-up",
      "low close-up hand tracing dust",
      "macro missing-sign glow"
    ],
    "palette": [
      "black stone",
      "fine dust",
      "muted linen",
      "restrained warm sign glow"
    ],
    "guardrails": [
      "no fabricated signs or pseudo-hieroglyphs",
      "no named deity or historical official",
      "no daughter depiction",
      "no gate opening or combat",
      "no final period lock"
    ],
    "referenceIds": [],
    "storyboardPanelIds": [
      "duat-s1-e006-p001",
      "duat-s1-e006-p002",
      "duat-s1-e006-p003",
      "duat-s1-e006-p004",
      "duat-s1-e006-p005",
      "duat-s1-e006-p006"
    ]
  },
  "assetDependencies": [
    {
      "id": "ENV-007",
      "name": "Formal Gate Passage",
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
      "id": "CHR-007",
      "name": "Daughter (voice-only)",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-001",
      "name": "Blank symbolic cartouche",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-FIRST-GATE-GUARDIAN-EP006-001",
      "name": "First Gate guardian",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-002",
      "name": "Henu's papyrus",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "Boatman raised pole at EP005 end; EP006 opens on the same bank with the boat still moored",
      "No crossing occurs between EP005 and EP006; boatman's question remains unresolved and no toll is paid",
      "boatman and First Gate guardian distinct",
      "ba/ka and offerings persist",
      "personal name incomplete",
      "daughter voice-only; cannot answer living but can speak with Henu/liminal beings",
      "Henu retains papyrus"
    ],
    "outgoing": [
      "royal title rejected as complete identity",
      "cartouche remains blank; one abstract missing sign glows",
      "Pharaoh kneels and traces outline; no sign/name supplied",
      "guardian present; First Gate closed",
      "daughter voice-only; no answer",
      "no item consumed and no offering converted to toll"
    ],
    "carryForwardLocks": [
      "missing sign and incomplete name persist",
      "First Gate remains closed; later passage must be accounted for",
      "EP007 injustice memory remains unresolved and carries into judgment",
      "guardian remains distinct from EP005 boatman",
      "do not fill personal name"
    ],
    "localChecks": {
      "boatArrivalBridge": "PASS — same-bank continuity; no crossing",
      "boatmanGuardianSeparation": "PASS",
      "baKaOfferingsPersist": "PASS",
      "daughterVoiceOnly": "PASS",
      "gateClosed": "PASS",
      "boatmanQuestion": "OPEN — deliberately unresolved; no toll or answer implied",
      "ep006ToEp007": "PASS — missing sign carries into EP007 opening",
      "specialistReview": "UNMEASURED"
    }
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved",
    "ep005ToEp006VisualBridge": "PASS",
    "crossingTerms": "PASS — no crossing occurs in EP006",
    "ep006ToEp007": "PASS — missing sign carries into EP007 opening",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_006_SOURCE = "# Through the Dust — Episode Production Packet 006\n## A Name Is a Door\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E006 · 75–90 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved or generated media\n\n## 1. Continuity bridge from EP005\n\nEP005 ends with the boatman raising the pole and the boat drifting closer. EP006 remains on the same bank with the boat moored behind Pharaoh and Henu. No crossing occurs, the boatman question remains unresolved, and no toll or offering exchange is implied.\n\n- The boatman in EP005 and the guardian at the First Gate are distinct figures.\n- The boat's arrival is not proof that the boatman accepted a toll or that offerings purchase passage.\n- The offerings resource remains a narrative concept; no item is consumed or removed.\n- Ba and ka remain distinct; neither is a key or gate-opening token.\n- Pharaoh can speak with Henu and liminal beings but cannot answer the living daughter.\n- The daughter's voice remains off-screen; the missing name-sign remains incomplete.\n- Henu retains his papyrus.\n- The First Gate is a preliminary dramatic threshold, not automatically the formal Book of Gates sequence.\n\nThe boat arrival supplies the visual bridge, but the reason the crossing proceeds remains intentionally unmeasured until the production team reconciles the boatman's unanswered question with the opening shot.\n\n## 2. Source provenance\n\nSee [Script Source Annotation EP006](script-source-annotations-001-020.md#ep006-a-name-is-a-door).\n\n- **Scholarly interpretation:** Ren/name is treated in the source matrix as a dimension of personhood and remembrance.\n- **Source anchor:** Smarthistory's overview of Egyptian mortuary texts provides broad context; the project cosmology/source matrix is a research scaffold, not a primary witness.\n- **Evidence limit:** No specific primary-text witness has been assigned to this episode's literal gate test.\n- **Dramatic invention:** The guardian demanding the spoken ren as a password, the blank cartouche in dust, and the missing sign glowing beneath Pharaoh's hand are story/game devices.\n- **Open review:** Find a primary text supporting the exact naming action or keep it explicitly labeled as dramatic invention. Do not present it as a universal funerary ritual.\n\nNo ancient quotation or fabricated hieroglyphic text is used.\n\n## 3. Game mechanic — REN-02: Name as Recognition\n\n**Type:** Memory / symbol observation / non-punitive threshold puzzle  \n**Status:** Draft interaction rule · not playtested · modern game abstraction\n\n**Player experience**\n1. The guardian asks who approaches; the player hears Pharaoh answer with a royal title.\n2. The player compares title, blank cartouche and the daughter's distant broken syllable.\n3. The player recognizes that title, possessions and victories do not complete the personal name.\n4. The player traces only the broken cartouche outline in dust; no sign is invented or filled in.\n5. One missing sign glows beneath the hand. The gate remains closed and the personal name remains unrecovered.\n\n**Rules**\n- Ren is not reduced to a universal password. This gate test is dramatic invention.\n- The player cannot type, select, guess or autocomplete Pharaoh's personal name.\n- The daughter remains voice-only; no apparition or inferred biography is introduced.\n- The guardian is not identified as Anubis, a deity, a historical official or the EP005 boatman.\n- The player does not strike, attack or brute-force the gate.\n- Partial recognition reveals a clue but does not grant passage, reward points or change the gate state.\n- The glowing sign is fictional visual feedback, not a claim about an ancient hieroglyph.\n\n**State flags:** `ren_status=fragment-recalled`, `cartouche_condition=blank-center`, `missing_sign_visible=true`, `guardian_present=true`, `first_gate_open=false`, `pharaoh_personal_name=unassigned`, `daughter_voice_only=true`.\n\n**Narrative payoff:** Pharaoh begins to distinguish royal status from personal identity; recognition advances, but access is not granted.\n\n## 4. Visual direction\n\n**Visual thesis:** A quiet threshold encounter in which the gate's stillness and Pharaoh's humility carry the scene. The guardian is a silhouette, not a deity reveal.\n\n- **Gate environment:** ENV-007 · Formal Gate Passage. Use black stone and a narrow opening; no handle or seam. Its formal relationship to any historical gate sequence remains unassigned.\n- **Guardian:** one-shot silhouette with jackal-like profile as specified by the script. Do not identify it as Anubis or copy a specific deity image without a source.\n- **Cartouche:** PRP-001 blank symbolic cartouche; keep the center empty. Do not generate hieroglyphs, pseudo-signs or a royal name.\n- **Dust sign:** a single abstract glow under Pharaoh's hand. It is not a readable ancient sign.\n- **Daughter:** audio-only and distant. No face, silhouette, apparition or costume.\n- **Henu:** retains papyrus and stays near Pharaoh.\n- **Pharaoh:** title spoken with an initial flash of royal motif; motif drops when the gate remains still. The kneeling gesture is a narrative choice, not an asserted historical rite.\n- **Camera grammar:** wide centered gate/boat arrival; medium guardian/Pharaoh two-shot; insert blank cartouche; tight listening close-up as daughter's voice enters; low close-up of hand tracing dust; macro missing sign glow with gate still shut.\n- **Sound:** boat hull scrape hands off from EP005 water motif; guardian words carry stone resonance; daughter's voice remains spatially distant; one bright note sustains into EP007.\n- **Guardrails:** no fabricated signs, no named deity, no universal afterlife map, no combat, no gate opening, no final period lock.\n\n**Storyboard linkage:** Six textual shot plans, EP006 panels 1–6 in `storyboard-packet-006-010.md`. These are not illustrated boards.\n\n## 5. Asset dependencies\n\n| Planned asset | Use in this episode | Current state |\n|---|---|---|\n| ENV-007 · Formal Gate Passage | First Gate setting | Planned; narrative composite; not generated or approved |\n| CHR-001 · The Pharaoh | Protagonist | Planned; appearance and period unassigned |\n| CHR-002 · Henu | Guide | Planned; appearance unassigned |\n| CHR-007 · Daughter | Distant voice only | Planned voice/character record; no visual depiction |\n| PRP-001 · Blank symbolic cartouche | Dust/cartouche identity clue | Planned; no signs or personal name |\n| ONE-SHOT-FIRST-GATE-GUARDIAN-EP006-001 | Guardian at lintel | Planned one-shot silhouette; identity and deity association unassigned |\n| PRP-002 · Henu's papyrus | Carried continuity prop | Planned; retained |\n\nNo generated image, model, animation, voice, sound master or rendered shot is claimed.\n\n## 6. Continuity audit\n\n**Incoming state from EP005**\n- Boatman raised the pole and the boat drifted closer; EP006 opens with boat at bank.\n- The crossing is implied between episodes but not shown; its terms remain unmeasured.\n- Boatman and First Gate guardian are distinct.\n- Ba/ka distinction and offerings concept persist.\n- Pharaoh's personal name remains incomplete.\n- Daughter is voice-only; Pharaoh cannot answer the living but can speak with Henu/liminal beings.\n- Henu retains papyrus.\n\n**Outgoing state**\n- Pharaoh's royal title is rejected as a complete personal identity.\n- The blank cartouche remains blank; one abstract missing sign glows.\n- Pharaoh kneels and traces the outline; no final sign or personal name is supplied.\n- Guardian remains present; First Gate remains closed.\n- Daughter remains voice-only; no answer is given.\n- No item is consumed and no offering is converted to a toll.\n\n**Carry-forward to EP007**\n- The missing sign and incomplete name persist.\n- The First Gate remains closed in the outgoing state; any later transition must account for passage.\n- Pharaoh's first concrete injustice memory in EP007 must remain unresolved and carry into judgment.\n- Keep the guardian separate from the EP005 boatman.\n- Do not silently fill the personal name.\n\n**Local checks**\n- Boat arrival visually bridges EP005 to EP006: PASS.\n- Boatman/guardian identity separation: PASS.\n- Ba/ka and offering states persist: PASS.\n- Daughter voice-only and name incomplete: PASS.\n- Gate remains closed; no fabricated sign: PASS.\n- Why the boat crosses without an explicit answer to the boatman: UNMEASURED.\n- EP006→EP007 passage state: UNMEASURED.\n- Specialist historical, canon and visual approval: UNMEASURED.\n\n## 7. Acceptance status\n\n| Gate | Result |\n|---|---|\n| Source annotation attached | PRESENT · UNREVIEWED |\n| Game mechanic specified | DRAFT · NOT PLAYTESTED |\n| Visual direction specified | DRAFT · NOT ART-APPROVED |\n| EP005→EP006 visual bridge | PASS |\n| Crossing terms / boatman's question | UNMEASURED |\n| EP006→EP007 handoff | UNMEASURED |\n| Script approval | NOT APPROVED |\n| Generated assets / rendered media | NONE |\n\n**Next dependency:** import this packet into Studio; then reconcile the boatman's unanswered question and the First Gate transition before passing EP005→EP006 continuity.\n";
