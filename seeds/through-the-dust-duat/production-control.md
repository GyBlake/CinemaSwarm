# Through the Dust — Production Control

**World ID:** world-through-the-dust-duat  
**Production target:** 150 episodes × 1–2 minutes; 3 seasons × 50 episodes  
**Working branch:** world/through-the-dust-duat-150ep-20261218  
**Current phase:** Phases 3–6 — episode packet expansion, asset population and continuity QA  
**Status:** ACTIVE / DEVELOPMENT INCOMPLETE

**Latest repository audit:** The target branch's latest CI-verified code state is `a8100c7ee9fe1ebb036e76340b3c5a64335715ac`; GitHub Actions run `50724401101` passed Studio tests, frontend build, Python compilation and Python tests. All 150 source-annotation dossiers are present and imported, but remain UNREVIEWED. All 150 game-mechanic drafts are imported, but none are playtested or approved. EP001–008 have native production packets with packet-specific mechanics and draft visual direction. The Studio estate contains 760 textual storyboard shot plans, 300 planned score/SFX cues, 43 reusable asset plans (16 reference-linked, 27 open), 16 one-shot dependencies and one generated First Threshold environment concept preview in the Asset Library as Pending review. One evidence-bound society role template (`SOC-EMBALMING-WORKCREW-001`) is registered. Local continuity checks pass for EP001–008; full handoffs pass for EP001→EP005 and EP007→EP008. EP005→EP006 crossing terms and EP006→EP007 gate-to-road causality remain UNMEASURED; EP008→EP009 remains UNMEASURED. No illustrated boards, approved final assets, recorded audio masters, rendered episode masters or published episodes are verified. Audio generation remains blocked by the previously recorded credit shortfall.

## Governing definition of gestation

Develop the series layer by layer, stage by stage, phase by phase. Every stage inherits the approved state of earlier stages. The series is one continuous narrative organism, not 150 disconnected assignments.

No phase may be marked PASS because a plan exists. PASS requires the actual deliverables and evidence that their acceptance checks have been completed. Preserve prior work; revise it through explicit, traceable changes rather than silently replacing canon.

## Immutable production scope

- 150 numbered episodes, 001–150.
- Three seasons, 50 episodes each.
- Each episode is designed and timed for 1–2 minutes.
- Every episode must carry narrative, character, historical-learning, game-mechanic, visual, audio, and continuity functions.
- End-to-end production includes world genesis, season architecture, complete scripts, storyboards, assets, music/audio, rendering/editing, continuity, QA, delivery, and archive.
- Continuous evolving music is a core production requirement, not optional decoration.
- Human review is required before publication.

## Phase gates

| Phase | Required outputs | PASS evidence |
|---|---|---|
| 0. Nucleus | Existing seed audit, canon registry, project control, continuity ledgers | Existing artifacts inspected; scope and authority recorded; no cross-world contamination |
| 1. World genesis | World bible, cosmology/source matrix, realm rules, character bible, visual/sound bibles | Internal consistency review; historical claims mapped to sources; open questions recorded |
| 2. Season architecture | Three season bibles, arc and character trajectories, 150-episode dependency map | All 150 episodes mapped to season turns, character progression, and learning progression |
| 3. Episode gestation | 150 production scripts and episode packets | Each script has timed beats, dialogue, learning/source notes, game mechanic, state delta, shot/sound direction, cliffhanger, continuity check |
| 4. Storyboards | Shot-by-shot boards and approved visual direction for all episodes | Board coverage matches every approved script; visual continuity checked |
| 5. Audio/music | Series score bible, recurring motifs, episode cue sheets, voice and SFX plans | Every episode has a coherent audio plan; musical identity and transitions tracked |
| 6. Asset production | Character/environment/prop/animation/audio asset registry and approved assets | Required assets exist or are explicitly blocked; versions and provenance recorded |
| 7. Render/edit | Edited and rendered episode masters | Actual playable masters exist and pass duration, sync, image, sound, and export checks |
| 8. Continuity and QA | Narrative, canon/historical, visual, audio, and technical audits | Findings resolved or explicitly blocked; no silent unresolved contradictions |
| 9. Delivery/archive | Season packages, episode masters, metadata, credits, source records, archive manifest | Deliverables verified and archive inventory reconciled |

## Continuity rules

1. The canon registry is authoritative. New material must cite the canon entries it extends.
2. Track character state episode by episode: knowledge, memory, relationships, possessions, abilities, wounds, promises, and spiritual condition.
3. Track world state: location, time/watch, realm, gate status, hazards, allies, provisions, and unresolved consequences.
4. Track audience learning: what has been introduced, demonstrated, reinforced, and deliberately deferred.
5. Track source provenance: attested ancient source, modern scholarship, interpretation, or dramatic invention.
6. Track visual and audio identities with stable asset IDs and version history.
7. Any retcon must include reason, affected episodes/assets, and a repair plan.
8. An episode cannot pass continuity QA until its incoming state matches the prior episode's outgoing state and its outgoing changes are propagated forward.

## Status vocabulary

- PASS: deliverable exists and acceptance checks passed.
- FAIL: deliverable exists but failed one or more checks.
- UNMEASURED: not yet checked.
- BLOCKED: a named dependency prevents progress.
- IN PROGRESS: work is actively being developed.

Never represent UNMEASURED or BLOCKED as PASS. Distinguish repository artifacts from generated media and from published episodes.

## Current verified baseline

- Existing seed: `seeds/through-the-dust-duat/`
- Existing artifacts: series brief, 150-episode slate, world index, 150 first-pass scripts in the legacy-named `opening-five-scripts.md`, 150 source annotations, 150 imported game-mechanic drafts, eight imported episode production packets, 30 storyboard packets containing 760 textual shot plans, three season state ledgers, 300 audio cue plans, 43 reusable asset plans, 16 one-shot dependencies and one pending-review environment concept preview.
- The episode slate is architecture, not 150 complete scripts.
- The opening five are first-pass scripts, not approved or rendered masters.
- Textual shot plans are not illustrated storyboards. No claim is made here that approved final assets, audio masters, rendered episodes, or delivery packages exist.
- Keep this world separate from Phantom Kernel, Jelani, Nexus Genesis, and all other world canons.

## Latest verified execution state (2026-12-20)

- CI run 50724401101 passed Studio tests, frontend build, Python compilation and Python tests.
- Native Studio import: 150/150 source annotations (unreviewed), 150/150 game-mechanic drafts (unplaytested), and EP001–008 production packets with packet-specific mechanics and visual-direction drafts.
- Storyboards: 760 textual shot plans across 150 episodes; eight episode-level visual-direction packets. No illustrated boards are verified.
- Assets: planVersion 1.7.0, 43 reusable plans, 16 reference-linked, 27 open, 16 one-shot dependencies. One 256×144 First Threshold environment concept preview is imported into the Asset Library as Pending review. It is not a historical reconstruction, approved canon or a final master.
- Society: one evidence-bound embalming-workcrew role template. Additional character/companion life-cycle, jurisdiction/permission and society templates remain open.
- Continuity: EP001→EP002, EP002→EP003, EP003→EP004, EP004→EP005 and EP007→EP008 PASS. EP005→EP006 visual bridge PASS but crossing terms UNMEASURED; EP006→EP007 visual bridge PASS but gate-to-road cause UNMEASURED; EP008→EP009 UNMEASURED.
- Audio: 150 score and 150 SFX/ambience plans exist; no recorded masters. The authorized prototype remains blocked because the available balance is below the rounded service charge.
- Rendering and delivery: no playable episode masters or published episodes are verified.



## Studio integration audit (2026-12-20)

- Implemented `duat-production-import-v1` as an additive IndexedDB migration in `studio-ui/src/db.js`, backed by `studio-ui/src/seeds/duat-studio-seed-v1.js`.
- The migration imports 150 ordered episode architecture records (50 per season), the machine-readable world index, the complete episode dependency-map source text, and two source-derived cast profiles (The Pharaoh and Henu). Existing creator records win; stable IDs and a migration marker make repeat initialization idempotent.
- Added a regression test for 150 records, exact 3 × 50 allocation, sequential numbering, architecture-only script status, cast scope and idempotence.
- This is a native Studio estate import, not a script-completion or media-production pass. The imported episode records explicitly remain architecture-only; no storyboard panel records, generated media, recorded audio, rendered masters or published episodes are claimed.
- CI run `50717406484` was queued for commit `50f6be056e2e1d8dd2cdfa6b0a58ec9f9d324c89` at the time of this log update. The import acceptance test is pending its result.

## Studio integration audit (2026-12-19)

- Verified: `studio-ui/src/db.js` contains an idempotent `duat-world-registry-v1` migration that registers `world-through-the-dust-duat` without overwriting an existing world.
- Verified gap: the subsequent `full-world-source-import-v1` `worldDefinitions` array includes Jelani, Nexus Genesis, and Phantom Kernel, but omits Duat. The source import bundle `studio-ui/src/seeds/world-source-import-v1.js` contains no `seeds/through-the-dust-duat/` paths. Consequently the current code does not embed the Duat dossier or materialize its 150 episodes, scripts, 750 shot plans, characters, cues, and asset metadata as native Studio records.
- `studio-ui/src/navigation.js` lists the Duat world in the canonical world map, but navigation/map presence is not proof of populated Studio records.
- The branch source does not establish that the private hosted CinemaSwarm site has been updated. No deployment was performed or verified in this audit.

## Daily execution protocol

At each scheduled work session:

1. Re-read this control file and inspect the current branch and seed before editing.
2. Identify the earliest incomplete or failed dependency. Do not skip ahead around it.
3. Complete a bounded, meaningful unit of work in that phase.
4. Update the relevant canon, character, world, episode, source, asset, or QA ledgers.
5. Run structural and continuity checks appropriate to the change.
6. Commit the work to the working branch with a descriptive message.
7. Report exact changed files, checks run, results, blockers, and the next dependency.
8. If a tool, credential, human approval, or rendering environment is unavailable, record the blocker accurately; do not simulate completion.
9. Stop advancing a phase if its acceptance criteria fail. Repair first.

Continue until all phases pass and the full 150-episode deliverable set is verified. Do not close the project merely because the daily session ends.


## 2026-12-19 audio generation gate
- **Status:** BLOCKED · insufficient available Higgsfield credits.
- User explicitly authorized the previously quoted 13.08-credit 90-second instrumental prototype.
- Submission attempted with `elevenlabs_music_v2_5`, 90 seconds, instrumental. Service rejected before job creation: out of credits on the free/null plan.
- Post-rejection balance check: 10 credits; the service's rounded charge for this request is 14 credits.
- No job submitted and no credits spent.
- **Gate rule:** do not downgrade the model, alter duration, or spend a different amount without explicit approval. Continue independent no-cost preparation and audits; resume actual score generation when sufficient authorized credits are available.


## 2026-12-20 · Studio estate population update

The native Studio import now contains 150 Duat episode architecture records and two source-derived cast profiles. The episode import's GitHub Actions verification passed in run `50717491820`. A separate incremental storyboard migration imports 110 textual shot records for EP001–020; its CI verification is pending run `50717539197`. This is partial Studio population: storyboard packets EP021–150, complete screenplay records, episode-level character/world states, illustrated panels, approved visual assets, audio masters, rendered masters and publication remain incomplete. The paid audio prototype remains blocked by the previously documented insufficient-credit result; do not alter the quoted generation parameters without approval.


## 2026-12-20 storyboard estate correction

A fresh parse of all 30 canonical storyboard packets found 760 markdown shot rows, superseding the earlier 750-row count. All 760 rows are now represented as native Studio panel records linked to 150 episode architecture records. The import remains textual planning data only; illustrated panels, approved image assets, animation and renders are still unmeasured. GitHub Actions verification for the full panel import is pending.


## 2026-12-20 continuity data import

The Studio estate now receives 150 episode-linked draft continuity records from the three season state ledgers. These preserve the authored state deltas, learning beats, sound handoffs and next hooks while retaining the source audits as UNMEASURED for final canon continuity. They are not a completed end-to-end continuity audit. CI verification is pending.


## 2026-12-20 audio cue-plan population

Studio now imports 150 score cue plans and 150 SFX/ambience cue plans with provisional timing and cross-episode handoff notes. The score plan preserves the approximately 90% continuous-music target and motif evolution. These are editorial plans only: no music, voice, SFX or mixed audio masters are present. Actual generation remains blocked by the documented credit shortfall; no alternate model or spend was attempted. CI verification is pending.


## 2026-12-20 reusable asset plan

The Studio world estate now contains a structured 43-item reusable asset plan and an Asset Library JSON plan document. Scope: 8 character masters, 19 environments, 8 recurring props and 8 motifs. These are planned/unapproved items, not generated media. The 760 storyboard shots have not yet been mapped to asset IDs. Source-specific reference packets and Creator approval locks remain dependencies before final visual generation.


## 2026-12-20 verification update

GitHub Actions run `50718385535` passed the Studio test job. The native Studio import now covers 150 episode architecture records, 760 textual shot plans, 150 draft continuity states, 300 planned score/SFX cues and a 43-item asset plan. Visual reference research is linked to 12 of those 43 assets; 31 still lack direct reference packets. All media-generation, recording, rendering and publication gates remain open. Latest reference-plan refresh CI is pending.


## 2026-12-20 script-set audit

The 150 first-pass scripts exist and are imported into Studio as unapproved drafts. The screenplay gate remains incomplete until per-script source provenance, explicit game mechanics, scene-format review, visual-direction reconciliation and incoming/outgoing continuity QA are completed. Do not mark Phase 3 PASS based on draft count alone.


## 2026-12-20 source annotation progress

The 150 first-pass scripts are imported into Studio and CI-verified. Per-episode source annotations now exist for EP001–020, with 130 remaining. These notes explicitly separate material evidence, primary text, scholarly interpretation and dramatic invention. All 20 remain UNMEASURED pending specialist review. Explicit game-mechanic fields remain absent across all 150 scripts; Phase 3 is still incomplete.
