# Through the Dust — EP019 bounded source and continuity audit

**Date:** 2026-12-29  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E019 · Three Questions at the Threshold  
**Status:** Structural packet and mechanic repair recorded; screenplay remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- EP008 and EP018/EP020 adjacent screenplay records.

## Work performed

- Added final image and links to source annotation, packet and DUAT-GM-019; reconciled word-count metadata.
- Replaced the mismatched Current Reading mechanic with **Three-Part Ledger**, an original teaching/game abstraction linking provision, ren and responsibility.
- Reconciled a real continuity issue: EP008's mechanic says the Pharaoh divides bread, places half beside the water, and does not consume or remove food from world state. EP019 now places the **remaining half-loaf from that same provision bundle** beside the threshold. The earlier continuity note claiming the shared loaf was expended was corrected.
- Explicitly kept the three-question puzzle, marks, answer rules and gate consequence as dramatic invention, not an ancient ritual or Book of Gates passage.
- Created EP019 production packet with Three-Part Ledger mechanic, visual guardrails, asset dependencies, continuity and audio plan.
- Integrated EP019 packet into Studio DB migration with world/episode/source-annotation and five storyboard-panel checks.
- Re-performed EP018→EP019 three-mark handoff and EP019→EP020 narrow-gate handoff.
- Preserved the farmer obligation as unresolved; no verdict, restitution, forgiveness or moral score is awarded.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP018→EP019 three-mark handoff | PASS | Three marks carry into the episode |
| EP008→EP019 loaf inventory | PASS | EP008 shared half and did not consume/remove food; remaining half is available |
| Three-part puzzle source attribution | PASS as labeled invention | Script, source annotation and packet |
| Provision / ren / responsibility mapping | PASS | Mechanic and script |
| EP019→EP020 gate passage | PASS | Gate opens only wide enough for one person; EP020 opens beyond gate |
| Farmer obligation | OPEN | Unresolved; no moral closure |
| Gameplay | UNMEASURED | Three-Part Ledger not playtested |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Five textual panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Originating annotation Markdown not found |

## Commits

- EP019 script: `3c2bab296fddb7e4cc426fc95b59ad6c2292c5a8`
- Three-Part Ledger mechanic: `d87b51136011c63fe511a748bf8320196a0dd81d`
- Source annotation: `afad39f407c9468c876b2a6c915ba7b98fe4b225`
- Continuity ledger: `856baba263bc26282acafd5544f8114a5b641faf`
- Audio cue plan: `0563bd35fb18fda430349257b011a2c9e43e01a6`
- Production packet: `ee36af1be24f83540eda8f4ed9fb6b7b9db42951`
- Studio DB integration: `33c88be6c58c292603b61010345b7451b1d88632`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
