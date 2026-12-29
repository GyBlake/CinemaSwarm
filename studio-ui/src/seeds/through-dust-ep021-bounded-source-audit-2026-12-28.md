# Through the Dust — EP021 bounded production audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E021 · A Lake of Knives  
**Audit basis:** Current branch source inspection and bounded repository edits. Not a specialist approval or media-render verification.

## Existing artifacts inspected

- First-pass screenplay exists, runtime target 80–95 seconds.
- Source annotation `duat-source-note-e021` explicitly labels the black lake, blades, shoreline inscription and puzzle rule as unverified dramatic composites.
- Five textual storyboard panels exist, P001–P005.
- Continuity state record exists.
- Existing `DUAT-GM-021` was named Current Reading and described observing current/hazards, but the screenplay centered on tracing shoreline signs and claimed the path was written there. This was a mechanic/script mismatch.
- EP021 score cue was blank; SFX cue was only `Runtime: `.
- No production packet existed at the start of this bounded unit.

## Repairs and packet

- Revised the screenplay so Pharaoh observes the current and synchronized blade movement. Shoreline marks remain unassigned and untranslated; the ferryman's recognition remains fictional.
- Changed `DUAT-GM-021` to **Hazard Observation**, aligned to current/blade observation and a recoverable safe-interval choice.
- Clarified the source annotation: shoreline marks are fictional graphic design, not readable hieroglyphs or translated ancient text.
- Added screenplay final-image/source/packet/mechanic metadata and recalculated its word-count field to 238 whitespace-delimited tokens. This is not a measured spoken-word or runtime test.
- Filled score/SFX cue notes while preserving the continuous unresolved farmer-memory pulse. These are cue plans only.
- Updated the continuity state: group has not crossed; shoreline marks remain unread; ferryman notices one mark without a historical identity claim.
- Created `duat-production-packet-021-v1.js` with source boundary, mechanic, five storyboard references, asset dependencies, continuity and evolving-score plan.

## Historical/source boundary

UCL's Book of the Dead chapter catalogue demonstrates the range of distinct protective and passage formulae; it does not identify this episode's lake. Smarthistory distinguishes the development of mortuary-text corpora. Rune Nyord's 30 October 2025 discussion cautions against collapsing funerary texts into a single literal guidebook or uniform afterlife map.

## Acceptance ledger

| Criterion | Result |
|---|---|
| Existing screenplay/source annotation inspected | PASS |
| Five textual storyboard panels inspected | PASS |
| Mechanic aligned to visible script | PASS, draft design only |
| Shoreline marks explicitly fictional/unread | PASS |
| Group remains uncrossed | PASS |
| EP020 water/blade hook and EP022 ferryman hook | Structural continuity represented |
| Screenplay metadata/word count | PASS, structural only |
| Score/SFX cues | PASS, plan only |
| Packet and Studio import | IMPLEMENTED; CI pending |
| Historical specialist review / playtest | NOT DONE |
| Approved art / generated assets | NONE VERIFIED |
| Recorded audio / rendered master / published episode | NONE VERIFIED |

**Status:** EP021 screenplay, source boundary, mechanic, cue design, packet and Studio import/test are implemented. Technical acceptance is pending the current GitHub Actions run; creative, historical, art, audio and media gates remain open.
