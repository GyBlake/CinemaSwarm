# Through the Dust — EP017 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E017 · The Sand That Eats Sound  
**Status:** Structural packet and mechanic repair recorded; screenplay remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- EP016 and EP018 adjacent screenplay records.

## Work performed

- Added final image and links to source annotation, packet and DUAT-GM-017; reconciled word-count metadata.
- Strengthened source annotation: selected Pyramid Texts and Book of the Dead compositions include recitations/words intended to be spoken, but corpora, dates, purposes and manuscript selections differ. This does not establish a universal sound-based trial.
- Added current scholarly/museum references: Smarthistory, Yale Peabody Museum and Global Egyptian Museum.
- Explicitly labeled sound-swallowing sand, echo path, single returned note and Henu's sand-written warning as dramatic invention, not ancient quotation or ritual.
- Replaced the mismatched Ritual Observation mechanic with **Echo Navigation**, a modern audio-observation/pattern-recognition interaction. It follows the returned note, never invents a missing name or ritual step, and has no penalty for missed timing.
- Created EP017 production packet with Echo Navigation mechanic, visual guardrails, asset dependencies, continuity and music plan.
- Integrated EP017 packet into Studio DB migration with world/episode/source-annotation and five storyboard-panel checks.
- Re-performed EP016→EP017 silent-wind handoff and EP017→EP018 note-to-gate-tone handoff.
- Preserved the daughter's name as remembered but not written or revealed; her biography remains unassigned.
- Added continuous score/SFX plan: EP016 silence carries into dune; one returned note becomes EP018 gate tone.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP016→EP017 silent-wind handoff | PASS | Sound removed as wind rises; EP017 opens in near-silence |
| EP017→EP018 note-to-gate-tone handoff | PASS | Returned note travels into stone doorway |
| Daughter's name not revealed | PASS | Final image and script preserve it as unshown |
| Daughter biography not invented | PASS | Continuity and packet preserve unassigned status |
| Funerary recitation source boundary | PASS | Selected corpora and manuscript variation distinguished |
| Sound-swallowing sand as invention | PASS | Script, annotation and packet |
| Echo Navigation mechanic | UNMEASURED | Draft only; not playtested |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Five textual panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Project cosmology source matrix and originating annotation Markdown not found |

## Public sources checked 2026-12-28

- Smarthistory, [Ancient Egyptian mortuary texts](https://smarthistory.org/ancient-egyptian-mortuary-texts/) — discusses Pyramid Texts, Coffin Texts and Book of the Dead, including recitation formulas and variation.
- Yale Peabody Museum, [Egyptian Book of the Dead](https://echoesofegypt.peabody.yale.edu/hieroglyphs/egyptian-book-dead) — describes Book of the Dead recitations and the use of blank spaces for personal names in some manuscripts.
- Global Egyptian Museum, [Pyramid Texts](https://www.globalegyptianmuseum.org/glossary.aspx?id=306) — describes varied spells, some intended to be spoken aloud.

## Commits

- EP017 script/source/continuity/audio: `9a4ca642e56f1a9638db955d71d574d866589fc3`, `2219cbc0e99df3315336c402f165284682f6453f`, `c4821806b9e192aa325ae0fe3f6a2e28c10d65c3`, `ece36e159901798e96f7c49d94df2de6283918b5`, `819de1bfb761625b833885d4881d22d729231ebc`
- Production packet: `c86111e6786330d1176d55a2b5bbd0ce90a31f42`
- Studio DB integration: `56838706757c737901cdf30373d4acf9f69bad08`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
