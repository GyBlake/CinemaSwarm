# EP002 — Who Is Still Here?: bounded source and continuity audit

**Audit date:** 2026-12-27  
**Episode:** `duat-s1-e002` · Season 1 · target 70–90 seconds  
**Disposition:** SCRIPT-SEED REPAIR VERIFIED · NOT APPROVED

## Artifacts inspected

- `duat-script-seed-v1.js` EP002 record.
- `duat-script-source-annotations-001-150.js` EP002 source annotation.
- `duat-production-packet-002-v1.js` and `duat-game-mechanics-001-150.js` (REN-01).
- `duat-continuity-seed-v1.js` EP002 state delta.
- EP003 screenplay and production packet for the outgoing handoff.

## Historical claim boundary

**Supported learning focus:** `ren` means “name.” Scholarship describes the personal name as important to identity, social recognition and remembrance, including after death. Günter Vittmann's UCLA Encyclopedia of Egyptology article is a scholarly overview, not an ancient primary text.

- [Günter Vittmann, “Personal Names: Function and Significance,” UCLA Encyclopedia of Egyptology (2013)](https://escholarship.org/uc/item/7t12z11t)
- [Smarthistory, “Ancient Egyptian mortuary texts: an introduction”](https://smarthistory.org/ancient-egyptian-mortuary-texts-an-introduction/)

**Dramatic invention:** The damaged cartouche, gatekeeper's demand, partial syllable, family-memory montage, and idea that this particular gate responds to a name are fictional game/story devices. The packet's REN-01 mechanic correctly labels the gate test as dramatic invention and states that ren is not merely a password. No primary composition is assigned as the source for this gate scene.

**Repair made:** The on-screen learning line was revised to distinguish the lexical meaning “name” from the broader contextual significance of names in Egyptian identity and remembrance. A final image now holds on the incomplete second sign and closed inner gate. The screenplay seed links to `duat-source-note-e002`, `duat-production-packet-e002-v1`, and `REN-01`.

## Continuity re-performance: EP001 → EP002 → EP003

- EP001's revealed doorway is the entrance into the Threshold Hall.
- EP002 opens beyond that entrance and introduces a separate black-stone inner gate. It does not treat the two doors as the same object.
- Henu and the rolled papyrus carry forward.
- The ba can remain off-screen without being erased or converted into a separate summon.
- Pharaoh's personal name remains unrecovered; no name, dynasty or reign is invented.
- EP002 ends with the inner gate closed and a partial memory/sign. EP003's embalming-house sequence is explicitly a liminal cross-cut to the living body's preparation, not a physical return through the gate.

**Result:** Structural handoff checks pass against the two screenplay drafts and production packets. The continuity seed was updated with the dated re-performance record. Canon/historical review remains UNMEASURED.

## Artifact checks after commit

- EP002 `hasFinalImage=true`; final-image text present.
- EP002 source annotation ID resolves to an existing record.
- EP002 production packet ID resolves to an existing packet.
- EP002 game mechanic ID REN-01 resolves to the mechanics registry and packet.
- EP002 remains `first-pass-unapproved-draft`.
- Packet reports zero generated media and zero rendered media.
- EP002→EP003 handoff remains coherent.
- Re-fetched updated screenplay, annotation, and continuity files after writes.

## Open defects and gates

- The expected source path `seeds/through-the-dust-duat/opening-five-scripts.md` is not present at the corresponding `studio-ui/src/` path in the inspected branch. The original Markdown source must be recovered or explicitly superseded with provenance; the generated JS seed must not silently become an unexamined source of truth.
- Specialist historical review is outstanding.
- The period/visual frame remains unassigned.
- REN-01 is not playtested.
- Storyboard panels are textual plans, not illustrated boards.
- No approved/generated assets, recorded audio, rendered master, or published episode is established.

**Gate result:** EP002 seed repair and structural handoff audit pass at repository level. The episode is not approved and is not a completed production master.
