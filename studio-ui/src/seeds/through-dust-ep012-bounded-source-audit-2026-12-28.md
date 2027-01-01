# Through the Dust — EP012 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E012 · The Hidden Chamber  
**Status:** Structural packet and source-boundary repair recorded; screenplay remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- EP011 and EP013 adjacent screenplay records.

## Work performed

- Replaced the overbroad “royal funerary composition” learning line with a bounded statement: the Amduat describes the sun god's nocturnal journey; the chamber is a composite dramatic environment, not one complete historical manuscript.
- Added exact witness boundaries: Djedmutesankh papyrus 25.3.27 (Dynasty 21, ca. 1000–945 BCE) illustrates the 11th and 12th hours; Henettawy papyrus 25.3.28 (Dynasty 21, ca. 990–970 BCE) includes the Tenth Hour. Neither is treated as a complete template for the fictional chamber.
- Added final image and script links to source annotation, packet and DUAT-GM-012; reconciled word-count metadata.
- Created EP012 production packet with Collective Rhythm mechanic, visual guardrails, asset dependencies, continuity and music plan.
- Integrated EP012 packet into Studio DB migration with checks for world, adjacent episodes, source annotation and five storyboard panels.
- Re-performed EP011→EP012 star-chamber and EP012→EP013 twelve-light handoffs. Henu identity hold from EP009/EP010 remains carried forward.
- Added continuous score/SFX plan: chamber resonance and water continue; a low solar motif emerges, distinct from Pharaoh's personal boat motif; twelve varied pulses hand into EP013.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP011→EP012 star-chamber handoff | PASS | EP011 wall opens to chamber; EP012 enters chamber |
| EP012→EP013 twelve-light handoff | PASS | EP012 ends with twelve lights; EP013 opens with twelve lights |
| Amduat vs personal route | PASS | Script explicitly distinguishes them |
| Djedmutesankh vs Henettawy witnesses | PASS | Specific hours and dates recorded |
| Chamber labeled composite | PASS | Script, source note and packet |
| Collective Rhythm mechanic | UNMEASURED | Draft only; not playtested |
| Henu identity hold | UNMEASURED | Carried forward without invented resolution |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Five textual panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Originating annotation Markdown path not found |

## Public sources checked 2026-12-28

- The Met, [Amduat Papyrus of Djedmutesankh](https://www.metmuseum.org/art/collection/search/550898) — selected 11th/12th-hour material.
- The Met, [Amduat Papyrus of Henettawy](https://www.metmuseum.org/art/collection/search/551100) — selected Tenth-Hour material.
- These are distinct manuscript witnesses. The chamber is not a direct reproduction of either.

## Commits

- EP012 script/source/continuity/audio updates: `a2e6cdf17ba6bd6002507f32e5595c99f3293b42`, `ebc26aa26a8f2cbaa7ac5d11d4b3b7354d4d028b`, `47eae5c0bd8979403234680d283c57c39b79f347`, `5c79607a51d1ab26b4687933fb606ecea116c240`
- EP012 production packet: `3aa239fdbad70fbde6b389f3f5e8cbc869f2af27`
- Studio DB integration: `966a69c0909ab5261f32bb9f324328924c3766b5`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
