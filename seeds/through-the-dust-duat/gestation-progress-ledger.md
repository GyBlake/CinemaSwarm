# Through the Dust — Gestation Progress & Verification Ledger

**Target branch:** `world/through-the-dust-duat-150ep-20261218`  
**Production contract:** 150 episodes · 3 seasons × 50 · 1–2 minutes each.  
**Evidence rule:** repository documents are not generated assets; generated assets are not playable rendered masters; rendered masters are not published episodes.

## Run record — 2026-12-20

### Work unit: Afrocentric visual canon correction

**Changed**
- `seeds/through-the-dust-duat/character-model-sheets.md`: added Ta-Merry Kemet character canon and anti-whitewashing controls.
- `seeds/through-the-dust-duat/visual-direction-bible.md`: added Afrocentric direction, separate royal-reference protocol, and visual QA controls.
- `seeds/through-the-dust-duat/gestation-progress-ledger.md`: created this progress and verification record.

**Acceptance audit**
- [x] Target branch exists and was explicitly checked.
- [x] Existing target-branch character and visual bibles were fetched before edits.
- [x] Afrocentric Ta-Merry Kemet direction recorded.
- [x] Tutankhamun, Taharqa, and Queen Tiye kept as distinct historical reference contexts.
- [x] Fictional Pharaoh distinguished from historical individuals.
- [x] No claim that a generated character sheet, asset, render, or episode has been completed.
- [ ] Museum/object-level references and source citations attached to chosen visual references.
- [ ] Updated character concept art generated and reviewed.
- [ ] Final character model approved.

**Phase status:** creative-direction correction recorded; visual asset gate remains OPEN.

## Production gate ledger

| Gate | Status | Evidence / next dependency |
|---|---|---|
| World genesis | IN PROGRESS | Existing season and environment bibles; consolidate canon and source register |
| Season architecture | DRAFT | Existing 3 × 50 architecture; audit against all 150 scripts |
| Scripts 001–150 | UNVERIFIED | Locate and count complete script artifacts; validate duration and continuity |
| Storyboards | NOT VERIFIED | No storyboard artifact audit performed in this work unit |
| Audio / evolving music | NOT VERIFIED | Continuous evolving score specification and stems/master evidence required |
| Generated visual assets | NOT VERIFIED | Current text specs are not image assets |
| Rendering / editing | NOT VERIFIED | No playable rendered masters verified |
| Continuity | PARTIAL | Character and visual constraints recorded; episode-state audit remains |
| Historical / narrative / visual / technical QA | OPEN | Source-level and rendered-media evidence required |
| Delivery / archive | NOT VERIFIED | No complete 150-episode archive manifest verified |

## Next eligible work
1. Inventory the target branch's episode scripts and all existing ledgers; count exact artifacts without assuming filenames.
2. Verify 150 unique episode IDs, 3 season boundaries, script completeness, and 1–2 minute runtime estimates.
3. Build/fix episode-level continuity and source-annotation ledgers before downstream storyboards.
4. Preserve the Afrocentric visual canon in every character and asset prompt.
5. Do not mark production complete without playable masters, QA evidence, and a verified archive.


### Work unit: episode architecture audit + EP001 screenplay

**Repository evidence inspected**
- `seeds/through-the-dust-duat/world-index.json` declares 150 episodes, 3 seasons, 50 episodes per season, and 1–2 minute duration.
- `seeds/through-the-dust-duat/season-architecture.md` contains exactly 150 unique episode IDs (001–150), with no missing IDs. Its roster is an outline/learning-beat index, not 150 full screenplays.
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js` contains 150 unique source-annotation records. These are research/provenance records, not screenplay files.
- `seeds/through-the-dust-duat/script-source-annotations-001-020.md` supplies the EP001 evidence boundary: British Museum EA61884 is a later-period ba-bird witness; the visible ba and physician scene are dramatic invention.
- Candidate screenplay paths were checked; no separate EP001 screenplay existed at the tested paths before this work unit. This is not a claim that every possible path was exhaustively enumerated.

**Changed**
- `seeds/through-the-dust-duat/season-architecture.md`: differentiated EP150's title from EP149 while preserving the 150-ID roster.
- `seeds/through-the-dust-duat/scripts/season-1/EP001-the-last-breath.md`: created the first 90-second screenplay draft with evidence/interpretation/invention separation, continuity state, audio cue, and acceptance checklist.
- This ledger updated with the measured inventory and remaining gates.

**Acceptance audit**
- [x] 150 unique IDs, EP001–EP150, no gaps.
- [x] 3-season map and 1–2 minute contract present in world index.
- [x] EP149/EP150 duplicate title corrected at architecture level.
- [x] EP001 screenplay draft exists and targets 90 seconds.
- [x] EP001 historical witness and dramatic invention explicitly distinguished.
- [x] EP001 applies Afrocentric Ta-Merry Kemet direction.
- [ ] 150 screenplay drafts exist: currently only EP001 created in this work unit; full script gate remains OPEN.
- [ ] Episode-by-episode duration and continuity audit.
- [ ] Storyboards, media assets, audio, renders, publication and archive remain unverified.

**Phase status:** episode architecture inventory PASS for count/season contract; screenplay production IN PROGRESS (1/150 drafted, not yet QA-approved).


### Work unit: EP001 audit and EP002 screenplay

**Pre-edit audit**
- Re-fetched EP001, architecture, ledger and EP001–020 source annotations from the target branch.
- EP001 contains a duration, evidence witness, acceptance checklist and continuity/audio notes.
- EP149 and EP150 now have distinct titles.
- EP002 annotation explicitly says its gate test lacks a named primary-text witness and must remain dramatic invention.

**Changed**
- `seeds/through-the-dust-duat/scripts/season-1/EP002-who-is-still-here.md`: created an 85-second screenplay draft.
- EP002 explicitly treats the gatekeeper mechanism as fictional, retains the unresolved score motif, keeps Henu voice-only, and preserves the blank cartouche/name lock.

**Acceptance audit**
- [x] EP002 source annotation inspected before drafting.
- [x] EP002 targets 85 seconds.
- [x] Gate/password mechanism explicitly labeled dramatic invention.
- [x] No fabricated ancient quotation.
- [x] Afrocentric visual canon and canon isolation carried forward.
- [x] EP001 state inherited: Henu voice-only; incomplete papyrus line; ba ahead; name withheld; threshold unopened.
- [ ] Screenplay specialist review and storyboards.
- [ ] Media, render, publication and archive gates remain open.

**Phase status:** screenplay drafts 2/150; no screenplay has yet been rendered or published.


### Work unit: EP002 audit and EP003 screenplay

**Pre-edit audit**
- Re-fetched EP001, EP002, EP001–020 source annotations and progress ledger from the target branch.
- EP002 passed its local checks: 85-second target, invented gate mechanism labeled, Henu voice-only continuity retained.
- EP003 source annotation identifies three distinct New Kingdom material witnesses; the screenplay keeps them separate and does not merge them into one workshop reconstruction.

**Changed**
- `seeds/through-the-dust-duat/scripts/season-1/EP003-the-house-of-the-body.md`: created a 95-second screenplay draft.
- Script uses respectful, non-graphic staging; it avoids prescribing a universal embalming procedure and carries forward the evolving score.

**Acceptance audit**
- [x] EP003 annotation inspected before drafting.
- [x] EP003 targets 95 seconds.
- [x] Three material witnesses remain distinct by object and context.
- [x] Interpretive claim and dramatic invention are separated.
- [x] No invented quotation or procedural instruction.
- [x] Afrocentric visual direction and canon isolation carried forward.
- [x] EP001–EP002 continuity and unresolved score motif inherited.
- [ ] Screenplay specialist/historical review and storyboard.
- [ ] Assets, audio, render, publication and archive remain open.

**Phase status:** screenplay drafts 3/150; none are rendered or published.


## Run record — 2026-12-21 · EP012 production packet and Amduat boundary

### Pre-edit evidence
- Verified target branch head and repository tree before edits.
- Inspected EP011 production packet, EP012 slate entry, EP012 source annotation, existing EP012 storyboard, audio cue map, Season I state ledger, and current progress/continuity records.
- EP012 is titled **The Hidden Chamber**, target 75–90 seconds. Its annotation cites the Met's Amduat papyri of Djedmutesankh and Henettawy as specific material witnesses; it does not authorize copying an unspecified vignette.
- Existing storyboard implied generic painted registers and figures. The new packet and storyboard remove that unsupported visual specificity.

### Changed
- `seeds/through-the-dust-duat/episode-production-packet-012.md`: added a complete draft production packet with source boundary, DUAT-GM-012 Parallel Passage, five-shot direction, assets, audio continuity, state deltas and acceptance gates.
- `seeds/through-the-dust-duat/storyboard-packet-011-015.md`: revised EP012's five shots to keep the Pharaoh's boat separate from the distant solar path and avoid unverified figures/registers.

### Acceptance audit
- [x] EP012 slate, source annotation and existing storyboard inspected before edits.
- [x] EP011→EP012 boat, Pharaoh, Henu and unresolved-name continuity carried forward.
- [x] Amduat and Book of Gates remain distinct.
- [x] Pharaoh is not identified with Ra or the solar barque.
- [x] No exact hour, deity, vignette, quotation or hieroglyph is invented.
- [x] Twelve ceiling lights are a transition cue, not twelve gates.
- [x] Continuous score evolves from the water motif; Henu's missing interval remains unresolved.
- [x] Packet explicitly distinguishes planning documents from generated assets, recorded audio and rendered media.
- [ ] EP012→EP013 handoff audit after EP013 packet review.
- [ ] Specialist historical/canon review, playtest, art approval and media generation.

**Phase status:** EP012 production packet and storyboard direction committed as draft planning artifacts. No new generated media, recorded audio or rendered master.
**Next eligible dependency:** inspect EP013's source annotation and slate; produce the twelve-division packet without conflating Amduat hours with Book of Gates divisions.

## Run record — 2026-12-21 · EP013 twelve-division packet

### Pre-edit evidence
- Re-verified the active branch after EP012 commits.
- Inspected EP013's source annotation, episode slate, existing storyboard and EP012 production packet.
- Source annotation states that the Amduat has twelve hours/divisions and that the Book of Gates is a distinct composition with its own arrangement. It explicitly warns against merging their names, iconography and sequence.
- Existing storyboard phrase “their distinct twelve-part structures” was too broad and risked implying the same count for the Book of Gates.

### Changed
- `seeds/through-the-dust-duat/episode-production-packet-013.md`: added DUAT-GM-013 Twelve Markers, One Source; five-shot visual direction; source boundary; audio continuity; asset plan; state handoff and acceptance table.
- `seeds/through-the-dust-duat/storyboard-packet-011-015.md`: corrected EP013 comparison shot so only the Amduat light sequence is numbered; Book of Gates remains a separate, unnumbered reference.

### Acceptance audit
- [x] EP013 source annotation, slate, storyboard and EP012 packet inspected before edits.
- [x] Twelve-hour framework attached specifically to the Amduat.
- [x] No twelve-gate claim or shared count imposed on Book of Gates.
- [x] No hour names, guardian names, ancient quotation or unsupported iconography invented.
- [x] EP012's twelve-light hook and Pharaoh/solar-path distinction carried forward.
- [x] Henu's missing line/interval and Pharaoh's incomplete cartouche preserved.
- [x] Audio plan evolves the existing water/solar motifs rather than resetting the score.
- [ ] EP013→EP014 handoff audit pending EP014 packet.
- [ ] Specialist review, playtest, art approval and media generation remain open.

**Phase status:** EP013 production packet and corrected storyboard committed as draft planning artifacts. No new generated asset, audio recording, playable master or published episode.
**Next eligible dependency:** inspect EP014's source annotation and existing storyboard; develop the First Watch packet with the solar journey clearly parallel to, not identical with, Pharaoh's passage.

## Run record — 2026-12-21 · EP014 First Watch packet

### Pre-edit evidence
- Inspected EP014's source annotation, storyboard, audio cue map and EP013 production packet.
- The source annotation classifies the episode's “watch” and exact timing as dramatic invention; the Amduat's twelve hours remain composition-specific.
- Existing storyboard's ferryman blocking the bow could imply a new visible cast member. Revised staging keeps the pole off-frame.

### Changed
- `seeds/through-the-dust-duat/episode-production-packet-014.md`: added DUAT-GM-014 Observe, Do Not Occupy; source boundary; five-shot direction; asset dependencies; evolving score and continuity gates.
- `seeds/through-the-dust-duat/storyboard-packet-011-015.md`: revised EP014 to keep solar path distant, pole contact off-frame, and “watch” explicitly dramatic pacing.

### Acceptance audit
- [x] EP014 source annotation, storyboard, audio cue map and EP013 packet inspected before edits.
- [x] Solar journey remains parallel to Pharaoh's passage.
- [x] Pharaoh is not identified as Ra or a solar crew member.
- [x] “Watch” is not claimed as universal ancient timekeeping.
- [x] No new visible ferryman, named crew, deity or unsupported vessel details introduced.
- [x] Henu's unresolved interval and identity continuity preserved.
- [x] Existing water/solar score develops without reset.
- [ ] EP014→EP015 handoff audit pending EP015 packet.
- [ ] Specialist review, playtest, art approval and media generation remain open.

**Phase status:** EP014 packet and storyboard correction committed as draft planning artifacts. No generated asset, recorded audio, playable render or published episode.
**Next eligible dependency:** inspect EP015 source annotation and storyboard; specify fictional crew roles only as original characters, without borrowing attested divine identities.


## Run record — 2026-12-21 · EP015 Names of the Crew packet

### Pre-edit evidence
- Inspected EP015's source annotation, canon registry, existing storyboard and EP014 packet.
- The source annotation classifies the crew and exact roles/names as dramatic invention; no ancient crew roster is asserted.
- The canon registry locks Pharaoh and Henu identities but does not yet establish recurring solar-crew proper names or approved character designs.

### Changed
- `seeds/through-the-dust-duat/episode-production-packet-015.md`: added DUAT-GM-015 Role Before Name, five-shot direction, source boundary, provisional role labels, audio continuity and explicit state audit.
- `seeds/through-the-dust-duat/storyboard-packet-011-015.md`: revised EP015 to use three unnamed original attendant silhouettes and provisional functional labels only.

### Acceptance audit
- [x] EP015 source annotation, canon registry, storyboard and EP014 packet inspected before edits.
- [x] Fictional crew is explicitly separated from attested deities, gatekeepers and deceased persons.
- [x] Provisional labels are not presented as ancient titles or proper names.
- [x] No proper names, powers, biographies or final designs are silently canonized.
- [x] Pharaoh remains separate from the solar crew; Henu and Pharaoh unresolved-name states persist.
- [x] Three rhythmic figures develop and return to the existing water motif.
- [ ] EP015→EP016 handoff audit pending EP016 packet.
- [ ] Creator approval for recurring crew proper names/designs remains an explicit future gate if those are to be locked.
- [ ] Specialist review, playtest, art approval and media generation remain open.

**Phase status:** EP015 packet and storyboard correction committed as draft planning artifacts. No generated asset, recorded audio, playable render or published episode.
**Next eligible dependency:** inspect EP016's source annotation and storyboard; distinguish documented boat models from the invented memory-bearing oar.


## Run record — 2026-12-21 · EP016 The Oar That Remembers packet

### Pre-edit evidence
- Inspected EP016's source annotation, slate, storyboard and EP015 packet before editing.
- The source annotation cites two distinct Met boat-model objects: a Middle Kingdom model sailing boat transporting a mummy (32.1.124a) and a model solar boat of Imhotep (14.3.22).
- The annotation explicitly classifies the memory-bearing oar and its behavior as dramatic invention. The prior storyboard's “carved oar” wording was narrowed to avoid implying a specific historical artifact.

### Changed
- `seeds/through-the-dust-duat/episode-production-packet-016.md`: added DUAT-GM-016 Consequence in the Grain, evidence boundaries, five-shot direction, asset dependencies, audio continuity and state audit.
- `seeds/through-the-dust-duat/storyboard-packet-016-020.md`: revised EP016 staging to keep the oar fictional, avoid showing an unapproved farmer identity, and preserve the unresolved restitution.

### Acceptance audit
- [x] EP016 source annotation, slate, storyboard and EP015 packet inspected before edits.
- [x] Two museum boat models remain distinct material witnesses.
- [x] Memory-bearing oar and its mechanic explicitly labeled dramatic invention.
- [x] Farmer's confiscated plough and failed provision promise carried forward; restitution not completed.
- [x] No new farmer face/name/biography or new recurring cast introduced.
- [x] Pharaoh's crown/sword and tracked provisions do not reset.
- [x] Existing farmer-memory and Henu motifs evolve without score reset.
- [ ] EP016→EP017 handoff audit pending EP017 packet.
- [ ] Specialist review, playtest, art approval and media generation remain open.

**Phase status:** EP016 packet and storyboard correction committed as draft planning artifacts. No generated asset, recorded audio, playable render or published episode.
**Next eligible dependency:** inspect EP017's source annotation and storyboard; preserve the sound-erasing sand as dramatic invention and make the silence mechanic fair and legible.


## Run record — 2026-12-23 · EP004–EP006 screenplay tranche

### Pre-edit repository audit
- Inspected the target branch head and recursive Git tree before editing.
- Direct tree enumeration found exactly three standalone screenplay files in `scripts/season-1`: EP001, EP002 and EP003. The production packets for later episodes are planning artifacts, not substitutes for full screenplays.
- Inspected the canonical EP004–EP006 source annotations, EP001–005 storyboard packet, season architecture, music score bible and episode audio cue map.
- EP004 source annotation separates UCL Digital Egypt's Book of the Dead Chapter 23 text witness from the Met tomb-chapel visual witness. No ritual wording was quoted.
- EP005 source annotation keeps British Museum EA61884 ba-bird imagery distinct from scholarship on offerings and ka.
- EP006 source annotation does not assign a primary-text witness to the literal gate test; the password mechanic therefore remains explicitly fictional.

### Changed
- `scripts/season-1/EP004-the-mouth-opens.md`: 90-second screenplay draft.
- `scripts/season-1/EP005-the-two-companions.md`: 95-second screenplay draft.
- `scripts/season-1/EP006-a-name-is-a-door.md`: 90-second screenplay draft.
- This ledger and the production progress log updated to reconcile the measured script inventory.

### Acceptance audit
- [x] All three source annotations inspected before drafting.
- [x] All three drafts target 1–2 minutes.
- [x] EP004 does not quote an ancient formula or identify an unsupported ritual implement.
- [x] EP005 distinguishes ba and ka and labels personifications as teaching metaphors.
- [x] EP006 labels the literal password gate and abstract symbols as dramatic invention.
- [x] Personal name remains withheld; Henu's missing papyrus interval remains unresolved.
- [x] Afrocentric Ta-Merry Kemet visual direction and world canon isolation are preserved.
- [x] Score motifs are inherited and evolved; no audio master is claimed.
- [x] Recursive tree re-audit confirms six standalone screenplay files, EP001–EP006, with no gaps in that range.
- [ ] Screenplay specialist review.
- [ ] EP007–EP150 full screenplay drafts.
- [ ] Storyboard illustration, generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 6/150. This direct file inventory supersedes any earlier summary that described 150 full scripts as complete; episode slates, source annotations, cue sheets and production packets are not full screenplay files.


## Run record — 2026-12-23 · EP007 screenplay and continuity repair

### Pre-edit evidence
- Inspected EP007's canonical source annotation, storyboard packet 006–010, EP006 screenplay, and Season I state ledger.
- EP007's road and memory-footprint mechanic are explicitly DRAMATIC INVENTION; no historical route or universal Duat map is supported.
- Audit found the EP006 screenplay, storyboard and state ledger disagreed: the screenplay had no guardian or daughter voice, while the storyboard/state ledger implied both. The storyboard and state ledger were repaired to match the screenplay before advancing.

### Changed
- `scripts/season-1/EP007-the-dust-road.md`: created a 90-second screenplay draft.
- `storyboard-packet-006-010.md`: aligned EP006 shots and continuity to the screenplay; removed unsupported guardian/daughter staging.
- `season-1-state-ledger.md`: reconciled EP004–EP006 sound, character and next-hook states with the actual screenplay drafts.
- `episode-production-packet-017.md`: corrected the evidence note after locating the canonical EP017 annotation in `script-source-annotations-001-020.md`; the sound-erasing sand remains explicitly fictional.
- This ledger and the progress log updated.

### Acceptance audit
- [x] EP007 source annotation and storyboard inspected before drafting.
- [x] EP007 road/footprint mechanic is labeled dramatic invention.
- [x] No ancient place-name or fixed Duat route is invented.
- [x] Farmer/granary injustice is seeded as unresolved memory, not asserted as established fact.
- [x] Boatman remains off-screen until EP008.
- [x] EP006 storyboard and state ledger now match the EP006 screenplay.
- [x] EP017 canonical source annotation located and packet provenance corrected.
- [x] Recursive tree re-audit confirms seven standalone screenplay files EP001–EP007.
- [ ] EP008–EP150 screenplay drafts.
- [ ] Specialist review, storyboard illustration, generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 7/150. No generated asset, recorded audio, playable rendered master or published episode is claimed.
**Next sequential dependency:** inspect EP008's source annotation and existing storyboard, then draft The First Ferryman while distinguishing the Met's funerary boat model from solar-barque compositions.


## Run record — 2026-12-23 · EP008–EP009 screenplay tranche

### Pre-edit evidence
- Inspected EP008–EP009 source annotations, storyboard packet 006–010, EP007 screenplay and canonical audio cue map.
- EP008 annotation cites the Met's Middle Kingdom model sailing boat transporting a mummy (32.1.124a, ca. 1900–1885 BCE). It is a funerary bark model, not the Amduat solar barque. The separate Met model solar boat of Imhotep (14.3.22) remains a distinct object.
- EP009 annotation cites the Met Amduat papyri of Djedmutesankh and Henettawy. The script identifies the Amduat's twelve-hour solar journey without making the Pharaoh's fictional boat part of that solar barque.

### Changed
- `scripts/season-1/EP008-the-first-ferryman.md`: 90-second screenplay draft.
- `scripts/season-1/EP009-the-river-beneath-the-river.md`: 90-second screenplay draft.
- `season-1-state-ledger.md`: appended explicit EP004–EP009 scene-level continuity reconciliation.
- This ledger and progress log updated.

### Acceptance audit
- [x] EP008 and EP009 source annotations and storyboard entries inspected before drafting.
- [x] EP008 keeps the Met funerary bark model distinct from the separate solar-boat object and the Amduat solar barque.
- [x] Ferryman, route, bargain and provision bundle are labeled dramatic invention.
- [x] Gold remains with Pharaoh; the separate EP008 loaf is shared and consumed; EP005 offerings are not moved.
- [x] Farmer/granary memory remains unresolved.
- [x] EP009 identifies the Amduat as a specific composition and keeps Pharaoh's route separate from Ra's solar journey.
- [x] Double river is labeled visual metaphor; no universal Duat map is asserted.
- [x] Recursive tree re-audit confirms nine standalone screenplay files, EP001–EP009.
- [ ] EP010–EP150 screenplay drafts and specialist review.
- [ ] Illustrated boards, generated assets, recorded audio, playable masters, publication and archive remain open.

**Phase status:** standalone screenplay drafts 9/150. No generated assets, recorded audio, playable rendered masters or published episodes are claimed.
**Next sequential dependency:** EP010 Henu the Scribe. Preserve Henu's already-established presence; this episode deepens his scribe role and the missing papyrus line rather than introducing him as a new character.


## Run record — 2026-12-23 · EP010 Henu screenplay

### Pre-edit evidence
- Inspected the canonical EP010 source annotation, storyboard packet 006–010, current EP009 screenplay and Season I state ledger.
- Canon annotation classifies Henu as a fictional deceased lector-priest, not an attested historical person or deity. His biography, dialogue and exact knowledge are dramatic invention.
- Existing storyboard treated “Remember” as a word appearing on papyrus. That could imply fabricated ancient writing, so the storyboard was revised to make it spoken dialogue and keep the papyrus line visibly blank.

### Changed
- `scripts/season-1/EP010-henu-the-scribe.md`: 95-second screenplay draft.
- `storyboard-packet-006-010.md`: aligned EP010 to the screenplay and removed implied fabricated papyrus text.
- `season-1-state-ledger.md`: recorded Henu/papyrus canon and the separate unresolved-name/blank-line states.
- This ledger and progress log updated.

### Acceptance audit
- [x] Henu remains present from EP001; no new-character introduction.
- [x] Henu's fictional status is explicit.
- [x] Papyrus is a fictional prop, not evidence for Henu's historical existence.
- [x] No fabricated ancient quotation or pseudo-hieroglyph is shown.
- [x] Pharaoh's personal name and Henu's missing line remain distinct.
- [x] EP008–EP009 boat, provision, gold and memory states persist.
- [x] Recursive tree re-audit confirms ten standalone screenplay files, EP001–EP010.
- [ ] EP011–EP150 screenplay drafts and specialist review.
- [ ] Storyboard illustration, generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 10/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP011 Not One Underworld. Keep Pyramid Texts, Coffin Texts, Book of the Dead, Amduat and Book of Gates distinct; avoid a single timeless itinerary.


## Run record — 2026-12-23 · EP011 Not One Underworld screenplay

### Pre-edit evidence
- Inspected the canonical EP011 source annotation, storyboard packet 011–015, EP010 screenplay and current Season I state ledger.
- Annotation classifies the learning claim as scholarly interpretation and points to Smarthistory and the project source matrix. It requires named corpora in later scenes and prohibits a single timeless underworld text.

### Changed
- `scripts/season-1/EP011-not-one-underworld.md`: 90-second screenplay draft.
- `season-1-state-ledger.md`: recorded the distinct-corpus teaching beat and continuing state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Pyramid Texts, Coffin Texts, Book of the Dead, Amduat and Book of Gates are distinguished.
- [x] Amduat and Book of Gates are not merged.
- [x] Pharaoh's fictional route is not presented as an ancient source itinerary.
- [x] No ancient quotation, hieroglyph or specific vignette is fabricated.
- [x] Henu's fictional status and incomplete papyrus persist.
- [x] Boat, ferryman, gold and farmer-memory continuity persist.
- [x] Recursive tree audit confirms eleven standalone screenplay files, EP001–EP011.
- [ ] EP012–EP150 screenplay drafts and specialist review.
- [ ] Storyboard illustration, generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 11/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP012 The Hidden Chamber. Reconcile its source-specific Amduat references with the existing production packet and ensure no unsupported scene is copied from either papyrus.


## Run record — 2026-12-23 · EP012 The Hidden Chamber screenplay

### Pre-edit evidence
- Inspected the canonical EP012 source annotation, production packet, storyboard packet 011–015, EP011 screenplay and Season I state ledger.
- The annotation cites specific Met Amduat papyri and requires exact hour/vignette provenance if any scene is adapted. The existing packet explicitly treats the chamber as composite and keeps Pharaoh's route separate from the solar journey.

### Changed
- `scripts/season-1/EP012-the-hidden-chamber.md`: 90-second screenplay draft.
- `season-1-state-ledger.md`: recorded the separate boat/solar paths and the twelve-light transition boundary.
- This ledger and progress log updated.

### Acceptance audit
- [x] Amduat source boundary and production packet inspected before drafting.
- [x] No precise hour, deity, guardian or vignette copied.
- [x] Pharaoh's boat is not equated with Ra's solar barque.
- [x] Twelve lights are not called twelve gates.
- [x] Henu and all unresolved state threads persist.
- [x] Recursive tree audit confirms twelve standalone screenplay files, EP001–EP012.
- [ ] EP013–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable masters, publication and archive remain open.

**Phase status:** standalone screenplay drafts 12/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP013 Twelve Divisions. Keep the Amduat's twelve hours distinct from the Book of Gates' own structure and terminology.


## Run record — 2026-12-23 · EP013 Twelve Divisions screenplay

### Pre-edit evidence
- Inspected the EP013 source annotation, production packet, storyboard packet 011–015, EP012 screenplay and current Season I state ledger.
- The production packet assigns twelve lights to the Amduat's twelve-hour framework and explicitly keeps the Book of Gates separate. It prohibits calling the lights twelve gates or inventing hour-specific figures.

### Changed
- `scripts/season-1/EP013-twelve-divisions.md`: 90-second screenplay draft.
- `season-1-state-ledger.md`: recorded the Amduat-specific count and separate composition state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Twelve-hour framework attached specifically to the Amduat.
- [x] Book of Gates remains a distinct composition and is not assigned Amduat labels.
- [x] No specific hour, guardian, deity or vignette is invented.
- [x] Twelve lights are not called twelve gates.
- [x] Pharaoh's route remains distinct from the solar journey.
- [x] Recursive tree audit confirms thirteen standalone screenplay files, EP001–EP013.
- [ ] EP014–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable masters, publication and archive remain open.

**Phase status:** standalone screenplay drafts 13/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP014 The First Watch. Keep “watch” as the series' narrative pacing device, not an asserted universal ancient timekeeping system.


## Run record — 2026-12-23 · EP014 The First Watch screenplay

### Pre-edit evidence
- Inspected the EP014 source annotation, production packet, EP013 screenplay and current Season I state ledger.
- Annotation and packet classify “watch” and exact timing as dramatic invention; the Amduat's twelve hours remain composition-specific.

### Changed
- `scripts/season-1/EP014-the-first-watch.md`: 85-second screenplay draft.
- `season-1-state-ledger.md`: recorded the parallel solar strand and pacing boundary.
- This ledger and progress log updated.

### Acceptance audit
- [x] “Watch” is not presented as universal ancient timekeeping.
- [x] Pharaoh's boat remains separate from the solar light/barque.
- [x] Pharaoh is not identified as Ra or a solar crew member.
- [x] No unsupported deity, named crew member or specific hour is introduced.
- [x] Recursive tree audit confirms fourteen standalone screenplay files, EP001–EP014.
- [ ] EP015–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable masters, publication and archive remain open.

**Phase status:** standalone screenplay drafts 14/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP015 Names of the Crew. Keep the crew fictional and unnamed/provisional until creator approval; do not borrow identities from attested deities or funerary figures.


## Run record — 2026-12-23 · EP015 Names of the Crew screenplay

### Pre-edit evidence
- Inspected the EP015 source annotation, production packet, storyboard packet 011–015, EP014 screenplay and current Season I state ledger.
- Annotation classifies crew names and roles as dramatic invention and prohibits borrowing identities from attested deities, gatekeepers or deceased persons. The packet leaves proper names and final designs unassigned pending creator approval.

### Changed
- `scripts/season-1/EP015-names-of-the-crew.md`: 90-second screenplay draft.
- `season-1-state-ledger.md`: recorded the third-craft encounter, provisional roles and unresolved naming state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Three attendants are original fictional characters.
- [x] Their craft is separate from Pharaoh's boat and the distant solar light.
- [x] Role labels are provisional descriptions, not ancient titles or proper names.
- [x] No deity, gatekeeper or historical deceased person is borrowed.
- [x] No resource is acquired or consumed.
- [x] Creator approval remains required for future names/designs.
- [x] Recursive tree audit confirms fifteen standalone screenplay files, EP001–EP015.
- [ ] EP016–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable masters, publication and archive remain open.

**Phase status:** standalone screenplay drafts 15/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP016 The Oar That Remembers. Keep the oar's memory behavior fictional and distinguish material boat-model evidence from solar-barque imagery.


## Run record — 2026-12-23 · EP016 The Oar That Remembers screenplay and continuity repair

### Pre-edit evidence
- Inspected the EP016 source annotation, production packet, storyboard packet 016–020, EP015 screenplay, EP007 screenplay and Season I state ledger.
- The EP016 packet/storyboard claimed a confiscated plough and failed provision promise, but EP007's actual screenplay established an empty granary, measuring vessel, waiting workers and an unverified stores report. The mismatch was corrected rather than silently canonized.

### Changed
- `scripts/season-1/EP016-the-oar-that-remembers.md`: 90-second screenplay draft.
- `episode-production-packet-016.md`: corrected incoming memory evidence and state flags.
- `storyboard-packet-016-020.md`: replaced unsupported plough image with established granary/measuring-vessel/workers memory.
- `season-1-state-ledger.md`: reconciled the farmer-memory thread to EP007/EP016.
- This ledger and progress log updated.

### Acceptance audit
- [x] Oar's memory behavior is explicitly dramatic invention.
- [x] Met boat models remain distinct and are not treated as a universal boat design.
- [x] EP016 memory fragments match EP007's established scene.
- [x] Unsupported plough/promise claims removed from packet, storyboard and state ledger.
- [x] Acknowledgment does not equal restitution; obligation remains unresolved.
- [x] No farmer biography or present-time encounter invented.
- [x] Recursive tree audit confirms sixteen standalone screenplay files, EP001–EP016.
- [ ] EP017–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable masters, publication and archive remain open.

**Phase status:** standalone screenplay drafts 16/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP017 The Sand That Eats Sound. Keep the sound-erasing sand entirely fictional and make the mechanic accessible without requiring audio playback.


## Run record — 2026-12-23 · EP017 The Sand That Eats Sound screenplay and mechanic alignment

### Pre-edit evidence
- Inspected EP017 canonical source annotation, production packet, storyboard 016–020, audio cue sheet, EP016 screenplay and Season I state ledger.
- The canonical annotation classifies the sound-erasing sand and rules as dramatic invention. The audio cue sheet has only a cue plan; no stem ID or recorded master is available.

### Changed
- `scripts/season-1/EP017-the-sand-that-eats-sound.md`: 90-second screenplay draft.
- `storyboard-packet-016-020.md`: replaced the conflicting daughter-name/sign sequence with the oar-mark alignment-and-stillness mechanic.
- `episode-production-packet-017.md`: corrected source-annotation status and next dependency.
- `season-1-state-ledger.md`: recorded the accessible mechanic and unresolved states.
- This ledger and progress log updated.

### Acceptance audit
- [x] Sound-erasing sand remains wholly fictional.
- [x] EP016 oar/grain mark is inherited; no new symbol or pseudo-writing is added.
- [x] Alignment-and-stillness mechanic has observable success/failure feedback.
- [x] Captions and visual ripple make the mechanic understandable without audio.
- [x] Distant doorway remains closed; no passage is implied.
- [x] Farmer obligation, Pharaoh's incomplete cartouche and Henu's missing line persist.
- [x] Recursive tree audit confirms seventeen standalone screenplay files, EP001–EP017.
- [ ] First-time-player test not run; no playable mechanic build/test harness evidence.
- [ ] Exact motif/stem mapping not verified; no recorded audio.
- [ ] EP018–EP150 screenplay drafts, specialist review, generated assets, renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 17/150. Mechanic is specified but not playtested or implemented. No media master or published episode is claimed.
**Next sequential dependency:** EP018 The First Gate. Keep any gate imagery tied to a named composition or explicitly label it a composite dramatic gate; do not merge Book of Gates and Amduat scenes.


## Run record — 2026-12-23 · EP018 The First Gate screenplay

### Pre-edit evidence
- Inspected EP018 source annotation and storyboard packet 016–020, plus EP017 screenplay and current Season I state ledger.
- Annotation requires either a named composition with an exact witness or an explicitly composite dramatic gate. No exact gate/guardian witness was assigned.

### Changed
- `scripts/season-1/EP018-the-first-gate.md`: 95-second screenplay draft.
- `storyboard-packet-016-020.md`: replaced the “formal Book of Gates passage” staging with a composite dramatic gate and explicit source-label choice.
- `season-1-state-ledger.md`: recorded that the gate remains closed and no guardian identity is assigned.
- This ledger and progress log updated.

### Acceptance audit
- [x] Gate is explicitly composite dramatic invention.
- [x] Book of Gates and Amduat are kept distinct.
- [x] No named guardian, copied vignette, ancient quotation or pseudo-hieroglyph is introduced.
- [x] Gate response does not imply passage.
- [x] EP017 tone handoff and all unresolved states persist.
- [x] Recursive tree audit confirms eighteen standalone screenplay files, EP001–EP018.
- [ ] EP019–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 18/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP019 Three Questions at the Threshold. Keep the question sequence and its answer rules as dramatic invention; do not attribute them to the Book of Gates without a specific passage.


## Run record — 2026-12-23 · EP019 Three Questions at the Threshold screenplay

### Pre-edit evidence
- Inspected EP019 source annotation, storyboard packet 016–020, EP018 screenplay and current Season I state ledger.
- Annotation classifies the three-question sequence and its rules as dramatic invention; no exact ancient source passage is assigned.

### Changed
- `scripts/season-1/EP019-three-questions-at-the-threshold.md`: 90-second screenplay draft.
- `storyboard-packet-016-020.md`: removed the unsupported guardian and loaf placement; aligned the board to the same composite gate and existing resource state.
- `season-1-state-ledger.md`: recorded the fictional puzzle, closed-gate state and no-inventory-reset rule.
- This ledger and progress log updated.

### Acceptance audit
- [x] Three-question puzzle is labeled dramatic invention.
- [x] No guardian or copied Book of Gates passage is introduced.
- [x] EP008 bread is recalled but not recreated or re-consumed.
- [x] Farmer-memory, gold, Pharaoh's name and Henu's missing line persist.
- [x] Gate response is not passage or absolution.
- [x] Recursive tree audit confirms nineteen standalone screenplay files, EP001–EP019.
- [ ] EP020–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 19/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP020 The Watchers Who Do Not Sleep. Keep watcher identities and arrangements source-specific; do not merge Amduat and Book of Gates figures.


## Run record — 2026-12-23 · EP020 The Watchers Who Do Not Sleep screenplay

### Pre-edit evidence
- Inspected EP020 source annotation, storyboard packet 016–020, EP019 screenplay and Season I state ledger.
- Annotation identifies specific Amduat and Book of Gates figure arrangements but does not assign a named watcher to this episode. It classifies the encounter's appearances/dialogue as dramatic invention.

### Changed
- `scripts/season-1/EP020-the-watchers-who-do-not-sleep.md`: 95-second screenplay draft.
- `storyboard-packet-016-020.md`: aligned EP020 to unnamed fictional silhouettes, closed-gate continuity and no vessel acquisition.
- `season-1-state-ledger.md`: recorded source-specific watcher boundary and no-passage state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Watchers remain unnamed fictional placeholders.
- [x] Amduat and Book of Gates figure arrangements remain distinct.
- [x] No copied iconography, named guardian or ancient quotation is introduced.
- [x] Pharaoh does not take the sealed vessel.
- [x] Composite gate remains closed; no passage occurs.
- [x] Recursive tree audit confirms twenty standalone screenplay files, EP001–EP020.
- [ ] EP021–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 20/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP021. Inspect its source annotation, episode slate and storyboard before drafting; preserve the EP020 water reveal and all unresolved character/obligation states.


## Run record — 2026-12-23 · EP021 A Lake of Knives screenplay

### Pre-edit evidence
- Inspected EP021 source annotation, storyboard packet 021–025, EP020 screenplay and current Season I state ledger.
- Annotation classifies the lake, blades, shoreline inscription and puzzle as unverified composite invention; no exact ancient source supports the scene.

### Changed
- `scripts/season-1/EP021-a-lake-of-knives.md`: 90-second screenplay draft.
- `storyboard-packet-021-025.md`: aligned EP021 to the closed-gate reveal, no shoreline inscription and no crossing.
- `season-1-state-ledger.md`: recorded composite lake and near-side boat state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Lake and blade field are labeled dramatic invention.
- [x] No Amduat/Book of Gates attribution or ancient inscription is made.
- [x] EP020 composite gate remains closed; lake is visible but not entered.
- [x] Ferryman remains the same unnamed fictional character.
- [x] No resource change or passage occurs.
- [x] Recursive tree audit confirms twenty-one standalone screenplay files, EP001–EP021.
- [ ] EP022–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 21/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP022 The Ferryman's Price. Reconcile the source annotation's plough/payment invention with earlier scripts before canonizing it; do not silently add a confiscated plough or surrender the gold seal.


## Run record — 2026-12-23 · EP022 The Ferryman's Price screenplay and continuity repair

### Pre-edit evidence
- Inspected EP022 source annotation, storyboard packet 021–025, EP021 screenplay and Season I state ledger.
- Annotation describes Book of the Dead 125C as context for right conduct/provision, not a ferryman toll. It also listed a plough and payment exchange as dramatic invention.
- Earlier screenplays established empty granary, measuring vessel, waiting workers and an unverified stores report; no confiscated plough. Gold seal remained with Pharaoh.

### Changed
- `scripts/season-1/EP022-the-ferrymans-price.md`: 95-second screenplay draft.
- `storyboard-packet-021-025.md`: removed unsupported plough and gold-surrender staging; gold is returned to Pharaoh.
- `script-source-annotations-021-040.md`: clarified that the current draft does not introduce a plough and retains the gold seal.
- `season-1-state-ledger.md`: recorded the no-toll, no-plough and no-surrender state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Ferryman's price is labeled dramatic invention, not ancient toll custom.
- [x] Book of the Dead 125C is not misrepresented as a ferryman source.
- [x] Farmer memory matches EP007/EP016; no plough is added.
- [x] Gold seal is returned and remains with Pharaoh.
- [x] Farmer obligation remains unresolved; no restitution or absolution.
- [x] Lake remains uncrossed; reeds are preview only.
- [x] Recursive tree audit confirms twenty-two standalone screenplay files, EP001–EP022.
- [ ] EP023–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 22/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP023 A Field Without Dawn. Treat Aaru/Field of Reeds as a source-dependent blessed landscape, not a universal next chamber or arrival.


## Run record — 2026-12-23 · EP023 A Field Without Dawn screenplay

### Pre-edit evidence
- Inspected EP023 source annotation, storyboard packet 021–025, EP022 screenplay and Season I state ledger.
- UCL Digital Egypt's Book of the Dead chapter catalogue identifies Chapter 110 with the Fields of Hetep and sailing/farming imagery. The annotation cautions that Aaru's relationship to a Duat itinerary is corpus- and period-dependent.

### Changed
- `scripts/season-1/EP023-a-field-without-dawn.md`: 85-second screenplay draft.
- `storyboard-packet-021-025.md`: aligned EP023 to a distant preview, no crossing and no copied vignette.
- `season-1-state-ledger.md`: recorded the Chapter 110 source context and uncrossed-lake state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Book of the Dead Chapter 110 is named as source context for Fields of Hetep.
- [x] Field is a glimpse, not arrival or universal next chamber.
- [x] No specific manuscript vignette or ancient quotation is copied.
- [x] Boat remains at near shore; lake remains uncrossed.
- [x] Gold, farmer obligation, Henu's line and Pharaoh's name persist.
- [x] Recursive tree audit confirms twenty-three standalone screenplay files, EP001–EP023.
- [ ] EP024–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 23/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP024 The Solar Boat. Keep any solar-vessel image source-specific and separate from Pharaoh's boat; no divine crew is appropriated.


## Run record — 2026-12-23 · EP024 The Solar Boat screenplay

### Pre-edit evidence
- Inspected EP024 source annotation, storyboard packet 021–025, EP023 screenplay and current Season I state ledger.
- Annotation cites specific Met Amduat papyri but requires an exact witness/hour before assigning vessel silhouette, crew or iconographic details. It distinguishes solar barque imagery from other funerary boat models.

### Changed
- `scripts/season-1/EP024-the-solar-boat.md`: 90-second screenplay draft.
- `storyboard-packet-021-025.md`: replaced detailed barque/crew imagery with an abstract distant vessel-shaped light; kept Pharaoh's boat separate.
- `season-1-state-ledger.md`: recorded channel-mouth and no-crossing state.
- This ledger and progress log updated.

### Acceptance audit
- [x] No detailed solar-vessel reconstruction without a selected witness/hour.
- [x] Pharaoh's boat remains separate from solar barque; no divine crew is appropriated.
- [x] Funerary boat models are not used as direct solar-barque templates.
- [x] Channel is revealed but crossing is not completed.
- [x] EP023 preview and all unresolved identity/obligation states persist.
- [x] Recursive tree audit confirms twenty-four standalone screenplay files, EP001–EP024.
- [ ] EP025–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 24/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP025 The Enemy in the Coil. Keep Apep/Apophis opposition source-aware; avoid a conventional monster duel or invented spell.


## Run record — 2026-12-23 · EP025 The Enemy in the Coil screenplay and weapon-state repair

### Pre-edit evidence
- Inspected EP025 source annotation, storyboard packet 021–025, EP024 screenplay, EP016 production packet and Season I state ledger.
- Annotation frames Apep/Apophis as a threat to solar order but does not assign the coil, boat crisis or crew action to a named spell/illustrated witness.
- Existing storyboard/ledger assumed a sword was drawn and lost, but the standalone screenplay sequence did not establish a sword. The state was corrected instead of inventing a weapon introduction.

### Changed
- `scripts/season-1/EP025-the-enemy-in-the-coil.md`: 95-second screenplay draft.
- `storyboard-packet-021-025.md`: removed sword draw/loss and solar-crew recitation; used Pharaoh, ferryman and separate fictional attendants cooperating without invented spell text.
- `episode-production-packet-016.md`: removed unsupported crown/sword state assertions from the EP016 continuity summary.
- `season-1-state-ledger.md`: removed the unsupported sword-loss state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Apep/Apophis opposition is source-aware and not a conventional boss fight.
- [x] Coil, boat crisis and cooperative response are labeled dramatic invention.
- [x] No spell wording or copied Amduat vignette is introduced.
- [x] Pharaoh's boat remains separate from solar vessel; attendants remain fictional and unnamed.
- [x] No sword is introduced or lost; unsupported prior state claim removed.
- [x] Threat remains active; no permanent victory.
- [x] Recursive tree audit confirms twenty-five standalone screenplay files, EP001–EP025.
- [ ] EP026–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 25/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP026 No Blade Can Kill Chaos. Reconcile its title/metaphor with the fact that no sword state exists; do not introduce a literal blade unless a prior scene establishes it.


## Run record — 2026-12-23 · EP026 No Blade Can Kill Chaos screenplay and state repair

### Pre-edit evidence
- Inspected EP026 source annotation, storyboard packet 026–030, EP025 screenplay and current Season I state ledger.
- Annotation frames collective protection as interpretive synthesis, not a direct spell. It listed a dropped sword, but prior screenplay audit found no sword established in EP001–025.

### Changed
- `scripts/season-1/EP026-no-blade-can-kill-chaos.md`: 90-second screenplay draft; title is metaphorical and no literal sword appears.
- `storyboard-packet-026-030.md`: removed sword sinking and solar-crew recitation; retained cooperative rowing by fictional characters.
- `script-source-annotations-021-040.md`: clarified no literal sword in the current screenplay and retained dramatic-invention boundary.
- `season-1-state-ledger.md`: recorded recurrent threat and no-weapon state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Apep/Apophis threat is recurring, not a boss kill.
- [x] Cooperative rowing is labeled modern dramatic/game invention.
- [x] No ancient spell or exact Amduat protective rite is reproduced.
- [x] No literal sword is introduced, drawn, dropped or recovered.
- [x] Fictional attendants remain distinct from solar crew.
- [x] Coil retreats temporarily but remains.
- [x] Recursive tree audit confirms twenty-six standalone screenplay files, EP001–EP026.
- [ ] EP027–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 26/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP027 The Ropes of Many Hands. Keep ropes and synchronized pull as dramatic invention; do not imply a documented Amduat episode.


## Run record — 2026-12-23 · EP027 The Ropes of Many Hands screenplay

### Pre-edit evidence
- Inspected EP027 source annotation, storyboard packet 026–030, EP026 screenplay and Season I state ledger.
- Annotation classifies rope link and timed pull as dramatic invention. The existing plan ambiguously linked Pharaoh's craft to the solar barque and referenced a silent rower.

### Changed
- `scripts/season-1/EP027-the-ropes-of-many-hands.md`: 90-second screenplay draft.
- `storyboard-packet-026-030.md`: clarified the rope connects Pharaoh's boat to the separate fictional attendant craft.
- `script-source-annotations-021-040.md`: corrected the rope endpoint and removed the unsupported silent-rower reference.
- `season-1-state-ledger.md`: recorded the three established attendant roles and separate solar strand.
- This ledger and progress log updated.

### Acceptance audit
- [x] Rope/timing mechanic is dramatic invention.
- [x] Rope links Pharaoh's boat to fictional attendant craft, not solar barque.
- [x] Only three established unnamed attendants appear; no extra NPC.
- [x] Early pull has visible feedback; synchronized pull stabilizes movement.
- [x] Apep threat remains active; solar light remains separate.
- [x] Recursive tree audit confirms twenty-seven standalone screenplay files, EP001–EP027.
- [ ] Playtest, specialist review, assets/audio/render/publication/archive remain open.

**Phase status:** standalone screenplay drafts 27/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP028 The Second Hour. Keep the Amduat's hour-specific scenes source-bound; no water-pouring figure or identity until exact manuscript/register evidence is selected.


## Run record — 2026-12-23 · EP028 The Second Hour screenplay and source repair

### Pre-edit evidence
- Inspected EP028 source annotation, storyboard packet 026–030, EP027 screenplay and current Season I state ledger.
- Annotation cited Djedmutesankh/Henettawy papyri but did not map the storyboard's water-pouring figure to a specific register.
- Fresh Met record for Usermaatre's sarcophagus fragment (04.2.539, 360–300 BCE) confirms a distinct witness preserving first, second and third Amduat hours; this supports the second-hour reference but not the unverified figure.

### Changed
- `scripts/season-1/EP028-the-second-hour.md`: 90-second screenplay draft.
- `storyboard-packet-026-030.md`: removed unverified water-pouring figure and used an abstract panel with separate source cards.
- `script-source-annotations-021-040.md`: added the Usermaatre fragment as a distinct second-hour witness and explicitly left the figure unmapped.
- `season-1-state-ledger.md`: recorded source-specific second-hour state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Second Hour is tied to the Amduat, not a generic room.
- [x] Djedmutesankh and Usermaatre witnesses are distinguished by object/date/context.
- [x] No unverified figure/register scene is copied.
- [x] Pharaoh's boat and solar strand remain separate.
- [x] Apep disruption and unresolved identity states persist.
- [x] Recursive tree audit confirms twenty-eight standalone screenplay files, EP001–EP028.
- [ ] Specialist review, generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 28/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP029. Inspect its source annotation and storyboard; maintain source-specific hour/figure boundaries and preserve Apep continuity.


## Run record — 2026-12-23 · EP029 The Names Beneath the Sand screenplay

### Pre-edit evidence
- Inspected EP029 source annotation, storyboard packet 026–030, EP028 screenplay and current Season I state ledger.
- Annotation classifies buried names as a series metaphor with no identified ancient witness; Smarthistory is broad context only.

### Changed
- `scripts/season-1/EP029-the-names-beneath-the-sand.md`: 90-second screenplay draft.
- `storyboard-packet-026-030.md`: removed readable partial names and aligned to abstract unreadable marks.
- `season-1-state-ledger.md`: recorded unknown identities and symbolic cartouche transition.
- This ledger and progress log updated.

### Acceptance audit
- [x] Buried-name mechanism is labeled dramatic invention.
- [x] No ancient names, pseudo-hieroglyphs or copied inscriptions are shown.
- [x] Farmer/workers remain unnamed; no biography is invented.
- [x] Pharaoh's personal name and Henu's missing line remain unresolved.
- [x] Cartouche outline is symbolic and contains no readable name.
- [x] Recursive tree audit confirms twenty-nine standalone screenplay files, EP001–EP029.
- [ ] EP030–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 29/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP030 The Cartouche Cracked. Explain the cartouche as a royal-name enclosure without assigning a historical king or making the cracked wall a documented magical object.


## Run record — 2026-12-23 · EP030 The Cartouche Cracked screenplay

### Pre-edit evidence
- Inspected EP030 source annotation, storyboard packet 026–030, EP029 screenplay and current Season I state ledger.
- Annotation states cartouches enclose royal names; cracked wall and magical function are fictional. Period selection and Egyptologist review are required before final design.

### Changed
- `scripts/season-1/EP030-the-cartouche-cracked.md`: 95-second screenplay draft.
- `storyboard-packet-026-030.md`: removed signs and name from the cracked enclosure; aligned reflections and light handoff to existing continuity.
- `season-1-state-ledger.md`: recorded empty symbolic cartouche and unresolved identity.
- This ledger and progress log updated.

### Acceptance audit
- [x] Cartouche function distinguished from fictional crack effect.
- [x] No royal name, historical king or pseudo-hieroglyph is invented.
- [x] Pharaoh's personal name and Henu's missing line remain unresolved.
- [x] Farmer-memory and gold state persist.
- [x] Existing fictional light tender is reused; no new character.
- [x] Recursive tree audit confirms thirty standalone screenplay files, EP001–EP030.
- [ ] Period selection/Egyptologist review and downstream media gates remain open.

**Phase status:** standalone screenplay drafts 30/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP031 The Third Hour. Do not use an unidentified procession or burden-bearing figure until an exact Amduat register/witness is selected.


## Run record — 2026-12-23 · EP031 The Third Hour screenplay

### Pre-edit evidence
- Inspected EP031 source annotation, storyboard packet 031–035, EP030 screenplay and Season I state ledger.
- Added the Met's Usermaatre sarcophagus fragment (04.2.539; 360–300 BCE) as a distinct witness preserving the first, second and third Amduat hours. The procession/burden-bearing action remains unmapped to a specific register.

### Changed
- `scripts/season-1/EP031-the-third-hour.md`: 90-second screenplay draft.
- `storyboard-packet-031-035.md`: aligned to an abstract procession and no moral classification.
- `script-source-annotations-021-040.md`: added Usermaatre witness and clarified that procession/action is not register-mapped.
- `season-1-state-ledger.md`: recorded third-hour source and moral-status boundary.
- This ledger and progress log updated.

### Acceptance audit
- [x] Third Hour tied to an identified Amduat witness.
- [x] Usermaatre fragment distinguished from later-hour papyri.
- [x] Procession/burden image remains dramatic invention.
- [x] No moral status or named figure inferred.
- [x] Pharaoh's boat and solar strand remain separate.
- [x] Recursive tree audit confirms thirty-one standalone screenplay files, EP001–EP031.
- [ ] EP032–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 31/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP032 The Lake of Fire. Use the specific Book of the Dead Chapter 126 context without collapsing all fire-lake imagery into one universal scene.


## Run record — 2026-12-23 · EP032 The Lake of Fire screenplay

### Pre-edit evidence
- Inspected EP032 source annotation, storyboard packet 031–035, EP031 screenplay and current Season I state ledger.
- Opened UCL Digital Egypt's Book of the Dead Chapter 126 page. It describes a rectangular lake surrounded by fire signs and four baboons at the front of Ra's boat; the deceased addresses them in relation to right order and wrongdoing. UCL identifies the Papyrus of Nu (British Museum EA10477) as its version and notes no written sources earlier than the New Kingdom.

### Changed
- `scripts/season-1/EP032-the-lake-of-fire.md`: 90-second screenplay draft.
- `storyboard-packet-031-035.md`: added a modern schematic reference card and separated it from the fictional series lake.
- `script-source-annotations-021-040.md`: clarified Chapter 126 context and witness.
- `season-1-state-ledger.md`: recorded that the series lake is not Chapter 126 and that EP033 silhouettes are separate fictional placeholders.
- This ledger and progress log updated.

### Acceptance audit
- [x] Chapter 126 context is specific and bounded.
- [x] Papyrus of Nu / British Museum EA10477 is identified as the cited version.
- [x] Series lake remains fictional and distinct; no baboons transplanted.
- [x] Two lamp-bearing silhouettes remain unnamed fictional placeholders.
- [x] Boat remains at edge; no crossing or resource change.
- [x] Recursive tree audit confirms thirty-two standalone screenplay files, EP001–EP032.
- [ ] EP033–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 32/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP033 The Ones Who Guard the Flame. Keep its two lamp-bearing guardians distinct from Chapter 126's four baboons.


## Run record — 2026-12-23 · EP033 The Ones Who Guard the Flame screenplay

### Pre-edit evidence
- Inspected EP033 source annotation, storyboard packet 031–035, EP032 screenplay and current Season I state ledger.
- Annotation explicitly distinguishes the two lamp-bearing guardians from Chapter 126's four baboons.

### Changed
- `scripts/season-1/EP033-the-ones-who-guard-the-flame.md`: 90-second screenplay draft.
- `storyboard-packet-031-035.md`: aligned to two fictional unnamed guardians and a path that appears but is not crossed.
- `season-1-state-ledger.md`: recorded guardian distinction and distant voice handoff.
- This ledger and progress log updated.

### Acceptance audit
- [x] Two guardians are fictional and unnamed.
- [x] They are not identified with Chapter 126's four baboons.
- [x] No copied iconography, named deity or ancient quotation is introduced.
- [x] Path remains uncrossed; lake state persists.
- [x] Distant human voice cues EP034 without identifying a new character.
- [x] Recursive tree audit confirms thirty-three standalone screenplay files, EP001–EP033.
- [ ] EP034–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 33/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP034 A Voice from the Tomb. Keep the daughter's voice as a narrative device; distinguish Book of the Dead provision texts from the exact exchange in this story.


## Run record — 2026-12-23 · EP034 A Voice from the Tomb screenplay

### Pre-edit evidence
- Inspected EP034 source annotation, storyboard packet 031–035, EP033 screenplay and current Season I state ledger.
- Opened UCL Digital Egypt Book of the Dead 105 and 125C pages. Chapter 105 is described as sustaining the deceased's ka with food; Chapter 125C is a compilation whose Nu version includes declarations about provision/offerings. Neither is the daughter's exact dialogue.

### Changed
- `scripts/season-1/EP034-a-voice-from-the-tomb.md`: 95-second screenplay draft.
- `storyboard-packet-031-035.md`: preserved the daughter's voice-only continuity and removed physical loaf/water item staging.
- `season-1-state-ledger.md`: recorded textual distinction and no-inventory-change state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Daughter remains the same off-screen voice from EP004.
- [x] Book of the Dead 105 and 125C are distinguished and not used as dialogue.
- [x] No ancient formula is quoted.
- [x] No apparition, new biography or personal name appears.
- [x] No physical bread/water item or inventory change occurs.
- [x] Recursive tree audit confirms thirty-four standalone screenplay files, EP001–EP034.
- [ ] EP035–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 34/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP035 Bread for the Unseen. Treat food as funerary provision for the ka, not ordinary physical eating by a disembodied character.


## Run record — 2026-12-23 · EP035 Bread for the Unseen screenplay

### Pre-edit evidence
- Inspected EP035 source annotation, storyboard packet 031–035, EP034 screenplay and current Season I state ledger.
- Opened UCL Digital Egypt Book of the Dead 105 and 125C. Chapter 105 concerns sustaining the deceased's ka with food; Chapter 125C is a separate compilation with declarations about provision and offerings.

### Changed
- `scripts/season-1/EP035-bread-for-the-unseen.md`: 85-second screenplay draft.
- `storyboard-packet-031-035.md`: aligned to symbolic offering table, no physical eating or inventory.
- `script-source-annotations-021-040.md`: recorded farmer-memory reconciliation and symbolic table boundary.
- `season-1-state-ledger.md`: recorded no-inventory/no-restitution state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Chapter 105 and 125C remain distinct textual contexts.
- [x] No physical eating by a disembodied character is shown.
- [x] Symbolic offering table is not inventory.
- [x] EP005 offerings and EP008 consumed bread states remain unchanged.
- [x] Farmer/granary obligation remains unresolved; offering is not restitution.
- [x] Recursive tree audit confirms thirty-five standalone screenplay files, EP001–EP035.
- [ ] EP036–EP150 screenplay drafts and specialist review.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 35/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP036 The Fourth Hour. Keep any fourth-hour landscape/figures tied to a selected Amduat witness/register; no generic waterway or vessel-bearer identity.


## Run record — 2026-12-23 · EP036 The Fourth Hour screenplay and witness update

### Pre-edit evidence
- Inspected EP036 source annotation, storyboard packet 036–040, EP035 screenplay and current Season I state ledger.
- Fresh Met record for the Sarcophagus of Wereshnefer (14.7.1a,b; 380–300 BCE) describes an Amduat sequence including hours 1–7. This supports the Fourth Hour's place in that witness; it does not identify the episode's narrowing waterway or vessel-bearers.
- Djedmutesankh papyrus remains a separate 11th/12th-hour witness.

### Changed
- `scripts/season-1/EP036-the-fourth-hour.md`: 90-second screenplay draft.
- `storyboard-packet-036-040.md`: removed unverified vessel-bearer figures and added separate source cards.
- `script-source-annotations-021-040.md`: added Wereshnefer witness and retained the unassigned-register boundary.
- `season-1-state-ledger.md`: recorded source-specific hour and unnamed mound.
- This ledger and progress log updated.

### Acceptance audit
- [x] Fourth Hour tied to a specific Amduat witness.
- [x] Wereshnefer and Djedmutesankh witnesses remain distinct.
- [x] Narrowing waterway remains series invention; no figure/register copied.
- [x] Mound remains unnamed; no premature Sokar attribution.
- [x] Continuity and unresolved story states persist.
- [x] Recursive tree audit confirms thirty-six standalone screenplay files, EP001–EP036.
- [ ] Specialist review and exact register mapping for any future visual adaptation.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 36/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP037 The Sandbank of Sokar. Sokar association is interpretive context; the mound and falcon-headed presence require exact source matching before depiction.


## Run record — 2026-12-23 · EP037 The Sandbank of Sokar screenplay

### Pre-edit evidence
- Inspected EP037 source annotation, storyboard packet 036–040, EP036 screenplay and current Season I state ledger.
- Annotation classifies Sokar's funerary/underworld associations as scholarly context but says the falcon-headed presence, mound interaction and exact location are not source-matched.

### Changed
- `scripts/season-1/EP037-the-sandbank-of-sokar.md`: 95-second screenplay draft.
- `storyboard-packet-036-040.md`: removed falcon-headed presence; mound and shadow remain unnamed.
- `script-source-annotations-021-040.md`: clarified no-figure choice and unverified location.
- `season-1-state-ledger.md`: recorded cautious Sokar association and ambiguous pulse.
- This ledger and progress log updated.

### Acceptance audit
- [x] Sokar association is contextual, not an identification of the mound.
- [x] No falcon-headed figure, guardian or copied iconography appears.
- [x] Pulse is not confirmed as supernatural.
- [x] Second shadow remains unnamed and distinct from Apep.
- [x] No passage/resource change; continuity persists.
- [x] Recursive tree audit confirms thirty-seven standalone screenplay files, EP001–EP037.
- [ ] Direct Sokar image/text reference and specialist review before iconographic design.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 37/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP038 The Serpent with No Face. Keep the unnamed serpent distinct from Apep/Apophis and do not assign it a deity identity.


## Run record — 2026-12-23 · EP038 The Serpent with No Face screenplay

### Pre-edit evidence
- Inspected EP038 source annotation, storyboard packet 036–040, EP037 screenplay and current Season I state ledger.
- Annotation classifies the serpent's identity as unverified and explicitly requires it to remain unnamed; Apep motif must remain absent.

### Changed
- `scripts/season-1/EP038-the-serpent-with-no-face.md`: 90-second screenplay draft.
- `storyboard-packet-036-040.md`: removed sword reach and Sokar identification; crown-like outline remains unassigned.
- `season-1-state-ledger.md`: recorded unnamed serpent, unnamed mound and no-weapon state.
- This ledger and progress log updated.

### Acceptance audit
- [x] Serpent remains unnamed and distinct from Apep/Apophis.
- [x] No primary witness, deity identity or copied iconography is invented.
- [x] Apep motif absent.
- [x] Mound unnamed; serpent not called its guardian.
- [x] No sword/weapon state introduced.
- [x] Crown-like outline is not yet identified as Pharaoh's.
- [x] Recursive tree audit confirms thirty-eight standalone screenplay files, EP001–EP038.
- [ ] Specific serpent source and specialist review before naming/design.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 38/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP039 The Weight of a Crown. Verify crown/heart/ma'at sources and avoid treating symbolic weight as a literal ancient test.


## Run record — 2026-12-23 · EP039 The Weight of a Crown screenplay

### Pre-edit evidence
- Inspected EP039 source annotation, storyboard packet 036–040, EP038 screenplay and current Season I state ledger.
- Opened The Met's Heart Scarab with a Human Head (30.8.1080), New Kingdom, ca. 1550–1080 BCE. The Met describes the heart's association with life, thought, memory and moral values, its weighing against maat, and Chapter 30B on the underside.

### Changed
- `scripts/season-1/EP039-the-weight-of-a-crown.md`: 95-second screenplay draft.
- `storyboard-packet-036-040.md`: aligned crown/heart distinction and removed any literal crown weighing.
- `script-source-annotations-021-040.md`: added the Met heart-scarab witness and clarified the crown metaphor.
- `season-1-state-ledger.md`: recorded crown identity, unfinalized period/form and heart/maat distinction.
- This ledger and progress log updated.

### Acceptance audit
- [x] Crown's weight is metaphorical, not a literal test.
- [x] Heart is weighed against maat, not crown.
- [x] Met heart scarab identified by object number, period and date.
- [x] Chapter 30B identified without reproducing inscription.
- [x] Crown period/form remains unfinalized; no signs invented.
- [x] Crown set down but not discarded; gold and unresolved obligations persist.
- [x] Recursive tree audit confirms thirty-nine standalone screenplay files, EP001–EP039.
- [ ] Creator period selection and Egyptologist review.
- [ ] Specialist review, generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 39/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP040 The Heart That Remembers. Keep heart scarab/Chapter 30B distinct from the weighing scene and avoid inventing a spell recitation.


## Run record — 2026-12-23 · EP040 The Fifth Hour screenplay

### Pre-edit evidence
- Inspected EP040 source annotation, storyboard packet 036–040, EP039 screenplay and current Season I state ledger.
- Added the Met's Sarcophagus of Wereshnefer (14.7.1a,b; 380–300 BCE) as a witness including Amduat hours 1–7; this supports the Fifth Hour's place in the sequence but not the storyboard's exact light/scale imagery.

### Changed
- `scripts/season-1/EP040-the-fifth-hour.md`: 90-second screenplay draft.
- `storyboard-packet-036-040.md`: aligned crown and scale foreshadow to no-verdict state.
- `script-source-annotations-021-040.md`: added Wereshnefer witness and retained unverified-register boundary.
- `season-1-state-ledger.md`: recorded crown remains behind and scale shadow is only foreshadow.
- This ledger and progress log updated.

### Acceptance audit
- [x] Fifth Hour tied to Wereshnefer Amduat witness.
- [x] Wereshnefer and Djedmutesankh witnesses remain distinct.
- [x] Fifth pulse and scale shadow are dramatic invention; no exact register copied.
- [x] Crown remains behind, not destroyed or surrendered.
- [x] No judgment verdict or scale scene is implied.
- [x] Recursive tree audit confirms forty standalone screenplay files, EP001–EP040.
- [ ] Specialist review and exact fifth-hour register mapping before detailed art.
- [ ] Generated assets, recorded audio, playable renders, publication and archive remain open.

**Phase status:** standalone screenplay drafts 40/150. No generated media or published episode is claimed.
**Next sequential dependency:** EP041. Inspect the next source annotation and storyboard before drafting; do not infer a title from prior planning notes.


## Run record — 2026-12-23 · EP018 production packet and repository-state reconciliation

### Pre-edit repository audit
- Verified target branch ref and current tree before edits; initial audited head was `06c87494dbd7e135977a6b2384a31254916d5747`.
- Recursive tree of `seeds/through-the-dust-duat` confirmed 17 production packets, EP001–EP017; EP018 packet was absent.
- Recursive tree of the same world directory confirmed 30 storyboard packets covering EP001–EP150. Each packet contains five episode boards, for 750 planned shot rows. These are textual shot plans, not illustrated panels.
- Recursive tree confirmed 40 standalone screenplay files, all in `scripts/season-1/`, EP001–EP040. No Season 2 or Season 3 screenplay files were present in the inspected tree. The 150 source annotations and 150 game-mechanic register entries are separate artifacts and must not be counted as screenplays.
- Inspected EP016 and EP017 screenplay drafts, EP018 screenplay draft, storyboard packet 016–020, EP018 source annotation, the 150-episode audio cue sheet, continuity JSON and progress logs.
- EP018's source annotation says the Book of Gates and Amduat are distinct compositions; the gate's exact design, guardian identity and challenge are dramatic invention unless an exact witness is selected.
- Public references checked: Global Egyptian Museum Book of Gates entry; Museo Egizio research article on Amduat papyri; The Met Amduat Papyrus of Henettawy. None is evidence for the invented gate itself.

### Changed
- Created `episode-production-packet-018.md`: evidence boundary, classification mechanic, five-shot production direction, asset dependencies, continuous-score handoff, incoming/outgoing continuity and explicit acceptance states.
- Updated `continuity-ledger.json`: corrected screenplay count to 40 verified standalone drafts (EP001–EP040), marked 110 remaining, recorded 18 production packets, and added EP018 packet state. Separated 150 source annotations and 150 mechanic drafts from screenplay count.
- This ledger and `progress-log.md` updated with the same evidence and blockers.

### Acceptance audit
- [x] Existing EP018 screenplay inspected before packet creation.
- [x] Existing EP018 storyboard inspected before packet creation.
- [x] EP018 source annotation inspected before packet creation.
- [x] EP017 residual-tone handoff and all unresolved states preserved.
- [x] Book of Gates and Amduat kept distinct; no exact gate/guardian copied.
- [x] Composite gate, three light bands and classifier mechanic labeled dramatic invention.
- [x] Gate remains closed; no passage, reward or state reset.
- [x] Continuous score inherits EP017's fragment; exact stem mapping remains unmeasured.
- [x] Tree audit: 18 packets after creation; 40 standalone scripts; 30 storyboard packets.
- [ ] Specialist Egyptology review.
- [ ] EP018 first-time-player test (proposed 4/5 in 20 seconds) executed.
- [ ] Exact approved music stem mapped; no recorded audio exists.
- [ ] Generated assets, illustrated storyboards, playable render, publication and archive remain unverified.
- [ ] CI for documentation commits after the audited head.

### CI and commit evidence
- EP018 packet commit: `db52d0b20bc4abf5ca6abf7e24d18edb5482a4e5`.
- Continuity JSON reconciliation commit: `c23c4be48a5c4cef420b0c36ba594d91566abdc6`.
- CI run `51507541686` succeeded on the pre-packet head `06c87494dbd7e135977a6b2384a31254916d5747`; it does not verify the new documentation commits. Vercel status on that pre-packet head reported build-rate-limit failure. Latest commits require their own check association.
- Earlier audio credit shortfall remains recorded in the production log; balance and authorization were not rechecked or used in this run.

**Phase status:** EP018 documentation packet PASS at local repository/source-boundary review only. Screenplay gate remains 40/150 first drafts. Audio, generated assets, render, publication and archive gates remain OPEN/BLOCKED/UNMEASURED as specified above.

**Next eligible work:** inspect EP019 screenplay, source annotation, storyboard and state ledger; create EP019's production packet only after confirming no gate passage, no bread/inventory reset, and no erasure of the farmer obligation. Continue the screenplay sequence at EP041 only after inspecting its source annotation and storyboard.


## Run record — 2026-12-23 · EP019–EP020 packets and continuity repair

### Pre-edit inspection
- Inspected EP019 screenplay, EP019 source annotation, Season I state ledger, audio cue sheet and storyboard packet 016–020.
- Found a cross-artifact contradiction: EP019 screenplay and storyboard explicitly kept the composite gate closed, but the Season I state ledger said the gate “opens only wide enough for one person.”
- Inspected EP020 screenplay, source annotation and storyboard. All three consistently keep Pharaoh and Henu on the near side of the still-closed gate; the silhouettes remain unnamed and the sealed vessel is not taken.

### Changed
- Updated `season-1-state-ledger.md`: replaced the contradictory opening hook with a thin line of light at the base; gate remains closed and no one passes.
- Created `episode-production-packet-019.md`: three-question mechanic, source boundary, asset dependencies, audio handoff, continuity and acceptance criteria.
- Created `episode-production-packet-020.md`: observation-before-touch mechanic, unnamed watcher restriction, asset dependencies, audio handoff, continuity and acceptance criteria.
- Updated `continuity-ledger.json`: 20 production packets; 40 standalone scripts; EP019/020 packet states and unresolved production gates.
- This ledger and `progress-log.md` updated.

### Acceptance audit
- [x] EP019 screenplay, source annotation and storyboard inspected before packet creation.
- [x] EP019 three-question sequence labeled dramatic invention.
- [x] EP008 bread remains consumed; no new loaf or inventory reset.
- [x] Farmer obligation, Pharaoh's incomplete ren and Henu's missing interval persist.
- [x] Contradictory Season I gate-opening hook repaired.
- [x] EP020 screenplay, source annotation and storyboard inspected before packet creation.
- [x] EP020 watcher identities remain unnamed; no copied iconography.
- [x] Sealed vessel remains unclaimed; gate remains closed; no passage occurs.
- [x] EP018–EP020 packets re-fetched after creation.
- [x] Recursive tree audit: 20 production packets; 40 standalone screenplay files EP001–EP040; 30 storyboard packets.
- [ ] Specialist historical/narrative/visual review.
- [ ] First-time-player tests for EP018–EP020.
- [ ] Generated assets, recorded audio, playable render, publication and archive remain unverified.

### Commits
- EP019 state-ledger repair: `6ad46c276d3969aaf86534c244af37d2d0eae43a`.
- EP019 packet: `fea5c79f0c6cb23011bc261d8b00f886263e2e45`.
- EP020 packet: `09ce7b723fd24eff459d488644600af5ee7c941b`.
- Continuity ledger through EP020: `1fd54431bde1efe0df7155a7e227fed9c708ada0`.

**Phase status:** EP018–EP020 production-planning packets pass local repository/source-boundary checks only. Script production remains 40/150; source annotations are not scripts. Audio generation remains unverified and no credit-spending action was attempted. No playable episode or approved media is claimed.

**Next eligible work:** inspect EP021 screenplay, source annotation, storyboard and state ledger; continue sequentially without inferring an ancient lake/guardian identity. In parallel, inspect EP041 source annotation and storyboard before resuming standalone screenplay drafting.


## Run record — 2026-12-23 · EP021–EP022 packets and continuity repairs

### Pre-edit inspection
- Inspected EP021 screenplay, source annotation, storyboard packet 021–025, Season I state ledger and audio cue sheet.
- EP021 labels the black lake/blade forms/current mechanic as a composite dramatic invention; no crossing occurs.
- Found a mismatch: the state ledger said the ferryman recognized a sign, but the screenplay/storyboard show no sign. Repaired the hook to say the ferryman turns the boat away and refuses blind passage.
- Inspected EP022 screenplay, source annotation, storyboard and state ledger. EP022 shows the gold seal returned to Pharaoh, no plough/royal levy, no farmer face, and a distant reed glimpse with no crossing.
- Found two more ledger mismatches: the state ledger invented a confiscated plough/royal levy and said the gold seal was surrendered; its next hook implied the lake parted. Repaired these to match the screenplay/storyboard: no plough/levy, gold returned and retained, distant reeds visible, boat still at shore.

### Changed
- Created `episode-production-packet-021.md` and `episode-production-packet-022.md`.
- Updated `season-1-state-ledger.md` for EP021, EP022 and EP023.
- Updated `episode-production-packet-021.md` and `episode-production-packet-022.md` to record the completed repairs.
- Updated `continuity-ledger.json` with packet count 22 and EP021/EP022 packet state.
- This ledger and progress log updated.

### Acceptance audit
- [x] EP021 script/source/storyboard/audio cue inspected.
- [x] Lake, blade forms and current mechanic explicitly labeled dramatic invention.
- [x] EP021 gate remains closed; boat stays near side; no crossing.
- [x] Ferryman hook corrected; no shoreline sign introduced.
- [x] EP022 script/source/storyboard inspected.
- [x] Book of the Dead 125C kept as a distinct textual context, not a ferryman toll source.
- [x] No plough, royal levy, farmer face or new biography added.
- [x] Gold seal returned and retained by Pharaoh.
- [x] Farmer obligation remains unresolved; no restitution or absolution.
- [x] EP022–EP023 lake/reed glimpse remains uncrossed.
- [x] Revised state-ledger sections re-fetched and verified.
- [x] EP021/EP022 packets re-fetched; packet count now 22.
- [ ] Specialist historical/narrative/visual review.
- [ ] First-time-player tests.
- [ ] Generated assets, recorded audio, playable render, publication and archive remain unverified.

### Commits
- EP021 packet: `c9585cabc2f6120eea8843e385b846c87e8c6c84`.
- EP021 state-ledger repair: `e5c777017b49a07d07751a8064894a2fc4a6a09e`.
- EP021 packet repair record: `753ca77913bd8701381183c23e7c5b8cc9701838`.
- EP022 state-ledger repair: `44b2fdd39b515d4099ecabe0594e41436dc4948d`.
- EP022 packet: `88973adb5bea4d4a46f3c9d6f638f946d1b41b31`.
- EP022 packet repair record: `0dfb383b5615fa946a66ec298591118ed7daad77`.
- Continuity ledger through EP022: `4ac082606107fc7da210162cedce40d09ca1dc15`.

**Phase status:** EP021–EP022 packets pass local repository/source-boundary/continuity checks only. 40/150 standalone screenplay drafts remain verified; packet count is 22. No generated assets, recorded audio, playable render or published episode is claimed.

**Next eligible work:** inspect EP023 screenplay, source annotation, storyboard and state ledger; preserve Aaru as a source-dependent glimpse and do not turn it into arrival or a universal route. Separately inspect EP041's annotation and storyboard before writing the next standalone screenplay.


## Run record — 2026-12-23 · EP023–EP026 packets and cross-artifact repairs

### Pre-edit inspection
- Inspected EP023 screenplay, source annotation, storyboard, state ledger and audio cue. Book of the Dead Chapter 110 is used as a source context for Fields of Hetep; the distant field remains a glimpse, not arrival.
- Inspected EP024 screenplay, source annotation, storyboard, state ledger and audio cue. The solar vessel is abstract because no exact Amduat witness/hour is selected; Pharaoh's boat remains separate.
- Inspected EP025 screenplay, source annotation, storyboard, state ledger and audio cue. Apep/Apophis is source-aware, but the coil/crisis and cooperative response are dramatic invention; no spell is quoted.
- Inspected EP026 screenplay, source annotation, storyboard, state ledger and audio cue. The title is metaphorical; no sword appears.

### Changed
- Created `episode-production-packet-023.md`, `episode-production-packet-024.md`, `episode-production-packet-025.md`, and `episode-production-packet-026.md`.
- Repaired `storyboard-packet-021-025.md` cross-packet footer: removed the false “EP025 loses sword” statement; EP025 establishes no weapon state.
- Repaired `script-source-annotations-021-040.md` EP026: removed the false “dropped sword” claim; screenplay/storyboard show no sword.
- Updated `continuity-ledger.json` through EP026; this ledger and progress log updated.

### Acceptance audit
- [x] EP023 source context checked; Aaru remains glimpse, not arrival; lake uncrossed.
- [x] EP024 solar vessel kept abstract; no exact Amduat hour, crew or iconography copied; Pharaoh's boat distinct.
- [x] EP025 Apep/Apophis remains source-aware; coil/crisis is invented; no spell wording.
- [x] EP026 cooperative rhythm remains modern mechanic; coil recedes but is not destroyed.
- [x] EP025 storyboard cross-packet weapon-state contradiction repaired and re-fetched.
- [x] EP026 source-annotation weapon-state contradiction repaired and re-fetched.
- [x] 26 production packets present; 40 standalone screenplay files EP001–EP040; 30 storyboard packets.
- [ ] Specialist Egyptology/narrative/visual sign-off.
- [ ] First-time-player tests.
- [ ] Exact music stem mappings, recorded audio and mixed masters.
- [ ] Generated assets, playable renders, publication and archive remain unverified.

### Commits
- EP023 packet: `03b47def2854584a6a440a2fae6357c6edcf6dc7` (target branch copy verified; an unintended duplicate on main was removed in commit `5ef9a9441adbe4652516b75cb5a8104c4b5488c1`).
- EP024 packet: `1e71b6275f636616d36e70e9f692e9ad73859221`.
- EP025 storyboard repair: `8eab6ac2dcbcc0b6f1356a64e4ec91e97340fad8`.
- EP025 packet: `5ad6305666cad5eb464a0db8d25402113a66ecd5`.
- EP025 packet audit update: `7b259c1a4a3fa73416183ed42bef66a7cb651881`.
- EP026 source annotation repair: `1400de53ee56dc23ea17d5fde35c91a476986cdb`.
- EP026 packet: `7065c66fe8769d8b3d3d419ebdd95e704f4b1163`.
- EP026 packet audit update: `0ae884a7da28b21cf24a56a6697cf30ae656f497`.
- Continuity ledger: `1c2bdff9d32a3a0572adb0191cbbb4aff18276c6`.

**Phase status:** EP023–EP026 packets pass local source-boundary and continuity checks only. Script count remains 40/150; packet count is 26. No approved/generated media, recorded audio, playable render or published episode is claimed.

**Next eligible work:** inspect EP027 screenplay, source annotation, storyboard and state ledger. Keep the rope/timed-pull mechanic fictional, retain the three established attendants, and do not connect their craft to the solar barque.


## Run record — 2026-12-23 · EP027–EP030 packets and source-boundary repairs

### Pre-edit inspection
- Inspected EP027 screenplay, annotation, storyboard, state and audio cue. Rope/timed-pull is explicit dramatic invention; only the three established fictional attendants appear, and the rope links the fictional craft, not the solar barque.
- Inspected EP028 screenplay, annotation, storyboard, state and audio cue. Usermaatre fragment (04.2.539; 360–300 BCE) is a separate witness for the first–third hours; Djedmutesankh papyrus is a distinct later-hour witness. The current script shows no water-pouring figure.
- Found and repaired EP028 annotation drift: it still described an unnamed water-pouring figure. The annotation now says the current script shows no figure and the water-like line/abstract panel are invented.
- Found and repaired EP028 state-ledger drift: it said “poured water carries a name” despite the script/storyboard's empty silhouette and no readable name. The hook now leads to an invented buried-mark image with no readable name.
- Inspected EP029 screenplay, annotation, storyboard and state. Buried marks remain unreadable and fictional; no farmer/worker identity is invented.
- Inspected EP030 screenplay, annotation, storyboard and state. Cartouche function is grounded in scholarship; cracked wall remains fictional and empty.

### Changed
- Created `episode-production-packet-027.md`, `episode-production-packet-028.md`, `episode-production-packet-029.md`, and `episode-production-packet-030.md`.
- Updated EP028 source annotation and Season I state ledger to match the script/storyboard.
- Repaired EP026 cross-packet storyboard footer to remove false “sword lost” claim; no weapon state exists.
- Updated EP026 and EP028 packet audit notes after re-fetching repair targets.
- Updated continuity JSON through EP030; this ledger and progress log updated.

### Acceptance audit
- [x] EP027 rope/timed-pull is labeled dramatic invention; three attendants and craft separation preserved.
- [x] EP028 Usermaatre and Djedmutesankh witnesses distinguished by object and hour coverage.
- [x] EP028 no water-pouring figure or identity shown; source annotation and state hook repaired.
- [x] EP029 buried marks unreadable; no historical or personal identity invented.
- [x] EP030 cartouche function checked against UCLA Encyclopedia of Egyptology; no name/signs fabricated.
- [x] EP026 source annotation and cross-packet storyboard no longer claim a dropped/lost sword.
- [x] 30 production packets present; 40 standalone screenplay files EP001–EP040; 30 storyboard packets.
- [ ] Specialist historical/narrative/visual review.
- [ ] First-time-player tests.
- [ ] Creator period selection and Egyptologist review of cartouche form.
- [ ] Generated assets, recorded audio, playable render, publication and archive remain unverified.

### Commits
- EP027 packet: `f488e318376a9121611eed2782259d76e20ac6ae`.
- EP028 annotation repair: `42ccc3f21958f25652975546b935e2f7a749b709`.
- EP028 state-ledger repair: `3f51ae88869787676f536bbdd28837d22311e2e0`.
- EP028 packet: `7d65d2618d7b1e4325e4fa23800ba5ab38b2572f`.
- EP029 packet: `98874fe08ac3b36bdcd84da2df1f4e14e2095154`.
- EP026 storyboard cross-packet repair: `49e2ae9ac8e9dbc330d4f97d4ac31600e006903c`.
- EP030 packet: `b2776a376bcd98acc6c87c01fbd7559ffaa5d145`.
- EP028 packet audit update: `987d0e8697f34c53a6cf63052463af9d703ed7e6`.
- EP026 packet audit update: `8666a515227ff8a193bba0c879b96b8076a6c7d5`.
- Continuity ledger: `375ca3e7bd5d5e6788b9e8e513a928577b184c90`.

**Phase status:** EP027–EP030 packets pass local source-boundary/continuity checks only. Packet count is 30; standalone screenplay count remains 40/150. No approved/generated media, recorded audio, playable render or published episode is claimed.

**Next eligible work:** inspect EP031 screenplay, source annotation, storyboard and state ledger. Third-hour figures and actions remain unassigned until a specific Amduat witness/register is selected.


## Run record — 2026-12-23 · EP031–EP036 packets and continuity repairs

### Pre-edit inspection
- EP031 screenplay/annotation/storyboard/state/audio inspected. Usermaatre fragment (04.2.539) supports Third-Hour reference; procession/burden-bearing image remains invented and morally unclassified.
- EP032 screenplay/annotation/storyboard/state/audio inspected. UCL Book of the Dead Chapter 126 / Papyrus of Nu EA10477 is kept distinct from the fictional series lake; four baboons remain on the modern source card only.
- EP033 screenplay/annotation/storyboard/state/audio inspected. Two lamp-bearing figures remain fictional and unnamed, not Chapter 126 baboons.
- EP034 screenplay/annotation/storyboard/state/audio inspected; EP004 voice-only daughter source re-fetched. Found state-ledger contradiction: it said a loaf appears beside the light, while EP034 script/storyboard show no loaf or water item. Repaired to a dimming light and a separate EP035 symbolic offering image with no inventory change.
- EP035 screenplay/annotation/storyboard/state/audio inspected. Chapter 105 and 125C remain distinct; offering is symbolic, no physical eating or inventory change, farmer obligation remains unresolved.
- EP036 screenplay/annotation/storyboard/state/audio inspected. Wereshnefer sarcophagus 14.7.1a,b (380–300 BCE) supports hours 1–7; Djedmutesankh is a separate later-hour witness. Found annotation drift claiming unnamed vessel-bearers and state-ledger wording implying entry into a specific Fourth-Hour region. Both repaired to match script/storyboard: no figures/bearers; channel remains series environment.

### Changed
- Created `episode-production-packet-031.md` through `episode-production-packet-036.md`.
- Updated EP034 state ledger to remove the unsupported loaf appearing in EP034; re-fetched and verified.
- Updated EP036 source annotation and state ledger; re-fetched and verified.
- Updated continuity JSON through EP036; this ledger and progress log updated.

### Acceptance audit
- [x] EP031 procession is invented and morally unclassified.
- [x] EP032 Chapter 126 / Papyrus of Nu context separated from fictional series lake; no baboon transplant.
- [x] EP033 two fictional lamp figures remain distinct from Chapter 126.
- [x] EP034 daughter remains voice-only from EP004; dialogue modern; no physical item.
- [x] EP035 symbolic offering distinct from inventory and restitution.
- [x] EP036 Wereshnefer and Djedmutesankh witnesses kept distinct; no unverified figures.
- [x] EP034/EP036 ledger and annotation repairs re-fetched and verified.
- [x] 36 production packets; 40 standalone scripts EP001–EP040; 30 storyboard packets.
- [ ] Specialist review, playtests, approved visual assets, recorded audio, playable renders, publication and archive remain open/unverified.

### Commits
- EP031 packet: `ac08d09ad68e64527dd3e2583e91ef2a80c2020e`.
- EP032 packet: `deafe3b274db31f5f09b3fbe1ec4c11dd5444b8c`.
- EP033 packet: `51a67b6b20f3da869e9dfed7c8e2659df81ca2b2`.
- EP034 state repair: `65a7f0be135a44bd92addfaa9875cf93772e39e2`.
- EP034 packet: `030763b7e7e17d767831dea6d911554d0a0ca011`.
- EP034 packet audit update: `26f4a2d4faddbd4050fe680a2ee0c117106065d6`.
- EP035 packet: `91fb97315b06c01e098e021fda35fd0cac42b817`.
- EP036 annotation repair: `7a250ead6b7157d60147148c975402c7d71107c4`.
- EP036 state repair: `29ceaf271409a00f5fee0b497383c376a3f44295`.
- EP036 packet: `39077dd4451cb5504ce1aa4e0bf63bc26105933`.
- EP036 packet audit update: `6371acc8c174eb8ef5d5d2abc316197d840b71f0`.
- Continuity ledger through EP036: `06d9de5a3175553c06f2e3007f86befbbc75d1b4`.

**Phase status:** EP031–EP036 packets pass local source-boundary/continuity checks only. Packet count 36; standalone screenplay count remains 40/150. No approved/generated media, recorded audio, playable render or published episode is claimed.

**Next eligible work:** inspect EP037 screenplay, source annotation, storyboard and state ledger. Sokar is a distinct divine presence in the story plan, but the mound/figure must not receive a specific form or register without a direct reference.


## Run record — 2026-12-23 · EP037–EP041, first new screenplay beyond EP040

### Pre-edit inspection
- EP037 screenplay, annotation, storyboard, state and audio inspected. Sokar is named only as contextual funerary/underworld association; mound/shadow are not identified as a specific Sokar scene. Found state-ledger overclaim (“Sokar enters as a distinct divine presence”) and an audio cue's unverified “falcon-wing texture.” Both were repaired.
- EP038 screenplay, annotation, storyboard, state and audio inspected. Serpent remains unnamed and distinct from Apep; no weapon state; crown-like outline owner unknown.
- EP039 screenplay, annotation, storyboard, state and audio inspected. Met heart scarab 30.8.1080 / Chapter 30B checked; heart is weighed against maat, not crown. Found storyboard cross-packet wording “abandons crown” and repaired it to crown set down but not discarded/destroyed.
- EP040 screenplay, annotation, storyboard, state and audio inspected. Wereshnefer sarcophagus supports hours 1–7; Djedmutesankh is separate 11th/12th-hour witness. Fifth pulse and scale shadow remain invented; no verdict.
- EP041 standalone screenplay did not exist in the recursive tree. Inspected EP041 source annotation, storyboard and state before drafting. Created first screenplay draft as an editorial bridge before judgment, with no verdict, no figure and no universal itinerary claim. Re-fetched and checked the 88-line file.
- EP040 production packet was missing and created after inspecting its screenplay/annotation/storyboard/state.

### Changed
- Created `episode-production-packet-037.md` through `episode-production-packet-041.md`.
- Created standalone screenplay `scripts/season-1/EP041-the-hall-before-the-hall.md`.
- Repaired EP037 state ledger and audio cue; re-fetched and verified.
- Repaired EP039 storyboard cross-packet crown wording; re-fetched and verified.
- Updated continuity JSON: 41 standalone screenplay drafts EP001–EP041; 109 remaining; 41 production packets. Source annotations and game-mechanic drafts remain separate from screenplay count.
- This ledger and progress log updated.

### Acceptance audit
- [x] EP037 Sokar association separated from specific mound/figure identification; no falcon imagery in cue.
- [x] EP038 serpent remains unnamed/distinct from Apep; no weapon state.
- [x] EP039 heart/maat distinct from crown; Met 30.8.1080 and Chapter 30B checked; crown remains present after being set down.
- [x] EP040 Fifth Hour tied to Wereshnefer; no copied register or judgment verdict.
- [x] EP041 new standalone screenplay created only after annotation/storyboard/state inspection.
- [x] EP041 antechamber labeled editorial bridge; Chapter 125 source reference kept distinct; no universal itinerary or verdict.
- [x] 41 production packets; 41 standalone scripts EP001–EP041; 30 storyboard packets / 750 planned shot rows.
- [ ] Specialist historical review, playtests, period lock, final character/environment assets, audio, render, publication and archive remain open/unverified.

### Commits
- EP037 state repair: `fa8ce1879c3edfbdb8ff647e7b76412af8e4e5d1`.
- EP037 audio cue repair: `c2144bc6e170a0c2083409cb88fca14322d79e8d`.
- EP037 packet: `c90cf1a0768b66a529324b5e24269edd0c913b59`.
- EP037 packet audit update: `82deed93557b99843d1324197f4961e5cfc48de6`.
- EP038 packet: `eb8145c3f9d11e3618426f8313e83156bdb03d91`.
- EP039 storyboard repair: `3a1b1ea0f65504bc2a1cbdff271a949d22346226`.
- EP039 packet: `e729b3803fecc2d7182a7882adf334b71c258122`.
- EP039 packet audit update: `e94d261062299cd1fd65123e811cd92a7d681d42`.
- EP040 packet: `4d6ec2a4ecedfa5c6556aafafeef972fda8c60a7`.
- EP041 screenplay: `16ce9b2462fb8298c12692533664d1ca87e45d11`.
- EP041 packet: `5b441e2e92d3ae1aa763c448fbdb2f5d985c94eb`.
- Continuity ledger: `b47249090b36cffc2733826f411e058a4a8dc6fe`.

**Phase status:** first standalone screenplay beyond EP040 now exists; verified screenplay inventory is 41/150. Production packet inventory is 41/150. All remain drafts/planning documentation; no approved/generated media, recorded audio, playable render or published episode is claimed.

**Next eligible work:** inspect EP042 screenplay path, source annotation, storyboard and state. If no standalone script exists, draft it from the inspected evidence; keep Thoth as recorder, not advocate, and hold attributes until a specific judgment vignette is selected.


## Run record — 2026-12-23 · EP042–EP045 scripts and packets

### Pre-edit inspection and source audit
- EP042 standalone screenplay was absent. Inspected EP042 annotation, storyboard, state and audio cue before drafting.
- Opened The Met's Nauny Book of the Dead page. It identifies a baboon representing Thoth seated on the balance beam and recording the result in Spell 125 (Nauny, 30.3.31, Dynasty 21, ca. 1050 BCE). The prior storyboard's generic ibis-headed figure/writing board contradicted the selected witness.
- Repaired EP041 state/storyboard to keep its shadow unidentified. Updated EP042 annotation, storyboard and state ledger to select Nauny as the source witness and show the baboon only on a source card; the blank board remains separate invention. Re-fetched all targets.
- EP043 standalone screenplay was absent. Inspected annotation/storyboard/state/audio; drafted a feather scene that distinguishes Ma'at from the feather and avoids a numerical moral score or verdict.
- EP044 standalone screenplay was absent. Opened The Met's Wereshnefer sarcophagus record: it documents the first hour at the exterior head and hours through seven in sequence; the Sixth Hour is within that witness. Drafted a distinct solar-sequence return with no exact register reconstruction.
- EP045 standalone screenplay was absent. Opened The Met's Funerary Pectoral record: specific object 26.7.983 links solar and Osirian associations and is not evidence that the episode's wrapped body is Pharaoh. Drafted source card and separate invented body image.

### Changed
- Created standalone screenplays EP042–EP045.
- Created production packets EP042–EP045.
- Repaired EP041 shadow identity drift and EP042 Thoth depiction to match the Nauny witness.
- Updated continuity JSON: 45 standalone screenplay drafts EP001–EP045; 105 remaining; 45 production packets.
- This ledger and progress log updated.

### Acceptance audit
- [x] EP042 Thoth depiction grounded in Nauny 30.3.31: baboon on balance beam, source card only.
- [x] No live ibis-headed Thoth avatar; blank board remains dramatic invention.
- [x] EP043 Ma'at broader than feather; no numeric score or verdict.
- [x] EP044 Sixth Hour tied to Wereshnefer; judgment and Amduat remain distinct.
- [x] EP045 solar/Osirian relationship tied to specific pectoral; wrapped body not identified as Pharaoh.
- [x] 45 standalone scripts and 45 production packets are now recorded in the continuity ledger.
- [ ] Specialist reviews, playtests, final asset approvals, recorded audio, playable renders, publication and archive remain open/unverified.

### Commits
- EP041 state shadow repair: `c7f029cbd0bf740cbe07f6885f6a109323a5ddb4`.
- EP041 storyboard shadow repair: `35324423ce0c54718a49a16bd521ff85ee91e06d`.
- EP042 source annotation selection: `a141fb480b1f0d73ac938273c7813916ce5058a2`.
- EP042 storyboard repair: `80b36719aa1c2f4df18b3fb7cd1fab07b14a427b`.
- EP042 state ledger: `b5dc3a9a6bf10628533e3b8849cc06d600b51275`.
- EP042 screenplay: `fc4616c9c3e7d6eef08f811d2dae855ab3319a22`.
- EP042 packet: `5ed594aa6ad479742ca8fb3e98218b659be4de77`.
- EP042 packet audit update: `1dfdd4e53fa5faca156d28f31d76c20e0a92e34c`.
- EP043 screenplay: `4776bc8f28d3f049468f4e647b208e4f7d21160d`.
- EP043 packet: `959cbee6fc8d8b054292065b556bd9e03b871146`.
- EP044 annotation: `f27397b05b958b44444c4dc3361f43525b175ac8`.
- EP044 screenplay: `d2876587c585a1b5cb669afad9e287fe094ac37c`.
- EP044 packet: `e7480d00c327017fe115288a4f5646dbc9e6afbf`.
- EP045 screenplay: `735205ef4e7b9b82166a84f4c0013aa73312a6b2`.
- EP045 packet: `b26b820955ff9ac1b109258da63a4fc7bc9163d3`.
- Continuity ledger through EP045: `1bb917ec998c36f6228f74d9664d56f9e416e6b9`.

**Phase status:** first-draft screenplay inventory is 45/150, all Season 1 EP001–EP045. Production packet inventory is 45/150. These are drafts/planning documents; no approved/generated media, recorded audio, playable render or published episode is claimed.

**Next eligible work:** inspect EP046 screenplay path, annotation, storyboard and state. If absent, draft from the inspected cinematic shadow sequence; do not label it a documented ritual or universal Egyptian doctrine.


## Run record — 2026-12-23 · EP050 screenplay and Season I close

### Pre-edit inspection
- Reconciled actual branch activity: GitHub Actions showed the requested branch had already advanced through EP049; latest inspected head before this work was `035bc86a3a267a76eeb103d281dc38ed5c47b276`.
- Recursive tree audit at that head found 49 standalone Season I screenplay files, EP001–EP049; no EP050 screenplay. It also found 48 production packets, EP001–EP048; EP049 and EP050 packets were absent.
- Inspected EP049 screenplay, EP041–060 source annotations, EP046–050 storyboard packet, season slate, dependency map, Season I state ledger and continuity ledger.
- Identified an ambiguity in EP050's “seven hours” language: the seven-pulse motif must not be treated as seven hours traversed in the Amduat. The source annotation itself flagged this mismatch.

### Changed
- Created `scripts/season-1/EP050-the-first-half-of-the-night.md` (90-second first screenplay draft).
- Created `episode-production-packet-049.md` and `episode-production-packet-050.md`.
- Updated Season I state ledger with the EP049→EP050 handoff and explicit source/sequence boundary.
- Updated this ledger, continuity JSON and production progress log.

### Acceptance audit
- [x] EP050 screenplay did not exist before the work unit; new file created and re-fetched.
- [x] EP050 target runtime is 90 seconds.
- [x] Twelve-hour Amduat structure is distinct from the seven-pulse series memory motif.
- [x] Djedmutesankh and Henettawy remain separate material witnesses.
- [x] No seven-hour continuous itinerary or universal route is claimed.
- [x] Fictional threshold is not identified with a named Book of Gates gate/guardian.
- [x] EP049→EP050 audio handoff and unresolved character/farmer states are preserved.
- [x] Recursive tree at commit `93b727f364f7be884665d64c6e449101ecb5cbbb` confirmed 50 standalone Season I screenplays EP001–EP050.
- [x] EP049 and EP050 production packets created and committed; total packet inventory is now 50 (EP001–EP050, pending final recursive recount).
- [ ] Historical specialist review and Creator approval.
- [ ] Illustrated boards, approved assets, recorded audio, playable masters, publication and archive remain open.
- [ ] Full continuity chain and episode-to-episode handoffs remain to be independently audited.

**Phase status:** Season I first-draft screenplay inventory reaches 50/50. This is a structural draft milestone only, not script approval or completed media. Season II/III scripts remain outstanding.
**Next eligible dependency:** inspect EP051's exact Book of Gates witness and storyboard before drafting; do not invent gate/guardian names or copy a composite sign. Keep Season II corpus selection explicit.


## Run record — 2026-12-23 · EP051 Season II opening

- Inspected EP051 annotation, storyboard packet 051–055, Season II state ledger and EP050 screenplay before drafting.
- Public source check: Museo Egizio Papyrus Cat. 1781 presents scenes from Amduat, Book of the Dead, Book of the Night and Book of Gates. Treated as a multi-composition manuscript, not a single unified itinerary.
- Created `scripts/season-2/EP051-the-gate-of-many-names.md` (90-second first draft) and `episode-production-packet-051.md`.
- Mechanic asks the player to leave an abstract mark unassigned until composition, scene and role are known. No named gate, guardian, deity, inscription or hieroglyph is copied or invented.
- Re-fetched screenplay and packet; required episode/runtime/source/continuity checks passed.
- Continuity update: EP050 threshold remains fictional and uncrossed; seven-pulse motif recedes as memory; farmer obligation, gold seal, incomplete ren and Henu's missing line persist.
- Phase status: screenplay drafts 51/150; 50 in Season I and 1 in Season II. Production packets 51/150. No generated assets, recorded audio, playable render or published episode claimed.
- Next: inspect EP052 source annotation/storyboard/state and draft only after confirming the wrong-name mechanic remains explicitly fictional.


## Run record — 2026-12-23 · EP052 screenplay and packet

- Inspected EP052 source annotation, storyboard packet 051–055, Season II state ledger and EP051 outgoing state before drafting.
- Created `scripts/season-2/EP052-the-wrong-name.md` and `episode-production-packet-052.md`, both 90-second production-planning drafts.
- The wrong-name mechanic is explicitly fictional/interpretive. No ancient name, gate, guardian or hieroglyph is invented; the serpent-like morph is explicitly not Apep.
- Re-fetched both artifacts. Episode ID, runtime, source boundary and continuity language are present. No actual media is claimed.
- Continuity: EP051 wall/abstract mark persist; no name/gate/resource/location unlock; Ren, Henu's missing line, farmer obligation and gold seal remain preserved.
- Phase status: 52/150 first screenplay drafts; 52 production packets. None are script-approved or rendered.
- Next: resolve EP053's “Eighth Division” corpus before drafting; keep Amduat and Book of Gates distinct.


## Run record — 2026-12-23 · EP053 source resolution and screenplay

- Resolved the annotation's corpus ambiguity by selecting the Amduat Eighth Hour, not a generic “eighth division.”
- Public collection record inspected: Royal Collection Trust RCIN 1145259 identifies a damaged Eighth Hour fragment and describes symmetric registers, five caverns/vaults and groups of three or sometimes four deities associated with clothing.
- Updated EP053 source annotation with exact witness and damage caveat.
- Created `scripts/season-2/EP053-the-eighth-hour.md` (85-second draft) and `episode-production-packet-053.md`.
- Re-fetched all three artifacts; EP053, Eighth Hour, RCIN 1145259, damage caveat and Book of Gates distinction checks passed.
- No missing image content, deity image, hieroglyph or register reconstruction is claimed.
- Continuity: EP052 blank panel persists; no gate opens; Ren, farmer obligation, gold seal and Henu's missing line persist. Rope-bearing silhouettes remain fictional/unmapped.
- Phase status: 53/150 first screenplay drafts and 53 production packets. None approved/rendered.
- Next: inspect EP054 source annotation and model-boat evidence; keep funerary boat models distinct from solar-barque textual imagery.

## Run record — 2026-12-24 · EP054 screenplay and source-bound production packet

### Pre-edit inspection
- Confirmed target branch head `c3870f6fecfd5e76bccee0c3f26dfe6ce3c0989a`.
- Recursive tree showed 53 standalone screenplay files (EP001–EP050 Season I; EP051–EP053 Season II), 53 episode packets, and pre-existing EP054 storyboard plan.
- Inspected EP053 screenplay, EP054 source annotation, Season II state ledger, continuity JSON, audio cue sheet, score bible and game-mechanics register before writing.
- Public collection checks: The Met object 20.3.1 is a Middle Kingdom travelling boat model with rowers/steersman/sounding man; 32.1.124a is a funerary bark transporting Djehuty; 14.3.22 is a specifically solar boat. These are distinct material witnesses, not evidence of one underworld crew.

### Changed
- Created `scripts/season-2/EP054-the-oarsmen-of-the-deep.md` (90-second first screenplay draft).
- Created `episode-production-packet-054.md` with five-shot textual board plan, gameplay contract, asset dependencies and source boundaries.
- Replaced EP054 annotation with three object-specific Met references and explicit evidence/invention separation.
- Reconciled EP054 Season II state ledger.
- Added EP054 continuous-score cue handoff.
- Updated continuity JSON to v3.4.0 and recorded 54 scripts / 54 packets.
- Updated both progress ledgers.

### Acceptance audit
- [x] Target branch and existing paths inspected before edits.
- [x] EP054 script and packet created on requested branch.
- [x] Three Middle Kingdom objects identified separately by title, accession and function.
- [x] No model is presented as proof of a Duat crew or universal flotilla.
- [x] Fictional rowers and timing mechanic labeled as invention.
- [x] EP053 rope-and-water rhythm carries into EP054; rowing pulse/reversed-water tone hands off to EP055.
- [x] Pharaoh ren, Henu missing line, farmer obligation, gold seal and unrecovered sword remain unresolved/preserved.
- [x] No cross-world character or asset imports.
- [ ] Egyptologist/specialist review, Creator approval and gameplay/accessibility playtest.
- [ ] Image rights/provenance check before source imagery is embedded.
- [ ] Illustrated storyboard, approved assets, recorded audio, rendered master, publication and archive checksum remain open.

**Phase status:** 54/150 standalone screenplay first drafts and 54/150 production packets; none are script-approved or audiovisual episodes. No generated media or playable master produced.
**Next eligible dependency:** inspect EP055 source annotation, screenplay path, storyboard and Season II state; retain the reverse-current sequence as dramatic invention unless a specific source is established.

## Run record — 2026-12-24 · EP055 screenplay and source boundary

- Inspected EP054 screenplay, EP055 source annotation, storyboard 051–055, Season II state and audio cue before drafting.
- Created `scripts/season-2/EP055-a-river-that-flows-upward.md` (90-second first draft) and `episode-production-packet-055.md`.
- Djedmutesankh and Henettawy remain separate Amduat manuscript witnesses; neither is claimed to depict the reverse-current scene. Upward-flowing water remains explicit dramatic invention.
- Added EP055 state delta and continuous-score cue handoff; no character, inventory or location state was silently changed.
- Updated continuity JSON to v3.5.0 and recorded 55 screenplay drafts / 55 packets.
- No generated assets, recorded audio, playable master or published episode.
- Next: inspect EP056's source, screenplay path and inherited voice/identity thread before drafting. Keep the island and voices explicitly fictional; farmer remains unnamed.


## Run record — 2026-12-25 · EP056 screenplay and storyboard repair

**Inspected before edits:** EP056 source annotation, storyboard 056–060, Season II state ledger, EP055 screenplay, cue sheet, continuity JSON, progress log and gestation ledger.

**Changed**
- Created `scripts/season-2/EP056-the-island-of-sleeping-voices.md`.
- Created `episode-production-packet-056.md`.
- Corrected `storyboard-packet-056-060.md`: removed the storyboard's contradictory instruction that voices repeat the farmer's name.
- Updated `season-2-state-ledger.md`, `continuity-ledger.json` (v3.6.0), and `progress-log.md`.

**Acceptance audit**
- [x] Source annotation explicitly classifies island and voices as dramatic invention.
- [x] Farmer remains unnamed; no farmer voice or identifying visual is assigned.
- [x] Recognition of harm is not treated as restitution.
- [x] EP055 upward current, rowing pulse and farmer-memory pulse persist.
- [x] Spell 17 identified as modern scholarly numbering; no ancient quotation or pseudo-ancient recitation.
- [x] Screenplay and packet created; repository ledgers reconciled to 56 screenplay drafts and 56 packets.
- [x] Conflicting EP056 storyboard detail repaired.
- [ ] Specialist historical review and first-time-player/accessibility playtest.
- [ ] Illustrated boards, approved assets, recorded music/dialogue, playable render, publication and archive checksum.

**Phase status:** EP056 screenplay and planning packet locally pass document-level checks; not approved and not audiovisual media. Phase 3 inventory is 56/150 first drafts. Phase 5 remains blocked at actual audio generation pending the previously recorded credit gate.

**Next eligible dependency:** research EP057 Spell 17 with a named manuscript witness and edition/translation. The Yale Peabody overview and UCLA dissertation establish that the modern numbering and textual history are complex; they are research orientation, not a license to invent dialogue or substitute a composite manuscript.


## Run record — 2026-12-25 · EP056 and EP057

### EP056
- Created screenplay and production packet; corrected the EP056 storyboard's contradiction that voices repeated the farmer's name.
- Farmer remains unnamed; no farmer voice, face or identifying mark is supplied. Recognition is not restitution.
- EP054/055 rowing and farmer-memory motifs persist. Local document checks passed.

### EP057
- Created screenplay and production packet after reviewing annotation, storyboard, Season II state and continuity.
- Selected Papyrus of Ani, British Museum EA10470 (19th Dynasty), with Lapp 2006 as modern edition/transcription reference. UCLA dissertation and Tarasenko 2024 paper inform textual-history framing; no ancient wording is quoted.
- Updated annotation, storyboard, Season II state ledger, continuity JSON v3.7.0 and progress log.
- “Spell 17” is explicitly modern scholarly numbering. Exact passage/line mapping, translation comparison, rights and specialist review remain open.

**Inventory:** 57 standalone screenplay first drafts and 57 production packets; all remain unapproved. No new generated visual assets, recorded audio, playable render or published episode.

**Next eligible dependency:** inspect EP058 source and select a period/material-specific mask witness before drafting. The shifting face remains a dramatic metaphor; do not invent an artifact design.


## Run record — 2026-12-25 · EP058 mask source and screenplay
- Inspected EP058 annotation, storyboard 056–060, EP057 screenplay, Season II state, continuity JSON and progress records.
- Created EP058 90-second screenplay and production packet.
- Selected The Met Funerary Mask of Hatnefer 36.3.1 (early Dynasty 18, ca. 1491–1473 BCE) as a separate source-card witness. It is not a design template for the fictional Pharaoh.
- Updated annotation, storyboard, Season II state and continuity JSON v3.8.0. The shifting water reflection remains explicitly fictional.
- Inventory: 58 standalone screenplay first drafts and 58 production packets; all unapproved. No generated media, recorded audio, playable render or published episode.
- Next: inspect EP059 source mapping; no lamp-bearer identity or iconography until an exact composition/register is selected.

### 2026-12-31 — Workflow restructuring / EP001 vertical proof
- Paused repetitive native packet migrations at EP024; source inventory identifies 58 standalone packet and screenplay documents (not native approvals).
- Added generated registry, scoped manifests, dependency graph, evidence-gated bounded dispatcher, and checkpointed proof runner. Fresh seed coverage remains 150 episodes (3×50), 760 textual panels, 150 source notes/continuity records, and 300 cue plans.
- Produced and decoded an 85-second 1280×720, six-shot silent textual timing preview from the native Studio draft. Seven draft/preview stages have local receipts; canon approval is blocked; nine downstream stages wait.
- EP001 alternate source branch differs from native opening. Preserve both; no canon selection or historical approval implied by preview. No paid generation, dialogue, score, final master, game build, or publication performed.
- See `docs/gestation-engine.md` and `production/through-the-dust/ep001/status.json` for reproducibility and stage evidence.

### 2026-12-31 EST — Creator authorization / EP001 source resolution
- Creator authorized the native Studio branch of EP001; preserved the alternate standalone draft as noncanonical. Recorded a revision-bound decision in the Studio seed and canonical registry; no specialist or media approval implied.
- Prepared EP001 specialist-review dossier with dated New Kingdom material witnesses and a separate Ptolemaic chapter 89 text; exact historical art frame and independent review remain open.
- Prepared six-shot media preflight, including formerly unregistered physician/attendant roles and score/SFX handoffs. No generated media or spending.
