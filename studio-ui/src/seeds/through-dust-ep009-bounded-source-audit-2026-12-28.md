# Through the Dust — EP009 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E009 · The River Beneath the River  
**Status:** Structural packet and source-boundary repair recorded; script remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- Adjacent EP008 and EP010 screenplay/continuity records.

## Work performed

- Clarified the on-screen learning line: the Amduat describes the sun god's nocturnal journey through the Duat; the double river and Pharaoh's personal route are fictional synthesis, not a universal map or a historical itinerary.
- Specified the actual Met witnesses: Djedmutesankh papyrus 25.3.27 (Dynasty 21, ca. 1000–945 BCE) preserves the 11th and 12th hours; Henettawy papyrus 25.3.28 (Dynasty 21, ca. 990–970 BCE) includes the Tenth Hour. They are distinct manuscripts and must not be composited as one historical scene.
- Added final image and script links to source annotation, production packet and DUAT-GM-009; reconciled word-count metadata.
- Created EP009 production packet with source boundary, current-reading mechanic, visual guardrails, asset dependencies, continuity, and music handoff.
- Integrated EP009 packet into `studio-ui/src/db.js`: migration checks the world, adjacent episodes, source annotation, asset plan and six storyboard panels; records the packet in the world source dossier and updates episode metadata without claiming generated media.
- Re-performed EP008→EP009: EP008's current-away-from-stars hook hands to EP009's boat leaving the bank.
- Preserved EP009→EP010 as UNMEASURED: Henu is already beside Pharaoh in EP009, while EP010's draft identifies the waiting platform figure as Henu, older in appearance. The current text does not explain whether this is a manifestation/reflection or a continuity error. No unapproved duplicate-body explanation was invented.
- Added continuous score/SFX plan: EP008 inverted water motif widens into reeds/low strings and restrained star-glass resonance; the unresolved harmonic hands into EP010's papyrus rustle. No recording or mix exists.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP008→EP009 current handoff | PASS | Current-away-from-stars hook; boat leaves bank |
| Amduat vs personal route | PASS | Script and packet explicitly distinguish solar journey from Pharaoh's route |
| Djedmutesankh vs Henettawy witnesses | PASS | Distinct hour sections and dates recorded in source annotation |
| Double river labeled fictional synthesis | PASS | Script, annotation and packet |
| Current Reading mechanic | UNMEASURED | DUAT-GM-009 exists; not playtested |
| Six storyboard panels | PASS (textual only) | Existing panel IDs linked in packet; no final art |
| Packet import integration | SOURCE PASS | Import and migration code committed; runtime/browser import not yet verified |
| EP009→EP010 Henu identity | UNMEASURED | Henu is already present; platform figure later identified as Henu |
| Specialist historical review | UNMEASURED | Required |
| Visual/media | UNMEASURED | No approved/generated assets |
| Audio | UNMEASURED | Cue plan only; no recorded audio or mix |
| Source provenance | BLOCKED | Originating Markdown annotation path not found; JS record remains inspectable |

## Public source checks performed 2026-12-28

- The Met, ["Amduat" Papyrus of Djedmutesankh](https://www.metmuseum.org/art/collection/search/550898) — Third Intermediate Period, Dynasty 21, ca. 1000–945 BCE; 11th and 12th hours.
- The Met, ["Amduat" Papyrus of Henettawy](https://www.metmuseum.org/art/collection/search/551100) — Third Intermediate Period, Dynasty 21, ca. 990–970 BCE; Tenth Hour.
- The Met object records are specific manuscripts, not a complete generic map. The episode's double river remains fictional synthesis.

## Commits

- EP009 script and learning-line clarification: `c2fc7f59ac79edf9af5d02c374e23266175acc6c`
- Source annotation: `a4beb37709f15cb5be6ca191a87c4192d91c4c63`
- Continuity ledger: `5a984a5c2022f86edb85a979eb3e96b9d073515f`
- Audio cue plan: `28d348fb9ccdd466392e7b2b8d165cbe5115bb0b`
- Production packet: `2f14769c9f2babf1d7507c9c450e5d76f7557921`
- Studio DB import: `9ab444355eb0b74d70daf86b35928c98b206aa63`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
