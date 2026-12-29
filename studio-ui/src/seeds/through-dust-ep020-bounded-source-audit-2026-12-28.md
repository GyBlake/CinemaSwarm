# Through the Dust — EP020 bounded production audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E020 · The Watchers Who Do Not Sleep  
**Audit basis:** Current branch source inspection plus current public Egyptology references. This is not a browser-render or specialist approval.

## Findings from existing repository artifacts

- The screenplay draft exists and targets 80–95 seconds.
- The source annotation `duat-source-note-e020` exists and correctly leaves watcher identities unmeasured.
- Five textual storyboard panels exist (P001–P005); they are not illustrated boards.
- A continuity state record exists for EP020.
- A game mechanic record exists as `DUAT-GM-020`, but its current name/action is **Symbol Context** and asks the player to inspect a symbol/inscription. The screenplay presents no visible symbol or inscription. This is a script/mechanic mismatch.
- The score cue exists but its notes field is empty. The SFX cue has the incomplete note `Runtime: `.
- The screenplay embeds an EP016–EP020 continuity appendix in `scriptText`, inflating its recorded 348-word count and mixing production notes into the playable script.
- The script metadata does not yet link its source annotation, game mechanic, production packet, or final image.
- The expected opening-five Markdown provenance path remains unverified. The generated screenplay module must not be treated as recovered original source.

## Bounded packet created

`duat-production-packet-020-v1.js` records a draft Role Inference mechanic aligned to visible orientation and scene context, not nonexistent inscriptions. It keeps every watcher unnamed and labels the passage, props, and exact encounter as dramatic invention. It defines five textual storyboard references, asset dependencies, incoming/outgoing state, and an evolving score plan.

The packet is a repository artifact only. It has **not** yet been integrated into the Studio database migration, and it does not generate media.

## Historical/source boundary

The Met's Amduat Papyrus of Henettawy and the Global Egyptian Museum's Book of Gates are separate witnesses. The packet does not merge their figures or assign this fictional watcher to either composition. Smarthistory's overview distinguishes the development and functions of Egyptian mortuary-text traditions. Rune Nyord's 30 October 2025 discussion cautions against treating funerary texts as one uniform literal guidebook to a single afterlife itinerary.

## Acceptance ledger

| Criterion | Result |
|---|---|
| Existing script and source note inspected | PASS |
| Five storyboard panel records inspected | PASS |
| Incoming EP019 narrow-gate state represented | STRUCTURAL PASS |
| Outgoing water/blade hook represented | STRUCTURAL PASS |
| Mechanic matches visible script | FAIL in existing registry; corrected draft in new packet only |
| Watcher identity supported by named witness | UNMEASURED; intentionally unassigned |
| Script appendix removed and word count reconciled | OPEN |
| Score/SFX cue notes reconciled | OPEN |
| Packet imported into Studio database | OPEN |
| Playtest, specialist review, approved art | NOT DONE |
| Recorded score/SFX, rendered master, published episode | NONE VERIFIED |

## Next dependency

1. Remove the EP016–EP020 appendix from the screenplay body and preserve it as a separate continuity checkpoint.
2. Reconcile screenplay metadata, `DUAT-GM-020`, and EP020 score/SFX cue notes.
3. Integrate this packet into the Studio DB migration and add packet-import tests.
4. Re-perform EP019→EP020 and EP020→EP021 against the resulting records.
5. Keep historical and visual approval UNMEASURED until a named witness and period frame are approved.

**Status:** EP020 packet drafted; bounded production gate remains OPEN.
