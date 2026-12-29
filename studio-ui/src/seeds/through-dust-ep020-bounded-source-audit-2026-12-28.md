# Through the Dust — EP020 bounded production audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E020 · The Watchers Who Do Not Sleep  
**Audit basis:** Current branch source inspection and recorded repository edits. This is not a browser-render audit, specialist approval, playtest, or media-render verification.

## Inspected and repaired

- The screenplay draft exists and targets 80–95 seconds.
- The source annotation `duat-source-note-e020` exists and leaves watcher identities unmeasured.
- Five textual storyboard panels exist (P001–P005); they are not illustrated boards.
- The continuity state record exists.
- The screenplay's embedded EP016–EP020 continuity appendix was removed from `scriptText`; the separate [continuity checkpoint](through-dust-episodes-016-020-continuity-checkpoint-2026-12-28.md) preserves those production notes.
- The screenplay word-count field was recalculated from the remaining screenplay text (230 whitespace-delimited tokens). This is metadata, not a measured spoken-word/runtime test.
- Screenplay metadata now links the source annotation, EP020 packet and `DUAT-GM-020`, and records a final-image description.
- The previous `Symbol Context` mechanic was mismatched: it required a symbol/inscription that the screenplay did not show. The mechanic registry now uses **Role Inference**, based on visible orientation/context, with uncertain roles left unassigned.
- EP020 score notes now describe the three-accent carry from EP019, dialogue thinning, persistent farmer-memory pulse, and water/metallic transition toward EP021.
- EP020 SFX notes now specify vessel resonance, cloth, measured footfalls, silence after Henu's warning, and the water/blade transition.
- The continuity state record now carries the restraint/vessel state, unnamed watchers, Henu's movement, and the EP021 visual/audio hook.

## Packet and Studio integration

- Created `duat-production-packet-020-v1.js` with source boundaries, Role Inference mechanic, five storyboard references, asset dependencies, continuity and continuous-score cue design.
- Added its source document export.
- Added an idempotent Studio DB import for EP020. The migration validates the Duat world, adjacent episode records, source annotation, and all five storyboard panel IDs; it stores the packet and source-dossier document, and records the packet as draft with zero generated media.
- Added a packet-import test asserting packet ID, mechanic, five panels, incoming/outgoing handoffs, zero generated media, and source-dossier registration.

## Historical/source boundary

The Met's Amduat Papyrus of Henettawy and the Global Egyptian Museum's Book of Gates are separate witnesses. The packet does not merge their figures or assign this fictional watcher to either composition. Smarthistory's overview distinguishes the development and functions of Egyptian mortuary-text traditions. Rune Nyord's 30 October 2025 discussion cautions against treating funerary texts as one uniform literal guidebook to a single afterlife itinerary.

## Acceptance ledger

| Criterion | Result |
|---|---|
| Existing script and source note inspected | PASS |
| Five storyboard panel records inspected | PASS |
| Embedded appendix separated from screenplay | PASS |
| Screenplay metadata and word count reconciled | PASS, structural only |
| Mechanic aligned to visible scene | PASS, draft design only |
| Score/SFX cue notes reconciled | PASS, cue design only |
| Packet integrated into Studio DB source | PASS, CI pending |
| Packet-import test added | PASS, CI pending |
| EP019→EP020 / EP020→EP021 ledger handoffs | Structural packet records present; CI pending |
| Watcher identity supported by named witness | UNMEASURED; intentionally unassigned |
| Gameplay playtest / specialist review | NOT DONE |
| Approved art / generated asset set | NONE VERIFIED |
| Recorded score/SFX / rendered master / published episode | NONE VERIFIED |

**Status:** Repository packet and import implementation complete at source level. Technical acceptance awaits the current GitHub Actions run; creative, historical, art, audio and media gates remain open.
