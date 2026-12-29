// EP009 production packet. Draft only; no historical, art, gameplay or media approval is implied.
export const DUAT_PRODUCTION_PACKET_009_V1 = {
  "id": "duat-production-packet-e009-v1",
  "version": "0.1.0",
  "worldId": "world-through-the-dust-duat",
  "episodeId": "duat-s1-e009",
  "episodeNumber": 9,
  "title": "The River Beneath the River",
  "runtimeTarget": "80–95 seconds",
  "scriptStatus": "first-pass-draft-unapproved",
  "evidenceStatus": "source-annotation-present-unmeasured",
  "artStatus": "directional-draft-no-approved-or-generated-media",
  "sourceAnnotationId": "duat-source-note-e009",
  "sourceAnnotationStatus": "present-unreviewed",
  "gameMechanic": {
    "id": "DUAT-GM-009",
    "name": "Current Reading",
    "type": "navigation / environmental observation",
    "status": "draft-not-playtested",
    "isHistoricalClaim": false,
    "playerAction": "Observe the current, hazards and available landmarks. Wait for a repeating safe interval or stable route cue. Choose a passage that respects the observed conditions.",
    "playerExperience": [
      "Observe the current, hazards and available landmarks.",
      "Wait for a repeating safe interval or stable route cue.",
      "Choose a passage that respects the observed conditions."
    ],
    "feedback": "A route is revealed through observation rather than brute force.",
    "recovery": "The current resets gently and allows another observation cycle.",
    "durationSeconds": 20,
    "accessibility": "No reflex-only or fail-forward lock; clear visual/audio cue, repeatable observation, non-punitive recovery.",
    "rules": [
      "The double river is fictional synthesis, not a literal historical map.",
      "The Amduat's solar journey and the Pharaoh's personal route remain distinct.",
      "Do not merge Amduat and Book of Gates compositions.",
      "No invented historical quotation, inscription, deity identity or ritual step.",
      "The player does not become the sun god or replace the deceased owner of a papyrus witness.",
      "The current-reading mechanic is a modern game abstraction, not an ancient Egyptian practice."
    ],
    "acceptanceChecks": [
      "understandable without prior specialist knowledge",
      "no invented historical quotation, inscription or ritual step",
      "failure or missed timing is recoverable without penalty",
      "incoming/outgoing episode continuity is preserved",
      "learning outcome is demonstrated, not scored as morality"
    ],
    "sourceBoundary": "Modern game abstraction only; not an ancient Egyptian ritual, historical practice or attested game."
  },
  "visualDirection": {
    "status": "draft-not-art-approved",
    "thesis": "A personal boat travels through a deliberately composite night-water vision; the solar journey remains a separate textual tradition, not the Pharaoh's identity.",
    "keyBeats": [
      "boat leaves bank under star reflections",
      "second current appears beneath hull as stylized visual metaphor",
      "distant boat remains separate in depth",
      "Henu points toward moving stars while papyrus remains visible",
      "low shape and floating platform emerge ahead",
      "figure with rolled papyrus waits; identity is not resolved in EP009"
    ],
    "cameraGrammar": [
      "high wide boat beneath stars",
      "overhead current reveal",
      "medium Pharaoh reaction",
      "Henu/Pharaoh two-shot with scroll",
      "wide distant boat silhouettes",
      "push-in on floating platform and papyrus silhouette"
    ],
    "palette": [
      "deep water",
      "night blue-black",
      "muted reed",
      "restrained star-glass highlights",
      "papyrus warm neutral"
    ],
    "guardrails": [
      "do not depict the Pharaoh as the sun god",
      "do not copy a specific Amduat papyrus as a universal map",
      "do not merge separate papyrus hour sections into one historical scene",
      "double river remains fictional synthesis",
      "no invented hieroglyphs or pseudo-inscriptions",
      "floating figure's identity remains unresolved until next episode review"
    ],
    "referenceIds": [],
    "storyboardPanelIds": [
      "duat-s1-e009-p001",
      "duat-s1-e009-p002",
      "duat-s1-e009-p003",
      "duat-s1-e009-p004",
      "duat-s1-e009-p005",
      "duat-s1-e009-p006"
    ]
  },
  "assetDependencies": [
    {
      "id": "ENV-005",
      "name": "River Beneath River environment",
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
      "id": "ENV-009",
      "name": "Celestial waterway / double-current visual",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-DISTANT-BOAT-EP009-001",
      "name": "Distant boat silhouette",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "ONE-SHOT-FLOATING-PLATFORM-EP009-001",
      "name": "Floating platform",
      "status": "planned-not-generated-not-approved"
    },
    {
      "id": "PRP-005",
      "name": "Rolled papyrus silhouette",
      "status": "planned-not-generated-not-approved"
    }
  ],
  "continuity": {
    "incoming": [
      "EP008 ends with current flowing away from star reflections; EP009 opens with boat leaving bank",
      "EP008 crossing is prepared but not shown as completed; EP009 departure is the first explicit boat movement after shared provision",
      "gold seal remains with Pharaoh; no payment occurred",
      "bread/water/linen remain provision, not currency",
      "farmer/provisioning injustice remains unresolved",
      "Pharaoh's personal name remains incomplete",
      "Henu remains beside Pharaoh and retains his papyrus"
    ],
    "outgoing": [
      "Pharaoh learns to ask which source tradition informs a vision",
      "the double river remains fictional composite visualization",
      "the Amduat solar journey remains distinct from Pharaoh's personal route",
      "a figure waits on a floating platform with a rolled papyrus; identity not resolved in EP009",
      "water motif widens and hands to papyrus rustle in EP010"
    ],
    "carryForwardLocks": [
      "do not merge Amduat and Book of Gates",
      "do not assign a specific papyrus hour to the double river without a shot-level witness",
      "do not imply Pharaoh is the sun god",
      "Henu is already beside Pharaoh in EP009 while EP010 identifies the waiting figure as Henu; whether this is a manifestation, reflection or continuity error remains UNMEASURED and must be resolved before art/render approval",
      "personal name remains incomplete",
      "farmer/provisioning injustice remains unresolved"
    ],
    "localChecks": {
      "ep008ToEp009": "PASS — current-away-from-stars hook hands to boat leaving bank",
      "solarJourneyVsPersonalRoute": "PASS — script and packet explicitly separate them",
      "doubleRiverAsFiction": "PASS — script, source note and visual guardrail",
      "papyrusHourAttribution": "UNMEASURED — no individual shot assigned to a specific papyrus/hour",
      "ep009ToEp010": "UNMEASURED — Henu already present; waiting figure later identified as Henu",
      "specialistReview": "UNMEASURED"
    }
  },
  "musicScore": {
    "status": "cue-design-only-no-recording",
    "motifs": [
      "EP008 inverted water motif enters as boat leaves bank",
      "layered reed and low-string tones widen the water motif",
      "faint glass resonance accompanies star reflections beneath hull",
      "personal boat motif remains distinct from solar-journey motif",
      "unresolved harmonic and papyrus rustle hand into EP010"
    ],
    "continuousScoreRequirement": "Continuous evolving score, no detached loop reset; keep the Pharaoh's personal route distinct from the sun god's nocturnal journey. No recorded audio or mix exists."
  },
  "acceptance": {
    "sourceAnnotation": "present-unreviewed",
    "gameMechanic": "draft-not-playtested",
    "visualDirection": "draft-not-art-approved",
    "ep008ToEp009": "PASS",
    "ep009ToEp010": "UNMEASURED_HENU_IDENTITY",
    "scriptApproval": "not-approved",
    "generatedMedia": 0
  }
};

export const DUAT_PRODUCTION_PACKET_009_SOURCE = "# Through the Dust — Episode Production Packet 009\n## The River Beneath the River\n\n**World:** `world-through-the-dust-duat`  \n**Episode:** S01E009 · 80–95 seconds  \n**Packet version:** 0.1.0  \n**Script status:** First-pass draft · UNAPPROVED  \n**Evidence status:** Source annotation present · UNMEASURED pending specialist review  \n**Art status:** Directional draft · no approved or generated media\n\n## 1. Continuity bridge from EP008\n\nEP008 ends with the current moving away from the stars. EP009 opens with the boat leaving the bank. This is the first explicit boat departure after the shared-provision choice; EP008 itself does not show the crossing completed.\n\n- Gold seal remains with Pharaoh; no payment occurred.\n- Bread, water and linen remain provision, not currency.\n- The farmer/provisioning injustice remains unresolved.\n- Pharaoh's personal name remains incomplete.\n- Henu remains beside Pharaoh and retains his papyrus.\n\n## 2. Historical source boundary\n\nThe Amduat describes the sun god's nocturnal journey through the Duat in twelve hours. It is not a universal map of every deceased person's personal route.\n\n- The Met's Amduat Papyrus of Djedmutesankh (25.3.27; Dynasty 21; ca. 1000–945 BCE) illustrates the 11th and 12th hours.\n- The Met's Amduat Papyrus of Henettawy (25.3.28; Dynasty 21; ca. 990–970 BCE) includes the Tenth Hour.\n- These are distinct Third Intermediate Period manuscripts preserving selected sections. Do not combine them into one historically attested scene.\n- The Nile becoming a hidden river beneath itself and the Pharaoh's personal double-current route are fictional synthesis.\n- No specific papyrus/hour is assigned to an individual shot in this packet.\n\n## 3. Game mechanic — DUAT-GM-009: Current Reading\n\n**Type:** Navigation / environmental observation  \n**Status:** Draft interaction · not playtested · modern game abstraction\n\n1. Observe current, hazards and landmarks.\n2. Wait for a repeating safe interval or stable route cue.\n3. Choose a passage respecting the observed conditions.\n\nNo reflex-only lock, punishment or historical ritual claim. The player is not the sun god and does not replace the deceased owner of any papyrus witness.\n\n## 4. Visual direction\n\nA personal boat travels through a deliberately composite night-water vision. The solar journey remains a separate textual tradition.\n\n- Keep the distant boat separate in depth.\n- Use the double current as a stylized metaphor, not a literal map.\n- Do not reproduce a particular papyrus as a universal itinerary.\n- No invented hieroglyphs or pseudo-inscriptions.\n- The floating figure's identity remains unresolved within EP009.\n\n## 5. Continuity hold\n\nHenu is already beside Pharaoh in EP009. EP010's current draft identifies the figure waiting on the platform as Henu, older in appearance. Whether this is a manifestation, reflection or continuity error is UNMEASURED. Do not depict two simultaneous Henu bodies or invent an explanation before this is reconciled.\n\n## 6. Audio\n\nCarry EP008's inverted water motif into layered reed and low strings, add restrained glass resonance beneath star reflections, and hand the unresolved harmonic into EP010's papyrus rustle. Keep the personal boat motif distinct from the solar-journey motif. This is a cue plan only; no recording or mix exists.\n\n## 7. Acceptance\n\n- EP008→EP009 current handoff: PASS.\n- Solar journey vs personal route: PASS.\n- Double river labeled fictional synthesis: PASS.\n- Specific papyrus/hour attribution: UNMEASURED.\n- EP009→EP010 Henu identity: UNMEASURED.\n- Gameplay, specialist historical review, art approval and media generation: UNMEASURED / not complete.\n";
