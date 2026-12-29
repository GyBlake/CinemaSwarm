# Through the Dust — EP008 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E008 · The First Ferryman  
**Status:** Structural repair recorded; script remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-production-packet-008-v1.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`

## Work performed

- Added a final image and reconciled script metadata to link `duat-source-note-e008`, `duat-production-packet-e008-v1`, and `PROVISION-01`.
- Reconciled the EP007 pole-strike sound: it repeats at EP008 opening and is revealed when the ferryman's pole tip touches stone.
- Removed the remaining claim that an EP005 crossing had already occurred offscreen. EP005 and EP006 do not depict a crossing; EP008 is a later river encounter. Passage becomes possible after the sharing action, but the script's final image prepares departure rather than depicting a completed crossing.
- Preserved the unresolved provisioning injustice. Sharing is not restitution, a verdict, forgiveness or a morality score.
- Expanded source annotation to distinguish the Met's Middle Kingdom funerary bark model (32.1.124a) from the separate Model Solar Boat of Imhotep (14.3.22). The objects are not interchangeable and neither is a literal model for the fictional ferryman's craft.
- Added Smarthistory as contextual support for offerings/grave goods; the ferryman's bargain, route and current reversal remain dramatic invention.
- Added an evolving score/SFX plan: EP007's strike and dry-wind pulse settle into hull/water texture; the Pharaoh motif softens, ka motif enters, and the water motif inverts into EP009. No recorded audio exists.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP007 pole-strike handoff | PASS | Repeated and revealed by ferryman's pole |
| EP005/EP006 no-crossing continuity | PASS | Packet no longer claims an offscreen crossing |
| EP005 one-off boatman vs EP008 ferryman | PASS | Distinct characters retained |
| Gold seal not accepted as payment | PASS | Script, PROVISION-01 and packet |
| Bread, water and linen are not currency | PASS | Mechanic and packet; no resource consumption |
| Sharing does not resolve injustice | PASS | Farmer/provisioning memory remains unresolved |
| Funerary bark distinguished from solar boat | PASS | Source note cites separate Met objects and dates |
| EP008 final image and metadata links | PASS | Script metadata and final image |
| EP008→EP009 current handoff | PASS | Current moves away from stars; EP009 opens with boat leaving bank |
| Gameplay | UNMEASURED | PROVISION-01 remains draft-not-playtested |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Textual storyboard only; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Originating Markdown annotation path not found; JS record remains inspectable |

## Historical-source boundary

The Met's [Model Sailing Boat Transporting a Mummy](https://www.metmuseum.org/art/collection/search/555733) is a specific Middle Kingdom funerary bark model from Djehuty's tomb at Lisht South, dated ca. 1900–1885 BCE. The Met's [Model Solar Boat of Imhotep](https://www.metmuseum.org/art/collection/search/544259) is a separate object, dated ca. 1859–1640 BCE. Neither establishes the exact fictional boat, ferryman, bargain or route. Smarthistory's [Ancient Egyptian mortuary texts](https://smarthistory.org/ancient-egyptian-mortuary-texts/) provides general context for funerary practice and material provision, not proof of this scene's exchange. <https://www.metmuseum.org/art/collection/search/555733> <https://www.metmuseum.org/art/collection/search/544259>

## Remaining blockers

- Historical and visual period framing remain unapproved.
- PROVISION-01 has not been playtested.
- The originating Markdown source/annotation path remains unverified.
- No approved/generated assets, recorded audio, playable rendered master or published episode is established.

## Commit set

- EP008 final image and metadata links: `030acf874c9c72c98d649e6f5ce6ec5ba0085e2b`
- Continuity handoffs: `51029ad5cd44c4d5b42a1ad5ad66502803e27a93`
- Source distinction: `59365d5f32f58b792acc8ef860d8a103840d1b26`
- Production packet: `c57b0b6cd122c6b9face6e5f4c4e7739dbc67e37`
- Continuous score/SFX cue plan: `a8be402924a22e9ab124d6e4c975adcad13ba64b`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
