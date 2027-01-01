# Through the Dust — EP013 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E013 · Twelve Divisions  
**Status:** Structural packet and source-boundary repair recorded; screenplay remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- EP012 and EP014 adjacent screenplay records.

## Work performed

- Clarified the learning line: the Amduat's twelve hours and the Book of Gates' twelve divisions belong to distinct compositions; the counts are not interchangeable.
- Added Royal Collection Trust's specific Amduat fifth-hour papyrus as context and retained the Global Egyptian Museum's separate Book of Gates reference.
- Added final image and links to source annotation, production packet and DUAT-GM-013; reconciled word-count metadata.
- Created EP013 production packet with Source Distinction mechanic, separate-scroll visual direction, asset dependencies, continuity and music plan.
- Integrated EP013 packet into Studio DB migration with world/episode/source annotation and five storyboard-panel checks.
- Re-performed EP012→EP013 twelve-light handoff and EP013→EP014 distant-barque handoff. The solar barque remains distinct from Pharaoh's boat.
- Added continuous score/SFX plan: twelve varied pulses transform into a distant solar-barque motif, separate from Pharaoh's boat rhythm.
- Henu identity hold remains carried forward without an invented resolution.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP012→EP013 twelve-light handoff | PASS | Twelve lights carry into EP013 opening |
| Amduat hours vs Book of Gates divisions | PASS | Script and packet explicitly distinguish them |
| Shared count vs distinct composition | PASS | Source note and packet |
| EP013→EP014 distant barque handoff | PASS | First light becomes distant barque; EP014 opens on barque |
| Solar barque vs Pharaoh's boat | PASS | Separate foreground/distant motifs and vessels |
| Source witness assignment | UNMEASURED | No exact hour/vignette assigned to the didactic scrolls |
| Gameplay | UNMEASURED | DUAT-GM-013 not playtested |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Five textual panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Project source matrix and originating annotation Markdown not found |

## Public sources checked 2026-12-28

- Royal Collection Trust, [Amduat (the fifth hour)](https://www.rct.uk/collection/1145262/amduat-the-fifth-hour) — a specific Amduat fragment within the twelve-hour nocturnal solar journey.
- Global Egyptian Museum, [The Book of Gates](https://globalegyptianmuseum.org/glossary.aspx?id=373) — separate composition with twelve divisions/departments and gatekeeper structure.
- The Met, [Amduat Papyrus of Djedmutesankh](https://www.metmuseum.org/art/collection/search/550898) — specific Amduat papyrus witness.

## Commits

- EP013 script/source/continuity/audio: `218b7989482c1a8c4c3b0af38a7b59b7b718dbcf`, `2c23b7bac18ed34b8e260130c01391d92f3a19d2`, `b9d2d79d2cf0b6f0c7263d64277a2a383e0dbc5a`, `aaae20d09705cda57d80711dacf7b8e741e52dd2`
- Production packet: `58cfff1c7a01fe1a10b227a5522633c9dac8191f`
- Studio DB integration: `986aa17776138e13e6861e28a34face169346fca`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
