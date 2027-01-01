# CinemaSwarm source-to-delivery engine — EP001 acceptance slice

## Scope and runbook

The native Studio remains the production center. The first adapter covers **Through the Dust**, keeping all three 50-episode seasons isolated from the other worlds. It reads existing Studio data and source revisions; it does not replace them. A draft is not approved or rendered media.

From the repository root:

```sh
npm ci
npm run test
npm run build
npm --workspace cinemaswarm-studio-ui run production:registry
npm --workspace cinemaswarm-studio-ui run production:slice
npm --workspace cinemaswarm-studio-ui run production:inspect
```

The slice needs Node.js 22+, FFmpeg (drawtext, libx264) and ffprobe. It writes an 85-second silent text-card proof, six planning evidence files, checksum receipts, machine-readable stage status, and probe results. The runner resumes from verified receipts and reruns stale dependencies; the generic dispatcher also supports per-stage checkpoint persistence and isolated failures. No paid provider calls are made.

Adding a correctly scoped and validated native production-packet module, then regenerating the registry, allows automatic draft attachment without writing a new migration. Existing local packet edits and legacy continuity migrations remain intact. The source packet Markdown inventory is discovery, **not** automatic semantic conversion. Native Studio Episodes exposes the draft coverage, selected manifest/graph export and EP001 preview.

## Dependency graph

```mermaid
flowchart TD
  A[Source inventory] --> B[World contract] --> C[Season contract] --> D[Script draft] --> E[Textual storyboard] --> F[Production packet]
  F --> G[Silent timing preview]
  F --> H[Creator canon approval]
  H --> I[Historical QA]
  I --> J[Approved visual assets]
  I --> K[Approved audio stems]
  J --> L[Rendered shots]
  L --> M[Episode master]
  K --> M
  M --> N[Master QA] --> O[Archive manifest] --> P[Delivery receipt]
  H --> Q[Interactive adaptation]
```

| Stage | Required evidence |
| --- | --- |
| Source through packet | Scoped source hashes; world/season/script/storyboard/packet evidence with correct IDs and dependency links |
| Timing proof | Playable MP4, contiguous 6-shot duration, video decode and checksum; not an approved animatic |
| Canon approval | Creator decision on the source variant; explicit approved revision |
| Historical QA | Specialist review with sources and fictional-vs-attested distinctions |
| Assets | Approved identity-consistent character, setting, wardrobe and prop records with provenance |
| Audio | Approved dialogue, recurring and evolving score, ambience/SFX and stems; rights/provenance |
| Shot rendering | Validated shot clips using locked references and durations |
| Assembly | Audio/visual master, actual playback, timing and synchronization |
| Master QA | Visual, sound, continuity, source and technical sign-off |
| Archive and delivery | Manifest with source and media hashes, explicit publication receipt |
| Game adaptation | Playable interactive build and acceptance checks; distinct from film delivery |

## Verified coverage, not completion

Fresh seed initialization: 150 draft episodes, 760 textual storyboard panels, 150 source annotations, 150 continuity records, 300 cue plans, 24 structured native packets, 58 standalone packet documents, 58 standalone alternate screenplays. No final playable or published episode is verified by this compiler. The native migration tests verify actual source flags and references rather than stale counts. Some source docs overlap native packet modules; count them separately.

EP001 source fork: the consolidated Studio draft begins with a cup rolling in a royal chamber, the motionless Pharaoh, visible Henu and an orbiting ba. The alternate standalone screenplay begins amid a feast, with Henu initially voice-only and a ba reflection. The existing six Studio shots follow the first variant. Both are preserved. Originally the Studio branch was used only for the timing proof; on 2026-12-31 EST the creator selected this native narrative, with the alternate preserved as noncanonical. See the recorded decision adapter below. The preview has no illustrated motion, recorded dialogue, score or final media. Existing First Threshold concept art remains pending review.

## Boundaries and next milestone

This is a reusable planning compiler and bounded local dispatcher, not a production-ready background daemon, full Markdown-to-native packet converter, automatic historical expert, game generator, or multimedia provider integration. The approval and provider methods must be implemented with trusted evidence verifiers; the supplied local runner deliberately refuses to verify them. Preserve the existing provider budget/approval rules and canon, with no spontaneous spending. Following creator canon reconciliation on EP001, the next step is specialist review, then scoped real asset, voice, music, shot, edit and master validation. Only scale execution after that full acceptance slice passes.

## Creator decision adapter (2026-12-31 EST)
The creator selected the native Studio screenplay for EP001. The separate standalone version remains archived as a noncanonical draft. `duat-ep001-canon-decision.json` records the creator authorization and SHA-256 of the narrative revision (world, season, inventory, script, storyboard, packet, and continuity). The runner rechecks this revision and the decision artifact before issuing the creator receipt; any narrative change requires renewed approval. The decision does not represent a cryptographic user signature. Source/packet draft labels intentionally remain draft-only. Studio exposes the selection only when its workspace revision matches.

Historical QA remains independently reviewable: see the EP001 historical review dossier and media preflight. No specialist approval has been fabricated and the runner does not execute paid generation.
