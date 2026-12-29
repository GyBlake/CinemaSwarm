# Through the Dust — EP014 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E014 · The First Watch  
**Status:** Structural packet and continuity work recorded; screenplay remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- EP013 and EP015 adjacent screenplay records.

## Work performed

- Clarified that the “first watch” is narrative pacing, not an ancient universal timekeeping system; the Amduat's twelve hours belong to that composition.
- Added final image and links to source annotation, packet and DUAT-GM-014; reconciled word-count metadata.
- Created EP014 production packet with Collective Rhythm mechanic, visual direction, asset dependencies, continuity and music plan.
- Integrated EP014 packet into Studio DB migration with checks for world, adjacent episodes, source annotation and five storyboard panels.
- Re-performed EP013→EP014: the distant light/barque becomes the separate solar vessel.
- Re-performed EP014→EP015: silhouettes turn toward Pharaoh; EP015 opens with three attendants.
- Kept solar barque and Pharaoh's boat separate; no contact or identity merge.
- Recorded EP008 ferryman identity relative to EP014 as UNMEASURED. The EP014 pole action marks a boundary around the solar barque; it does not prove same/different identity or revoke the earlier crossing permission.
- Added evolving score/SFX plan: distant solar motif expands, recedes into Pharaoh's boat rhythm, and three crew rhythms carry into EP015.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP013→EP014 distant-barque handoff | PASS | First light becomes distant barque; EP014 opens on barque |
| Solar barque vs Pharaoh's boat | PASS | Two vessels remain separate and never touch |
| Pharaoh not equated with Ra | PASS | Script and packet |
| First watch as narrative pacing | PASS | Source annotation and learning line |
| EP014→EP015 attendant handoff | PASS | Silhouettes turn; EP015 opens with three attendants |
| EP008 vs EP014 ferryman identity | UNMEASURED | Same/different figure not established |
| Gameplay | UNMEASURED | DUAT-GM-014 not playtested |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Five textual panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Project source matrix and originating annotation Markdown not found |

## Commit set

- EP014 script/source/continuity/audio: `6d5d99976e66eeeecbaeec379d049edbdc52110d`, `26341f134f46064c21b81c5c62ff80413a3fe48b`, `fe47740c37f5224579ff305ec0e65cfd70a33875`, `1704a6cd5f163d758387c090a6c31a4ce71ff4a0`
- Production packet: `3861d03021959ff483cab5acd62f3dc75636d172`
- Studio DB integration: `6a19a033cc4d1df3e19692c8c249b8cc37b5753c`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
