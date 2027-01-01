# Through the Dust — EP016 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E016 · The Oar That Remembers  
**Status:** Structural packet and source-boundary repair recorded; screenplay remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- EP015 and EP017 adjacent screenplay records.

## Work performed

- Added final image and links to source annotation, packet and DUAT-GM-016; reconciled word-count metadata.
- Clarified material evidence: the Met's Middle Kingdom funerary bark model (32.1.124a) and separate solar boat model (14.3.22) are distinct objects; neither is a speaking or memory-bearing oar.
- Explicitly labeled the oar's memory function, abstract mark and broken village-supply promise as fictional story elements, not an ancient artifact, spell or historical case record.
- Created EP016 production packet with Evidence Observation mechanic, visual guardrails, asset dependencies, continuity and music plan.
- Integrated EP016 packet into Studio DB migration with world/episode/source-annotation and five storyboard-panel checks.
- Re-performed EP015→EP016 oar-mark handoff and EP016→EP017 silent-wind handoff.
- Preserved the farmer/provisioning obligation as unresolved; no verdict, restitution or forgiveness is granted.
- Added evolving score/SFX plan: oar knock interrupts Pharaoh motif, farmer-memory pulse returns, then wind rises and sound disappears into EP017 silence.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP015→EP016 oar-mark handoff | PASS | Abstract mark carries into opening oar |
| Material boat models vs fictional memory oar | PASS | Source annotation and packet distinguish objects |
| Oar memory function | PASS as labeled fiction | No historical artifact/spell claim |
| Command vs consequence | PASS | Pharaoh distinguishes signed order from observed delivery |
| Farmer obligation | OPEN | Unresolved; no moral closure |
| EP016→EP017 silent-wind handoff | PASS | Sound removed as wind rises; EP017 opens in near-silence |
| Gameplay | UNMEASURED | DUAT-GM-016 not playtested |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Five textual panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Originating annotation Markdown not found |

## Public source boundary

- The Met, [Model Sailing Boat Transporting a Mummy](https://www.metmuseum.org/art/collection/search/555733) — a specific Middle Kingdom funerary bark model.
- The Met, [Model Solar Boat of Imhotep](https://www.metmuseum.org/art/collection/search/544259) — a separate solar boat model.
- Neither object is evidence for the fictional memory-bearing oar or the Pharaoh's fictional village-supply promise.

## Commits

- EP016 script/source/continuity/audio: `ac301063efcc9ca37f8804e31be8412b018ae1b0`, `1a331fd6290e05d9e1b0baa245021dd8936d8c32`, `0a78449e584b68ecfbca1979fa065dfd2b6ae58a`, `5d645cad8f2d270fbe17fdbabb57a86d51248e51`
- Production packet: `c0d5faa7cde7421cdfb5d4e4428ae12518e307b0`
- Studio DB integration: `a03ebaeb4d10b52371084c742d45da1e3015bb23`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
