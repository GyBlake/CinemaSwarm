# Through the Dust — EP022 bounded production audit

**Date:** 2026-12-29  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E022 · The Ferryman's Price  
**Audit basis:** Current branch source inspection, screenplay/packet/audio/database edits and post-write fetch verification. This is not historical specialist approval, gameplay playtesting, approved art, recorded audio or a rendered-master check.

## Existing artifacts inspected

- First-pass screenplay `duat-s1-e022`, runtime target 85–100 seconds.
- Source annotation `duat-source-note-e022`, with Book of the Dead 125C evidence separated from the fictional ferryman toll and farmer restitution exchange.
- Existing `DUAT-GM-022` mechanic, Truthful Testimony, draft and unplaytested.
- Five textual storyboard panels `duat-s1-e022-p001` through `p005`.
- Continuity record `duat-state-e022`.
- Score and SFX cue records existed but score notes were blank and SFX notes only contained `Runtime:`.
- EP021 packet/import exists; EP022 packet/import did not exist before this unit.

## Repairs and outputs

- Added a final-image beat to the EP022 screenplay: the gold seal remains as a record token beside the remembered plough; the lake opens in the distance but the group remains on the near shore.
- Linked screenplay metadata to `duat-source-note-e022`, `DUAT-GM-022`, and `duat-production-packet-e022-v1`; recalculated whitespace-delimited word count (268). This is not a spoken-word or measured-runtime test.
- Created `duat-production-packet-022-v1.js` with source boundary, truthful-testimony mechanic, five storyboard references, visual direction, asset dependencies, continuity and evolving-score plan.
- Completed EP022 score/SFX cue-plan notes. The unresolved farmer-memory pulse continues beneath the testimony and distant reed motif. No recording or mix was created.
- Integrated the packet into the Studio database migration. Import checks require the Duat world, adjacent episodes, EP022 source annotation and all five referenced storyboard panels. The migration writes EP021→EP022 and EP022→EP023 structural handoff statuses, and registers the packet as draft with zero generated media.
- Re-fetched the edited screenplay, audio cue seed, packet and database module after writes. The final-image line-break encoding was corrected and re-fetched.

## Historical/source boundary

UCL Digital Egypt distinguishes Book of the Dead compositions from earlier Pyramid Texts and Coffin Texts; the Fitzwilliam Museum also distinguishes the Books of the Underworld, including Amduat and Book of Gates, from the Book of the Dead. Book of the Dead 125C can support a discussion of conduct and provision, but it does not attest this fictional ferryman toll or restitution exchange. Sources:
- https://www.ucl.ac.uk/museums-static/digitalegypt/literature/religious/bd125c.html
- https://www.ucl.ac.uk/museums-static/digitalegypt/literature/religious/bd125a.html
- https://book-of-the-dead.fitzmuseum.cam.ac.uk/explore/book-of-the-dead/funerary-literature

## Acceptance ledger

| Criterion | Result |
|---|---|
| Existing screenplay/source annotation inspected | PASS |
| Five existing textual storyboard panels referenced | PASS, not final art |
| Truthful Testimony mechanic aligned to confession | PASS, draft design only |
| Confession distinguished from restitution | PASS |
| Ferryman toll explicitly marked fictional | PASS |
| Gold seal remains record token, not payment | PASS |
| Group remains on near shore; no completed crossing | PASS |
| EP021→EP022 and EP022→EP023 state handoffs represented | STRUCTURAL PASS; CI/runtime import verification pending |
| Screenplay metadata/final image/word count | PASS, structural only |
| Score/SFX cues | PASS, plan only |
| Packet and Studio import | IMPLEMENTED; workflow result not yet observed |
| Historical specialist review / gameplay playtest | NOT DONE |
| Approved art / generated episode assets | NONE VERIFIED |
| Recorded audio / rendered master / published episode | NONE VERIFIED |

**Status:** EP022's screenplay metadata, production packet, mechanic alignment, source boundary, textual storyboard references, cue plans and Studio import path are implemented. Technical CI acceptance remains unverified in this run. Creative, historical, art, audio, render and publication gates remain open.
