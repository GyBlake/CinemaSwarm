# Through the Dust — EP015 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E015 · Names of the Crew  
**Status:** Structural packet and mechanic repair recorded; screenplay remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- EP014 and EP016 adjacent screenplay records.

## Work performed

- Removed the S01E011–E015 continuity appendix from the EP015 screenplay and preserved it in a separate checkpoint document.
- Added a final image and links to source annotation, packet and DUAT-GM-015; reconciled word-count metadata.
- Tightened dialogue: “In some of these compositions, beings are named and their roles described.” The episode does not assert a universal roster.
- Replaced the mismatched Collective Rhythm mechanic with **Role Inference**, an observation/evidence-classification interaction. The player may infer provisional roles from visible cues but must leave names blank without a specific witness.
- Strengthened source annotation: the three attendants and their exact roles are fictional. Named beings/gatekeepers in specific compositions do not establish this crew or a universal roster.
- Created EP015 production packet with role-inference mechanic, fictional/unnamed guardrails, visual direction, asset dependencies, continuity and music plan.
- Integrated EP015 packet into Studio DB migration with world/episode/source-annotation and five storyboard-panel checks.
- Re-performed EP014→EP015 three-attendant handoff and EP015→EP016 oar-mark handoff.
- Added score/SFX plan: three restrained role motifs resolve into water; wooden oar knock carries into EP016. No triumphant reward cue.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP014→EP015 attendant handoff | PASS | Three silhouettes become three attendants |
| Attendants remain unnamed | PASS | Script, mechanic and packet |
| Role inference is distinct from name guessing | PASS | DUAT-GM-015 updated |
| Source-specific naming boundary | PASS | Annotation and packet |
| Abstract oar mark not translated | PASS | Script and visual guardrail |
| EP015→EP016 oar handoff | PASS | Oar mark carries into EP016 |
| Henu identity hold | UNMEASURED | Carried forward without invented resolution |
| Gameplay | UNMEASURED | Role Inference not playtested |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Five textual panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Canon registry and originating annotation Markdown not found |

## Commits

- EP015 script and continuity cleanup: `6e82c4ce762a3ac6d89b2b13527d47d8c10dff1d`
- Role Inference mechanic: `d6316aa8106198719d12ccf78b6e2c480dba8938`
- Source annotation: `78b80112183d63acf8cbf21137d710a6d6c669e2`
- Continuity ledger: `25da59569aa58a2c3299fa593f0cefcf7128b6f3`
- Audio cue plan: `78ecc30b39d9d6e15e6c6a60839447c1210d5058`
- S01E011–E015 continuity checkpoint: `def09d577454a1c9f59dd512605c9fbed6bdf068`
- Production packet: `71b843b585c48336d017cf7de1172b9b3578a392`
- Studio DB integration: `775d246a06d3c5398ec05e2a34678bbf8b4e3580`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
