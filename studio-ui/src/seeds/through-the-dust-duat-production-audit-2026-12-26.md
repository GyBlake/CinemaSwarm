# Through the Dust: The Pharaoh's Passage — production audit

**Audit date:** 2026-12-26  
**Repository:** GyBlake/CinemaSwarm  
**Branch:** world/through-the-dust-duat-150ep-20261218  
**Audit basis:** Read-only inspection of the branch's current source files and Studio database import code. This is a repository-source audit, not a live browser/database audit.

## Canonical scope

- 150 episodes, 3 seasons × 50 episodes.
- Target runtime: 1–2 minutes per episode.
- World ID: `world-through-the-dust-duat`.
- Fictional composite Pharaoh; historical identity remains unassigned.
- Separate canon boundary from Nexus Genesis, Phantom Kernel, and Jelani.

## Verified artifact inventory

| Layer | Repository evidence | Audit result |
|---|---|---|
| World genesis | `duat-studio-seed-v1.js` world index, premise, season map, entities, historical guardrails | Present as structured seed; not a fully approved world bible |
| Episode architecture | 150 episode records in `DUAT_EPISODE_SEED_V1` | Present; architecture records, not scripts |
| Screenplays | `duat-script-seed-v1.js` contains 150 first-pass screenplay draft records; EP001 now has explicit source/packet/mechanic links and a final-image beat | Present; explicitly unapproved. EP001 repair does not approve the script or generalize to EP002–150 |
| Script evidence | A separate source-annotation module contains 150 episode-level records, all UNMEASURED pending specialist review. A separate mechanics registry and per-episode production packets exist. The screenplay seed's embedded audit counters are not a complete measure of linked records; EP001's stale flags were reconciled and re-fetched, but the remaining 149 records have not been reconciled individually | Source dossiers and mechanics exist; linked evidence review remains open |
| Storyboards | Eight storyboard modules cover ranges 001–150; module comments and records classify these as textual shot plans/drafts, not final art | Textual storyboard layer present; panel count and full shot coverage require structural audit; no illustrated boards established |
| Continuity | `duat-continuity-seed-v1.js` contains 150 episode-level state-delta records | Draft state ledger present; audits remain unmeasured and require adjacent-episode validation |
| Audio | `duat-audio-cue-seed-v1.js` contains 150 score plans and 150 SFX plans | Cue plans only; no recorded audio or approved continuous score master |
| Asset planning | `duat-asset-plan-v1.js` defines 43 planned assets | Plan only; module explicitly says no media files generated |
| Visual direction | Visual direction bible and visual reference register imported by Studio | Direction/research documents only; no approval implied |
| Production packets | Repository imports production packets EP001–EP008 | Detailed packet work currently bounded to opening eight episodes; packets are drafts |
| Render/edit | No evidence in the inspected import path of 150 rendered episode masters | Not verified; do not claim rendered masters |
| Delivery/archive | No verified 150-episode published archive or delivery manifest | Not verified |

## Import behavior verified in `studio-ui/src/db.js`

The Studio migration imports the 150 episode architecture records, 150 first-pass script records, storyboard batches covering 001–150, continuity records, score/SFX cue plans, the 43-item asset plan, and opening production packets. The migration metadata explicitly labels several of these as plans/drafts rather than final media. Importing a record into IndexedDB is not equivalent to generating or publishing its media.

## Gate assessment

- World genesis: **PARTIAL** — seed and guardrails exist; creator locks and complete source-backed world bible remain open.
- Season architecture: **PARTIAL** — 3 × 50 structure exists; detailed season-level causal/character arcs need review.
- Episode scripts: **DRAFTED, NOT APPROVED** — 150 first-pass drafts exist; evidence and mechanics audit reports zero source notes and zero game-mechanic entries.
- Storyboards: **TEXTUAL DRAFTS** — modules span all episode ranges; not final illustrated storyboards.
- Audio/music: **PLANNED, NOT RECORDED** — 150 score and 150 SFX cue plans; no recorded audio.
- Assets: **PLANNED, NOT GENERATED** — 43-item queue; no generated asset set established by this audit.
- Rendering/editing: **UNMEASURED / NOT VERIFIED**.
- Continuity: **DRAFT DELTAS, UNMEASURED** — 150 state records, no verified 150-link continuity pass.
- Narrative/historical/visual/technical QA: **NOT PASSED** — specialist review and evidence remain open.
- Delivery/archive: **NOT VERIFIED**.

## Latest bounded work units — EP001 and EP002 (2026-12-27)

- EP001 bounded audit: [through-dust-ep001-bounded-source-audit-2026-12-27.md](through-dust-ep001-bounded-source-audit-2026-12-27.md). Script seed repaired and metadata re-fetched; final-image text, source note, production packet and BA-01 mechanic links verified. EP001→EP002 handoff independently re-performed; continuity ledger updated. Commits: `2d677f2b6b89cec00a5e93b7ea49bffdc58b2fc5`, `2deb1a0705cff57dece0641549d0a3129c57014e`, audit/ledger commits recorded in branch history.
- EP002 bounded audit: [through-dust-ep002-bounded-source-audit-2026-12-27.md](through-dust-ep002-bounded-source-audit-2026-12-27.md). Added scholarly support for the broad ren/name learning focus while retaining the gate test as dramatic invention. Reconciled screenplay metadata and final-image text; verified source-note, packet and REN-01 links; independently re-performed EP002→EP003 handoff; updated continuity ledger. Commits include `718fe9e9cd7e654309cdef9acdad911b83de3649`, `de679b8f8b0dc6d072a034f0943ede7ded97fef4`, `dbaafcfcf071e5352946c80783518a666a39ca87`, and audit record commit `6290c87cc8a5a4a7ea0be0cbb4e9268b8c691a3e`.
- Both episodes remain **UNAPPROVED**. Specialist review, creator period lock, playtesting, approved art, audio recording and media production remain open.
- Repository integrity issue: the generated script seed references an opening-five Markdown source path that is absent at the expected location. Preserve this as an unresolved provenance defect.

## Immediate next work unit

Audit EP003 source claims, script, production packet, game mechanic, storyboard, continuity and audio. Repair only against inspected linked artifacts, then re-perform EP003→EP004. Continue in sequence. Resolve the missing opening-five source document before treating any generated script module as canonical.

## Ledger discipline

A gate may advance only on inspectable artifacts and recorded checks. Repository documentation, generated assets, playable rendered masters, and published episodes must be counted separately. Any missing or unmeasured field remains explicitly UNMEASURED, not PASS.
