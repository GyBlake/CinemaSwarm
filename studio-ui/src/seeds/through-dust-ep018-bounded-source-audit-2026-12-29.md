# Through the Dust — EP018 bounded source and continuity audit

**Date:** 2026-12-29  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E018 · The First Gate  
**Status:** Structural packet and mechanic repair recorded; screenplay remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- EP017 and EP019 adjacent screenplay records.

## Work performed

- Added final image and links to source annotation, packet and DUAT-GM-018; reconciled word-count metadata.
- Clarified that the gate is Book of Gates-inspired, but not a direct reproduction of a named passage. Guardian identity/name remains unverified because no specific witness/passage has been selected.
- Preserved the distinction between EP007's earlier unnamed preliminary threshold and EP018's formal gate sequence.
- Replaced the mismatched Current Reading mechanic with **Gate Recognition**, a source-aware observation interaction. The player recognizes a guarded passage but leaves the guardian's name blank until a specific witness is selected.
- Created EP018 production packet with Gate Recognition mechanic, visual guardrails, asset dependencies, continuity and audio plan.
- Integrated EP018 packet into Studio DB migration with world/episode/source-annotation and five storyboard-panel checks.
- Re-performed EP017→EP018 note-to-gate-tone handoff and EP018→EP019 three-mark handoff.
- Preserved the gate as only narrowly open; no full passage or guardian name is claimed.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP017→EP018 note-to-gate-tone handoff | PASS | Returned note becomes gate tone |
| EP007 preliminary threshold vs EP018 formal gate | PASS | Script explicitly distinguishes them |
| Book of Gates vs Amduat guarded scenes | PASS | Source annotation and packet |
| Guardian identity/name | UNMEASURED | No named passage selected |
| EP018→EP019 three-mark handoff | PASS | Three marks carry into next episode |
| Gate opens only narrowly | PASS | Script and packet |
| Gate Recognition mechanic | UNMEASURED | Draft only; not playtested |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Five textual panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Originating annotation Markdown not found |

## Public source boundary

- Global Egyptian Museum, [Book of Gates](https://www.globalegyptianmuseum.org/glossary.aspx?id=373) — source context for guarded passages and named beings.
- The Met, [Amduat Papyrus of Henettawy](https://www.metmuseum.org/art/collection/search/551100) — a distinct Amduat manuscript, not the source for this formal Book of Gates-inspired gate.
- No specific Book of Gates guardian passage has been selected, so no guardian name is assigned.

## Commits

- EP018 script/source/continuity/audio: `eceb654ae41fff72c62eedfa97737ecf360ea754`, `70c05e4ecb8b537c9aa4152cce5b0a4cc4da7a4b`, `a1a7f9f79b7dc37facb2f52b53caf4349837215e`, `99f5545c9321cb8e71397b01441761f31646edcf`, `e60999b5aada8e8e9eba98997a3dd0c05e98f630`
- Production packet: `2aecd9b043980db51bd6b04404a2961c342b14ef`
- Studio DB integration: `3146301d64a55a45d082fb67147253e8fc61dc7e`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
