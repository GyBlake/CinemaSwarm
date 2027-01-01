// EP007 production packet. Draft only; no historical, art, gameplay or media approval is implied.
export const DUAT_PRODUCTION_PACKET_007_V1 = {
  "id": "duat-production-packet-e007-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e007",
  "episodeNumber": 7,
  "title": "The Dust Road",
  "runtimeTarget": "80–95 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e007",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "MEMORY-02",
    "name": "Witness Trail",
    "type": "evidence observation / memory classification",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerExperience": [
      "Step onto a footprint; one memory image appears.",
      "Observe the empty granary, closed village gate and waiting workers as separate evidence fragments.",
      "Distinguish what the image shows from what Pharaoh or Henu infers about its cause.",
      "Compare the tribute/counting memory with the child carrying a jar through a dry courtyard.",
      "Record the provisioning mismatch as possible injustice, not final verdict.",
      "Follow the road while images fade; footprint remains as continuity marker."
    ],
    "rules": [
      "Memories are not owned only by the person who recalls them; narrative concept, not universal ancient doctrine.",
      "Player cannot assign guilt, invent policy, name village or declare cause resolved.",
      "Farmer, workers and child remain unnamed unless later scripts establish identities.",
      "Footprint images are fictional visualizations, not archaeology or a historical Duat district.",
      "Classify evidence as observed, reported or unknown; no morality score.",
      "Road does not rewind time; past cannot be undone.",
      "No gate opens as reward for a correct answer."
    ],
    "stateFlags": {
      "provisioning_injustice_memory_surfaced": true,
      "empty_granary_seen": true,
      "closed_village_gate_seen": true,
      "workers_waiting_seen": true,
      "cause_of_shortage": "unresolved",
      "royal_order_reported": true,
      "actual_provision_delivery": "unknown",
      "gate_open": false,
      "pharaoh_name_status": "incomplete"
    },
    "narrativePayoff": "Pharaoh recognizes the gap between what reached his throne and what reached the people; recognition is not restitution or verdict.",
    "durationSeconds": 25,
    "playerAction": "Observe each footprint image and classify what is seen, reported or still unknown.",
    "feedback": "Evidence fragments remain distinct; a possible provisioning mismatch is recorded without assigning guilt.",
    "recovery": "Revisit the footprint images and revise classifications; no answer is locked and no resource is lost.",
    "accessibility": "No reflex-only lock; clear visual/audio cue, repeatable interaction, non-punitive recovery.",
    "acceptanceChecks": [
      "no premature guilt verdict",
      "cause of shortage remains unresolved",
      "no historical road or village is invented",
      "gate state remains closed/unresolved",
      "provisioning memory persists into judgment"
    ],
    "sourceBoundary": "Modern game abstraction only; ash road and memory footprints are dramatic invention, not ancient ritual or map."
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "The road remembers through footprints; memory images are tactile inserts, not literal ghosts or historical map.",
    "keyBeats": [
      "wide road forming from ash as sign sinks",
      "footprint insert reveals empty granary",
      "match cuts to closed village gate and waiting workers",
      "Pharaoh/Henu two-shot on what reached the throne",
      "rear tracking as Pharaoh follows road",
      "extreme wide dune ridge with offscreen pole strike"
    ],
    "cameraGrammar": [
      "wide road forming",
      "tracking footprint inserts",
      "memory-image match cuts",
      "held Pharaoh/Henu two-shot",
      "rear tracking",
      "extreme wide dune ridge"
    ],
    "palette": [
      "ash grey",
      "muted earth",
      "faded grain",
      "dark wood"
    ],
    "guardrails": [
      "no gate opening",
      "no invented historical geography or village name",
      "no pseudo-hieroglyphs",
      "no crowd spectacle",
      "no final period lock"
    ],
    "referenceIds": [],
    "storyboardPanelIds": [
      "duat-s1-e007-p001",
      "duat-s1-e007-p002",
      "duat-s1-e007-p003",
      "duat-s1-e007-p004",
      "duat-s1-e007-p005",
      "duat-s1-e007-p006"
    ]
  },
  "assetDependencies": [
    {
      "id": "ENV-004",
      "name": "Dust Road",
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
      "id": "CHR-006",
      "name": "The farmer (identity continuity unconfirmed)",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-001",
      "name": "Blank symbolic cartouche",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-GRANARY-EMPTY-EP007-001",
      "name": "Empty granary memory insert",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-CLOSED-VILLAGE-GATE-EP007-001",
      "name": "Closed village gate memory insert",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-WORKERS-QUEUE-EP007-001",
      "name": "Waiting workers memory insert",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "First Gate remains closed; missing sign glows under Pharaoh's hand",
      "boatman and gate guardian distinct",
      "personal name incomplete",
      "daughter voice-only; cannot answer living daughter",
      "Henu retains papyrus; ba/ka distinction and offerings persist",
      "closed gate remains closed; ash-road transition is not presented as gate opening or passage"
    ],
    "outgoing": [
      "first concrete possible provisioning injustice surfaces",
      "empty granary, closed village gate, waiting workers seen as separate memories",
      "Pharaoh ordered stores counted and was told people were fed; actual delivery unknown",
      "farmer/worker identities and cause of shortage unresolved",
      "no final guilt finding, restitution or forgiveness",
      "road continues; pole strike heard offscreen"
    ],
    "carryForwardLocks": [
      "provisioning mismatch returns during judgment",
      "distinguish order issued, report received, actual provision delivered",
      "offscreen pole strike is a sound hook; source is revealed as the EP008 ferryman's pole at the next opening",
      "gate remains closed; ash-road transition is a fictional cut/threshold shift, not a gate opening or guardian-granted passage",
      "personal name remains incomplete"
    ],
    "localChecks": {
      "closedGateNotSilentlyChanged": "PASS",
      "missingSignUnfilled": "PASS",
      "injusticeSurfacedNotJudged": "PASS",
      "evidenceVsInference": "PASS",
      "ep006ToEp007": "PASS — sign handoff; gate remains closed and no crossing is implied",
      "ep007ToEp008": "PASS — pole strike repeats and is revealed as EP008 ferryman's pole",
      "specialistReview": "UNMEASURED"
    }
  },
  "musicScore": {
    "status": "cue-design-only-no-recording",
    "motifs": [
      "EP006 water motif is interrupted by dry wind",
      "muted pulse begins beneath each footprint",
      "unresolved farmer/provisioning motif carried forward",
      "single wooden pole strike is an EP008 transition cue"
    ],
    "continuousScoreRequirement": "Score must evolve continuously; no detached loop reset between the water, wind and footprint motifs."
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved",
    "ep006ToEp007": "PASS — sign handoff; gate remains closed and no crossing is implied",
    "ep007ToEp008": "PASS — pole strike repeats and is revealed as EP008 ferryman's pole",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_007_SOURCE = "# Through the Dust — Episode Production Packet 007\n## The Dust Road\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E007 · 80–95 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved or generated media\n\n## 1. Continuity bridge from EP006\n\nEP006 ends with the First Gate still closed and a missing sign glowing beneath Pharaoh's hand. EP007 opens with that sign sinking into the ground while the bank becomes an ash road.\n\n- Do not depict the First Gate opening; its last confirmed state is closed.\n- The sign sinking and the road forming are the script's transition, not proof that the guardian granted passage.\n- The boatman and gate guardian remain distinct; neither is identified as the off-screen pole strike at the end of EP007.\n- Pharaoh's personal name remains incomplete and unassigned.\n- The daughter's voice remains off-screen; Pharaoh cannot answer her.\n- Henu remains beside Pharaoh and retains the papyrus.\n- The missing sign is not filled, translated or replaced by pseudo-hieroglyphs.\n\n**Transition status:** The visual handoff is present in the script, but the causal relationship between a closed gate and the road forming remains UNMEASURED. The production edit must preserve that ambiguity rather than silently invent a gate-opening event.\n\n## 2. Source provenance\n\nSee [Script Source Annotation EP007](script-source-annotations-001-020.md#ep007-the-dust-road).\n\n- **Evidence:** The ash road, memory-bearing footprints and this route are explicitly classified as DRAMATIC INVENTION.\n- **Interpretive context:** Desert and threshold imagery can support a passage sequence, but this particular road is not a universal Duat map.\n- **Sources:** Project cosmology/source matrix; Smarthistory overview of Egyptian mortuary texts.\n- **Open review:** Keep the scene labeled DRAMATIC INVENTION; do not add invented place names to historical maps.\n\nNo ancient quotation, named ancient road or fabricated inscription is used.\n\n## 3. Game mechanic — MEMORY-02: Witness Trail\n\n**Type:** Evidence observation / memory classification  \n**Status:** Draft interaction rule · not playtested · modern game abstraction\n\n**Player experience**\n1. Step onto a footprint; one memory image appears.\n2. Observe the empty granary, closed village gate and waiting workers as separate evidence fragments.\n3. Distinguish what the image shows from what Pharaoh or Henu infers about its cause.\n4. Compare the tribute/counting memory with the image of the child carrying a jar through a dry courtyard.\n5. Record the provisioning mismatch as a possible injustice, not a final verdict.\n6. Follow the road while the images fade; the footprint remains as a continuity marker.\n\n**Rules**\n- Memories are not owned only by the person who recalls them; this is a narrative concept, not a claim about a universal ancient doctrine.\n- The player cannot assign guilt, invent a policy, name the village or declare the cause resolved.\n- The farmer, workers and child remain unnamed unless the script later establishes identities.\n- The footprint images are fictional visualizations, not archaeological evidence or a historical Duat district.\n- The player classifies evidence as observed, reported or unknown; no morality score is awarded.\n- The road does not rewind time and the past cannot be undone.\n- No gate opens as a reward for choosing the “correct” answer.\n\n**State flags:** `provisioning_injustice_memory_surfaced=true`, `empty_granary_seen=true`, `closed_village_gate_seen=true`, `workers_waiting_seen=true`, `cause_of_shortage=unresolved`, `royal_order_reported=true`, `actual_provision_delivery=unknown`, `gate_open=false`, `pharaoh_name_status=incomplete`.\n\n**Narrative payoff:** Pharaoh begins to recognize the gap between what reached his throne and what reached the people. Recognition is not restitution or a verdict.\n\n## 4. Visual direction\n\n**Visual thesis:** The road remembers through footprints. Memory images are brief, tactile inserts, not literal ghost projections or a historical map.\n\n- **Road:** ENV-004 · Dust Road. Fine ash and low wind; no labeled geographical location.\n- **Memory inserts:** empty granary, closed village gate, workers waiting in heat, tribute accepted, child carrying a jar through a dry courtyard.\n- **Pharaoh:** rear tracking as he stops and turns; the royal motif is muted rather than destroyed.\n- **Henu:** remains near Pharaoh, calm and observational; no omniscient explanation of the shortage.\n- **Farmer:** CHR-006 may inform a recurring farmer identity only where the script establishes continuity; EP007's empty granary image does not yet prove the farmer's exact presence.\n- **One-shot vignettes:** granary, closed village gate and waiting workers are planned memory inserts. No unique worker faces or historical clothing are approved.\n- **Camera grammar:** wide road forming; tracking footprint inserts; match cuts among memory fragments; held two-shot for Pharaoh/Henu; rear tracking down road; extreme wide dune ridge with offscreen pole strike.\n- **Palette:** ash grey, muted earth, faded grain, dark wood; no gold reward glow.\n- **Sound/music:** dry wind interrupts the EP006 water motif; muted pulse begins beneath each footprint; the evolving score carries the unresolved farmer/provisioning motif forward. Offscreen pole strike becomes the EP008 transition cue.\n- **Guardrails:** no gate opening, no invented historical geography, no named village, no pseudo-hieroglyphs, no crowd spectacle, no final period lock.\n\n**Storyboard linkage:** Six textual shot plans, EP007 panels 1–6 in `storyboard-packet-006-010.md`. These are not illustrated boards.\n\n## 5. Asset dependencies\n\n| Planned asset | Use in this episode | Current state |\n|---|---|---|\n| ENV-004 · Dust Road | Main passage environment | Planned; explicitly fictional route |\n| CHR-001 · The Pharaoh | Protagonist | Planned; period unassigned |\n| CHR-002 · Henu | Guide | Planned; appearance unassigned |\n| CHR-006 · The farmer | Possible recurring memory reference | Planned; identity continuity not yet confirmed |\n| PRP-001 · Blank symbolic cartouche | Missing-name continuity | Planned; no sign supplied |\n| ONE-SHOT-GRANARY-EMPTY-EP007-001 | Empty granary memory insert | Planned; not generated |\n| ONE-SHOT-CLOSED-VILLAGE-GATE-EP007-001 | Closed gate memory insert | Planned; not generated |\n| ONE-SHOT-WORKERS-QUEUE-EP007-001 | Waiting workers memory insert | Planned; not generated |\n\nNo generated image, model, animation, voice, sound master or rendered shot is claimed.\n\n## 6. Continuity audit\n\n**Incoming state from EP006**\n- First Gate remains closed; sign glows under Pharaoh's hand.\n- Boatman and gate guardian are distinct.\n- Pharaoh's personal name remains incomplete.\n- Daughter remains voice-only; speech to the living daughter unavailable.\n- Henu retains papyrus; ba/ka distinction and offerings concept persist.\n- The transition from closed gate to ash road is not causally explained.\n\n**Outgoing state**\n- First concrete possible provisioning injustice surfaces.\n- Empty granary, closed village gate and waiting workers are seen as separate memories.\n- Pharaoh ordered stores counted and was told people were fed; actual delivery remains unknown.\n- Farmer/worker identities and cause of shortage remain unresolved.\n- No final guilt finding, restitution or forgiveness occurs.\n- Road continues; pole strike is heard offscreen.\n\n**Carry-forward to EP008**\n- The provisioning mismatch must return during judgment and must not be resolved by one apology.\n- Preserve the distinction between order issued, report received and provision actually delivered.\n- The offscreen pole strike is a sound hook only; do not identify its source before EP008.\n- Keep the gate transition unresolved until a later script or approved edit explains it.\n- The personal name remains incomplete.\n\n**Local checks**\n- Closed-gate state not silently changed: PASS.\n- Missing sign remains unfilled: PASS.\n- Provisioning injustice surfaced but not judged: PASS.\n- Evidence versus inference distinguished: PASS.\n- EP006→EP007 transition cause: UNMEASURED.\n- EP007→EP008 pole-strike source: UNMEASURED.\n- Specialist historical, canon and visual approval: UNMEASURED.\n\n## 7. Acceptance status\n\n| Gate | Result |\n|---|---|\n| Source annotation attached | PRESENT · UNREVIEWED |\n| Game mechanic specified | DRAFT · NOT PLAYTESTED |\n| Visual direction specified | DRAFT · NOT ART-APPROVED |\n| EP006→EP007 transition | UNMEASURED |\n| EP007→EP008 sound hook | UNMEASURED |\n| Script approval | NOT APPROVED |\n| Generated assets / rendered media | NONE |\n\n**Next dependency:** import this packet into Studio; then define the EP006 gate-to-road transition and EP007→EP008 pole-strike source without retroactively changing the gate's last confirmed state.\n";
