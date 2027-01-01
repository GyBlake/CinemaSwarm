# EP001 — The Last Breath: bounded source and craft audit

**Audit date:** 2026-12-27  
**World:** `world-through-the-dust-duat`  
**Episode:** `duat-s1-e001` · Season 1 · target 75–90 seconds  
**Audit scope:** screenplay draft, source annotation, first-episode continuity handoff, and current public reference check.  
**Disposition:** REPAIR REQUIRED · NOT APPROVED

## Artifacts inspected

- `studio-ui/src/seeds/duat-script-seed-v1.js` — EP001 first-pass screenplay.
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js` — EP001 source annotation.
- `studio-ui/src/seeds/duat-continuity-seed-v1.js` — EP001 state delta and handoff.
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js` — EP001 score and SFX cue records.
- `studio-ui/src/seeds/duat-studio-seed-v1.js` — canonical world premise and historical guardrails.

## Claim-to-evidence review

| Screenplay claim or device | Evidence class | Finding | Required treatment |
|---|---|---|---|
| Ba is a distinct aspect of personhood, not a generic ghost | Scholarly interpretation supported by comparative funerary-text and material-culture study | Suitable as a cautious teaching focus; do not reduce the whole person to ba | Keep the distinction explicit and avoid defining ba as a detachable Western-style soul |
| Human-headed ba-bird figure | Material evidence: British Museum EA61884, dated 747–30 BCE in the repository annotation | Valid object-level witness for a later-period example, not a universal image or proof of the Pharaoh's unspecified period | Label as a later-period visual reference; do not use as period-neutral costume/prop evidence |
| Ba visibly rises as a luminous duplicate | Dramatic invention | No historical source establishes this exact cinematic event | Retain only as clearly fictional visualization, not documentary reconstruction |
| Henu explains that the ba can travel | Character exposition / interpretive shorthand | Too categorical if treated as a complete definition | Qualify the line; distinguish a visual storytelling convention from the historically variable concept |
| A first doorway appears after the death scene | Dramatic invention | Not a sourced universal Duat itinerary | Retain as the series' fictional threshold; later episodes must identify which textual tradition informs any specific geography |
| Physician, royal chamber, bier, and linen arrangement | Period-sensitive material culture | The Pharaoh has no assigned dynasty or date; the current combination is not period-locked | Do not finalize architecture, garment, embalming details, or ritual implements until the creator selects a coherent visual-historical frame |

## Current public references checked 2026-12-27

1. [British Museum, Hieroglyphs: unlocking ancient Egypt, large-print guide](https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum_2.pdf#page=118) — repository's cited EA61884 ba-bird object reference. Object/date-specific evidence only.
2. [Smarthistory, Ancient Egyptian mortuary texts: an introduction](https://smarthistory.org/ancient-egyptian-mortuary-texts-an-introduction/) — broad contextual account of mortuary-text traditions and their changing forms; not a primary witness for the exact dialogue.
3. [Fitzwilliam Museum, Egyptian funerary literature](https://book-of-the-dead.fitzmuseum.cam.ac.uk/explore/book-of-the-dead/funerary-literature) — distinguishes funerary spell collections from royal Books of the Underworld, including Amduat and Book of Gates.
4. [The Metropolitan Museum of Art, Amduat Papyrus of Henettawy](https://www.metmuseum.org/art/collection/search/551100) — object-level example of an Amduat manuscript, Dynasty 21, ca. 990–970 BCE; it describes twelve night-hours and the solar journey. It is not evidence for this fictional opening scene.
5. [UCL Digital Egypt, Book of the Dead](https://www.ucl.ac.uk/museums-static/digitalegypt/literature/religious/bdfront.html) — describes the Book of the Dead as a variable manuscript repertoire, with historical development from Middle Kingdom Coffin Texts; not a fixed single book.

These sources reinforce the need to distinguish material witnesses, textual corpora, scholarly interpretation, and fictional staging. They do not substitute for a specialist's review of the ba concept or a selected primary-text translation.

## Script repair instructions

1. Keep the Pharaoh's death and the ba's appearance as dramatic staging, not a claim that every Egyptian funerary tradition described the event this way.
2. Revise Henu's line from an absolute definition to a contextual explanation, e.g. “The ba is one part of you. In the stories and rites we are following, it can move beyond the body.” The final wording remains subject to specialist review.
3. Remove any implication that the ba is the entire person or a generic ghost.
4. **Repaired in the screenplay seed:** added a documented final overhead composition and set `hasFinalImage: true`. This is a script artifact change, not an illustrated storyboard or rendered shot.
5. The linked EP001 production packet already supplies sourceAnnotationId `duat-source-note-e001` and the BA-01 “Recognition and Return” mechanic, explicitly labeled modern game abstraction and not playtested. The separate game-mechanics registry also contains BA-01. **Repaired in the screenplay seed:** added explicit source-note, production-packet, and mechanic IDs and reconciled the three embedded metadata flags. The game mechanic remains a draft and is not playtested.
6. Keep the visual-historical frame unassigned. Do not generate final Pharaoh, chamber, linen, or ritual assets from this draft until the period/style lock is made.

## Continuity and audio handoff audit

- Incoming state: series genesis; death has occurred; Pharaoh is disoriented; Henu is not yet known to him.
- Outgoing state supported by current draft: ba has appeared; Henu has entered; the first threshold is visible; Pharaoh's request to return to his throne is refused.
- The linked production packet records incoming/outgoing state and reports local continuity PASS and EP001→EP002 PASS. This is an existing packet assertion, not yet an independent beat-by-beat re-performance. The seed state delta remains a concise summary. Additional fields to reconcile in the detailed ledger: exact location/realm identifier, stable time/watch convention, and Henu's knowledge boundary.
- EP002 must inherit the threshold, Henu relationship state, ba visibility, Pharaoh's disorientation, and the unresolved throne demand. No reset.
- Audio plan says a low breath-like reed tone begins. Preserve that as a motif seed, not a completed recording. The next episode must transform or answer it rather than restart the score.
- EP001 score record has no asset ID and no duration; SFX cue has no recorded asset. Both remain plan-only.

## Acceptance checklist

- [x] Exact EP001 draft inspected.
- [x] EP001 source annotation inspected.
- [x] Continuity and score/SFX records inspected.
- [x] Current public contextual sources checked.
- [x] Material evidence separated from interpretation and invention.
- [ ] Creator's visual-historical period lock.
- [ ] Specialist review of ba wording and selected primary-text witness.
- [ ] Script repair and metadata reconciliation.
- [ ] Final image and explicit gameplay mechanic.
- [ ] Independently re-perform adjacent EP001→EP002 continuity audit against both screenplay drafts and packet handoff.
- [ ] Recorded score/SFX assets and audio handoff validation.

## Additional repository integrity finding

The screenplay records cite `seeds/through-the-dust-duat/opening-five-scripts.md` as their source path, but the corresponding expected path under `studio-ui/src/` returned NOT_FOUND in the inspected branch. The production packet source prose is embedded in the JS module, but the original Markdown source file was not located. Treat this as a source-of-truth traceability defect; do not assume the generated seed is the only canonical copy. Recover or explicitly supersede the missing source document before broad script regeneration.

**Gate result:** EP001's bounded script/metadata and EP001→EP002 handoff repair passed repository-level checks. Historical review, period lock, playtesting, art approval, and media production remain open. This audit is repository documentation, not a generated asset, playable master, or published episode.
