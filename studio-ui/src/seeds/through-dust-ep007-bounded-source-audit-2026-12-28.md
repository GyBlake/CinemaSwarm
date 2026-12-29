# Through the Dust — EP007 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E007 · The Dust Road  
**Status:** Structural repair recorded; script remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-production-packet-007-v1.js`
- `studio-ui/src/seeds/duat-production-packet-008-v1.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`

## Work performed

- Added a final image and reconciled EP007 screenplay metadata links to `duat-source-note-e007`, `duat-production-packet-e007-v1`, and `MEMORY-02`.
- Qualified the on-screen learning line: ash road, footprints and memory images are series inventions, not an attested Duat route or a record of a specific ancient village.
- Preserved evidence/inference separation: empty granary, closed village gate and waiting workers remain distinct visual fragments; cause of shortage and identities remain unknown; no guilt verdict, restitution or forgiveness is assigned.
- Preserved the closed First Gate and unfilled personal name. The sign's sinking and ash-road formation are a fictional threshold cut, not a gate opening or guardian-granted passage.
- Repaired the EP007→EP008 sound handoff: the wooden pole strike remains source-unidentified at EP007 end, repeats at EP008 opening, then is revealed when the ferryman's pole tip touches stone.
- Removed a contradictory EP008 packet claim that an EP005 crossing had already happened offscreen. EP005 and EP006 do not depict a crossing; EP008 is a later river encounter, and passage is only permitted after the shared-provision action in that scene.
- Added EP007 score/SFX cue detail: EP006's unresolved interval evolves into dry wind and a muted footprint pulse; the provisioning motif remains unresolved; the pole strike bridges into EP008. This is a plan, not a recording.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP006 missing-sign handoff | PASS | EP006 final image and EP007 opening both preserve the glowing sign |
| First Gate remains closed | PASS | Script and packet preserve closed state; no passage granted |
| Personal name remains incomplete | PASS | Script and packet preserve unassigned name |
| Ash road and memory images labeled invention | PASS | Script learning line and source annotation |
| Evidence fragments remain distinct | PASS | MEMORY-02 and packet; no cause/guilt verdict |
| Provisioning injustice remains unresolved | PASS | Continuity lock carries it to later judgment |
| EP007 final image and metadata links | PASS | Script metadata and final image added |
| EP007→EP008 pole-strike handoff | PASS | Script, storyboard, packet and audio plan aligned |
| No retroactive EP005/EP006 crossing | PASS | EP008 packet corrected |
| Historical review | UNMEASURED | Specialist review required |
| Gameplay | UNMEASURED | MEMORY-02 remains draft-not-playtested |
| Visual/media | UNMEASURED | Six textual storyboard panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recorded audio or mix |
| Source provenance | BLOCKED | Originating Markdown annotation path not found; JS record remains inspectable |

## Historical-source boundary

The ash road, footprint memories and pole-strike route are dramatic inventions. They are not archaeological evidence, an attested underworld district, or a historical case record. Smarthistory's overview of Egyptian mortuary texts is used only as context for historically distinct funerary compositions, not as evidence for this fictional route: [Smarthistory — Ancient Egyptian mortuary texts](https://smarthistory.org/ancient-egyptian-mortuary-texts/).

Specialist approval is not claimed.

## Remaining ambiguity

The First Gate is still closed when the sign sinks and the road forms. The script does not explain a physical gate-opening event, and the production packet now explicitly preserves this ambiguity. A later episode or approved edit must account for any actual passage; do not infer that the guardian granted it.

## Commit set

- EP007 screenplay metadata/final-image repair and EP008 pole-strike reveal: `a35874b9a4c220145bfa0c6f8e054f48c93b70cc`
- Continuity ledger handoff: `bc4c31ac4a6c2f94289bdbe74950dd68bd55d9e8`
- EP007 source annotation boundary: `d2136e98dc7fad1ac9620cd1c8eed2b45e081dde`
- EP007 production packet: `94bc48bfbced0d5920303782020fb1837f1e4028`
- EP008 crossing contradiction removal: `56dd3c0e50ec914eac35cf9fac1dc770a34d9c4a`
- Storyboard handoff: `543d535ac87997a13662630ea5c46905ff7aba69`
- EP007 score/SFX cue plan: `28efeb95cc8ff2d16ef92409dba6f29863e799f4`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
