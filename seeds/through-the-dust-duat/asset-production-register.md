# Through the Dust — Asset Production Register

**Version:** 0.1.0 · **Phase:** 6 preparation · **Status:** REGISTERED / NOT GENERATED  
**Branch:** `world/through-the-dust-duat-150ep-20261218`

## Purpose and boundary

This register converts the approved draft visual direction, character specifications, environment bible and 150 textual storyboard packets into a traceable asset-production queue. It is a preparation artifact, not evidence that images, models, animation, voice, sound or episode renders exist.

## Asset families

| Family | Registered scope | Dependencies | Acceptance gate |
|---|---|---|---|
| Character identity masters | Pharaoh, Henu, ba, ka, shadow, farmer, daughter (voice-only), ferryman | Character model sheets; period/material-culture decision; source references | Stable silhouette and identity; no unapproved personal name, face reveal or costume claims |
| Environment masters | ENV-001 through ENV-019 | Environment bible; source-specific visual references | Spatial logic and source tradition labeled; no false claim of a universal Duat map |
| Recurring props | Blank cartouche, papyrus with missing line, offering table, loaf, gold seal, sword, crown, ritual vessels, shabti figures, scales/feather/heart apparatus | Character and episode continuity ledgers; artifact references | Exact episode state, ownership, damage and availability preserved |
| Motif / graphic elements | M-PHARAOH, M-HENU, M-BA, M-KA, M-APEP, M-MAAT, M-AARU, M-ZEPTEPI | Visual direction bible; score bible | Visual motif remains consistent and does not turn concepts into literal game UI |
| Episode-specific inserts | 760 planned shots across 150 storyboard episodes | Storyboard packets 001–150 | Each shot maps to an asset ID, episode, state and continuity predecessor |
| Titles / learning graphics | Terms, source labels and brief learning inserts | Canon registry; cosmology source matrix | Accurate spelling, period/context labels, no invented hieroglyphs |

## Environment master queue

The following IDs are registered from the environment bible. These are design targets, not generated environments.

- ENV-001 Royal Chamber
- ENV-002 Embalming House
- ENV-003 First Threshold
- ENV-004 Dust Road
- ENV-005 River Beneath River
- ENV-006 Solar Barque
- ENV-007 Formal Gate Passage
- ENV-008 Lake of Blades
- ENV-009 Sokar Mound
- ENV-010 Fire Lake
- ENV-011 Judgment Antechamber
- ENV-012 Hall of Judgment
- ENV-013 Aaru / Field of Reeds
- ENV-014 House of Eternity
- ENV-015 Primordial Waters
- ENV-016 Benben Mound
- ENV-017 Ogdoad Waters
- ENV-018 Ptah Inscription
- ENV-019 Double Horizon

## Character identity queue

| ID | Character / entity | Non-negotiable continuity |
|---|---|---|
| CHR-001 | The Pharaoh | Fictional composite; personal name unassigned; no final crown, costume or dynasty-specific styling until sourced |
| CHR-002 | Henu | Fictional lector-priest; present from EP001; true-name reveal staged at EP139, literal name withheld |
| CHR-003 | The ba | Mobile aspect of Pharaoh; travels outward and returns; not an unrelated second soul |
| CHR-004 | The ka | Sustaining presence associated with vitality and offerings; not a generic ghost or pet |
| CHR-005 | The shadow | Distinct personhood concept; never relabel as ba |
| CHR-006 | The farmer | Fictional witness affected by Pharaoh's levy and confiscation; not required to forgive |
| CHR-007 | The daughter | Voice-only from living-world acoustic space; no apparition or face reveal |
| CHR-008 | Ferryman | Fictional composite boatman; period-neutral until sourced |

## Recurring prop continuity queue

| Prop ID | Prop | Known state lock |
|---|---|---|
| PRP-001 | Blank symbolic cartouche | Pharaoh's personal name must remain unreadable / unassigned |
| PRP-002 | Henu's papyrus | Missing final line persists until EP139; literal name remains hidden |
| PRP-003 | Gold seal | Surrendered EP022; do not restore to inventory without an explicit continuity event |
| PRP-004 | Loaf | Spent EP019; no automatic refill |
| PRP-005 | Sword | Lost EP025; located EP060 but not recovered |
| PRP-006 | Crown | Abandoned EP039; do not reappear as worn regalia |
| PRP-007 | Offering table | Recurring ka / provision visual anchor; state must match episode ledger |
| PRP-008 | Shabti figures | Use only in the episode contexts specified by the slate and source matrix |

## Production order

1. **Reference lock:** assemble a source packet for each character, environment and recurring prop. Record museum/institution, object or image identifier, date range, material, provenance, URL and uncertainty.
2. **Identity consistency tests:** create front / profile / three-quarter / expression and scale references for characters only after the period-neutral versus period-specific design boundary is resolved.
3. **Environment master tests:** establish reusable master views for environments, then validate spatial continuity against the storyboard packet.
4. **Prop state tests:** create clean, damaged, transferred, lost, spent and abandoned variants only where the continuity ledger requires them.
5. **Episode assembly:** map every storyboard shot to reusable masters plus shot-specific deltas. Avoid regenerating a character identity for every episode.
6. **Motion and render tests:** approve one representative short scene before scaling across 150 episodes.

## Provenance record required per generated asset

Every asset record must include:

- Asset ID and immutable version.
- Character / environment / prop family.
- Prompt and model identifier.
- Reference-source URLs and institution/object identifiers.
- Which visual details are evidence-based, composite, or invented.
- Episode and storyboard-shot references.
- Character / prop / environment state at time of use.
- Generation job ID and resulting media ID / URL.
- Review status: UNMEASURED, PASS, FAIL, BLOCKED or INCONCLUSIVE.
- Reviewer notes and superseded version, if any.

## Historical integrity checks

- Do not fabricate hieroglyphic text. Use blank or abstract marks until inscriptions are verified.
- Do not merge Amduat, Book of Gates, Book of the Dead and Pyramid Texts into one visual source.
- Keep Aaru distinct from the Duat passage sequence.
- Represent Zep Tepi through primordial-water / emergence / differentiation imagery, not a physical time portal.
- Keep Heliopolitan, Hermopolitan and Memphite creation frames distinct.
- Do not label a composite costume, tomb, vessel or ritual object as a faithful reconstruction without dated, specific references.

## Current gate

- Textual storyboards: 150 episodes / 760 planned shots, draft.
- Character model specifications: 8 registered, draft.
- Environment specifications: 19 registered, draft.
- Asset generation jobs: 0 verified in this register.
- Final illustrated boards: 0 verified.
- Animation / episode renders: 0 verified.
- Phase 6 status: **PREPARATION PASS · GENERATION BLOCKED / UNMEASURED**.

## Audit checklist

- [x] Asset families and reusable masters identified.
- [x] Character and environment IDs match the existing bibles.
- [x] Known continuity-sensitive props captured.
- [x] Provenance and review fields specified.
- [x] Historical guardrails carried forward.
- [ ] Period-specific reference packet approved.
- [ ] Generated asset IDs and results attached.
- [ ] Character / environment consistency tests passed.
- [ ] Shot-to-asset mapping audited across all 760 planned shots.


## 2026-12-20 · Machine-readable asset queue

A 43-item reusable asset plan is now registered in the Studio world estate and Asset Library as a JSON plan document: 8 character identity masters, 19 environment masters, 8 recurring props and 8 visual motifs. Every item is marked planned, not generated and not approved. The 760 shot records remain unmapped to reusable asset IDs until episode/shot dependency review. The JSON document is a planning artifact, not media.


## Visual reference research update

A separate `visual-reference-register-v1.md` now records museum object IDs, dates, materials, provenances, textual-tradition boundaries and asset-specific use limits for ba iconography, Amduat, Book of Gates, Book of the Dead judgment scenes, shabtis and heart scarabs. These are reference examples from different periods, not a selected dynasty or a unified style. The remaining environment and prop references are still open; no asset is approved by the register.


## Reference-linked asset plan coverage

The 43-item asset plan now carries contextual reference IDs for 12 assets across ba iconography, embalming vessels, Duat/solar-journey imagery, Book of Gates, judgment scenes, Aaru, separate creation frames, Ptah/Memphis, and shabti figures. Twenty-seven assets remain without direct reference links. Reference IDs do not constitute a period lock or approval.


## Expanded visual reference coverage

The reference-linked plan now covers 16 of 43 reusable assets. New contextual sources were added for a Ramesside palace throne-platform tile, Tutankhamun's embalming cache linen, Sokar funerary figures, the Fields of Iaru, an Old Kingdom mastaba tomb, and a Middle Kingdom/Early New Kingdom offering table. These examples remain period-specific and do not select the project's final historical frame.
