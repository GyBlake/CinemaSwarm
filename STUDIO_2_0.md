# CinemaSwarm Studio 2.0

A local-first, multi-page production workspace prototype for CinemaSwarm. This branch is additive: it does not modify the existing production CLI or the repository's default branch.

## Product structure

- **Overview:** workspace pulse, active world, current episode, sequence preview, and module navigation.
- **Worlds:** create and edit world bibles with a premise, genre, canon, and line-by-line guardrails.
- **Characters:** store invariant identity, canonical appearance, voice/performance reference, abilities, relationships, and baseline wardrobe/equipment separately from mutable state.
- **Character continuity:** log wardrobe, body condition, equipment, carried items, and change notes against an episode or exact panel.
- **Episodes:** create and track episodes against a world.
- **Panel Board:** sequence panels with story beats, camera/staging direction, sound direction, and production status. Export a TSV shot list.
- **Asset Library:** import image, audio, video, and reference files; search and filter the registry; remove media.
- **Sound Studio:** arrange ambience, continuous score beds, dialogue, foley, and transitions on episode-scoped timelines; audition imported clips locally with gain, fades, looping, and dialogue ducking; attach audio files and export an editorial cue sheet.
- **Review & Governance:** separate narrative, canon-integrity, and visual-continuity review records with status, evidence notes, and explicit save actions.
- **Cloud & Sync:** Supabase magic-link authentication, remote project registry, and explicit local-to-cloud workspace push with private binary-media upload.

## Canonical continuity seed: Jelani · The Abyssal Sovereign

The Studio imports the uploaded **CINEMASWARM // WORLD SEED 001** through an additive, versioned IndexedDB migration. The first app load after this commit adds the structured world dossier, 17 character profiles, the six Season One narrative movements, 27 ordered story beats, Episode 01's eight-shot opening storyboard, Jelani's opening character-state record, and three distinct review gates for every seeded Episode 01 panel.

The migration preserves the existing Episode 05 working-title record, its three panels, its score/ambience briefs, any existing local assets, and existing reviews. It does not clear local workspace data. A migration marker makes the import idempotent, so reopening the Studio does not duplicate the seed, characters, panels, states, or review records.

The expandable World Bible dossier includes the seven maritime domains, Ascension Registry and its measurements, the seven cultivation ranks, Abyss Body characteristics and risks, beast-core bestiary and non-lethal progression principle, Astral Maritime Navigation stages, Nexus readout and protagonist-only visibility, detailed Season One story sequence, political court and reform campaign, Jelani's psychological progression, supporting-cast trajectories, coronation/new imperial compact, final voyage, continuity contracts, film-crew structure, scene-production contract, music identity by environment, and seven-season franchise horizon.

**Canon boundaries:** Jelani begins at eighteen in a poor outer-archipelago fishing settlement. His Registry result is exactly `CLASSIFICATION: UNDETERMINED`. His original ambition is high-seas trade and maritime independence, not territorial rulership. The Crown brands him a pirate; he initially insists he is a trader and later reclaims pirate as maritime freedom, not lawlessness. The extended solar eclipse enables his prison escape but does not awaken the Nexus. The Nexus and Abyss Body activate only at his near-death abyssal crossing after the hurricane. The interface is perceptible to Jelani alone. Navigation progresses Water → Land → Sky → Celestial → Dimensional → Destiny.

**Approval and production boundaries:** Source-linked images are unapproved visual direction only. Jelani's approved primary identity image, voice, exact wardrobe/equipment, and supporting-cast visual references remain open approval locks. Episode 01 has no locked final runtime or exact cue timings in the source. Its panel-level sound direction and the environment music map are populated as editorial briefs; the Sound Studio timeline still needs timing against an edited cut. No generated character images, voice tracks, audio, mastered mix, or completed episode are claimed.

## Data and persistence

The browser's local-first data adapter stores structured records and imported media in IndexedDB (`cinemaswarm-studio`). Stores are versioned in `studio-ui/src/db.js`:

- `worlds`
- `characters`
- `episodes`
- `panels`
- `characterStates`
- `assets` (metadata plus the original `Blob`)
- `cues`
- `reviews`

Deleting a world or episode removes its dependent panels, reviews, and sound cues. Deleting a panel removes its review records and panel-specific cues.

The **Backup** action exports a ZIP archive containing all eight structured registries plus original imported media binaries. Backup format version 2 also restores version 1 archives by initializing the character registries as empty. **Restore** validates the archive manifest and media payloads, asks before replacing the current local workspace, then restores the registries in a single IndexedDB transaction. The JSON manifest and Asset Library registry exports remain available for inspection, but they do not contain media binaries.

**Important:** IndexedDB is browser-profile-local and remains the local editing source. Clearing browser site data can remove local project records and media, so keep ZIP backups. An optional Supabase integration supports authenticated project storage and an explicit one-way local-to-cloud snapshot push after the migration and browser credentials are configured. It does not yet provide cloud-to-local pull, concurrent-edit reconciliation, real-time collaboration, or remote deletion of cloud-only rows.

## Run locally

Requirements: Node.js 22+ and npm.

```bash
cd studio-ui
npm install
npm run dev
```

For a production bundle:

```bash
npm run build
npm run preview
```

A GitHub Actions workflow runs the backup/restore archive tests and builds the app on pushes and pull requests affecting `studio-ui/`.

## Vercel deployment

This repository contains two applications: the original Python CLI at the repository root and the Studio 2.0 Vite application in `studio-ui/`. The recommended Vercel configuration now supports deploying from the repository root (`./`): a root npm workspace exposes the Studio build script, and root `vercel.json` explicitly selects Vite, installs the `studio-ui` workspace, and publishes `studio-ui/dist`. This prevents Vercel from attempting to identify the Python CLI as the frontend. For a project whose Root Directory is explicitly set to `studio-ui`, a matching nested `studio-ui/vercel.json` is also present.

For the current recovery, use the repository root (`./`) and let the root `vercel.json` control install, build, and output settings. Remove conflicting dashboard Install Command and Build Command overrides. Use a separate Vercel project and deploy the `studio-2-0-architecture` branch as a Preview. This does not replace the existing ChatGPT-hosted CinemaSwarm site.

## Supabase application connection

The Studio UI has a browser-side Supabase client using PKCE magic-link authentication, project creation/selection, project-scoped upserts using stable `client_key` values, and uploads into the private media bucket. Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_SUPABASE_STORAGE_BUCKET` in `studio-ui/.env.local` or the deployment environment after applying the SQL migration. The `Cloud & Sync` page performs an explicit local-to-cloud push. It does not yet pull remote changes or reconcile concurrent edits. A retry uses the same local client keys and updates matching rows without deleting cloud-only records. Storage uploads are retryable to deterministic project/asset paths.

The Supabase account connection in ChatGPT is separate from the JavaScript client running in the browser. The project URL and public publishable key must be configured for the app. The service-role key must never be included in browser code or a `VITE_` variable.

## Cloud synchronization boundary

The Studio browser client supports Supabase magic-link authentication, project listing/creation, and a user-confirmed local-to-cloud snapshot push. Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and optionally `VITE_SUPABASE_STORAGE_BUCKET`. The cloud push upserts content by stable per-project client keys, uploads original media to the private bucket, and populates project-scoped character-reference, character-state evidence, and media-provenance joins. Preflight validation catches missing or cross-episode local links before remote writes begin.

This is currently **one-way**: local → cloud. There is no pull/sync from cloud to browser, conflict resolution for simultaneous edits, real-time collaboration, or remote deletion of cloud-only rows. The SQL migration is validated by a disposable PostgreSQL 17 CI service but has not been applied to the user's Supabase project. The existing local IndexedDB workspace remains the source until the intended project migration is explicitly run.

## Architecture path to production

The next backend boundary is explicit:

1. Keep source canon, application code, schemas, and review definitions versioned in Git.
2. Move media binaries to durable object storage (Git LFS for selected canonical assets or an S3-compatible media store for production).
3. Move searchable records and workflow state from browser IndexedDB to a database with stable IDs and version history.
4. Add authentication, project/role permissions, audit receipts, and safe multi-user writes.
5. Connect generation tools through job records with provenance, seed references, prompt/version receipts, and explicit artifact outputs.
6. Keep narrative review, visual continuity review, creator approval, and any external authentication as distinct gates.

## Current boundaries

- The app is a local-first prototype with an initial Supabase push path, not yet a fully synchronized multi-user production SaaS application.
- No image or video generation is triggered by the interface. Sound Studio can locally audition imported audio clips, but it does not render or master a final soundtrack.
- In local-only mode, imported media stays in the current browser. An explicit Supabase push can upload original media to the private project bucket.
- The visual world artwork is abstract interface art, not a claim to be Jelani canon imagery.
- The existing ChatGPT-hosted CinemaSwarm URL is not connected to this repository through the available editing path. This branch does not directly change that deployed site.


## Screenplay, casting reference, and opening camera coverage

The current Studio has a dedicated **Script** workspace. Episode 01, *The Unclassified*, is loaded as an eight-scene screenplay draft aligned one-to-one with the eight opening storyboard panels. Scene editing covers action, dialogue, internal thought, performance/blocking, sound/music, continuity, and camera/staging. It exports to text and synchronizes changed scene content and camera plans back to the matching Panel Board record. The scene-level camera fields include source direction, framing, lens/focal intent, movement, composition, focus/depth, lighting, and shot coverage.

This is an opening-scene draft and camera plan, not an invented final runtime. The original World Seed 001 does not assign Episode 01 a final runtime or exact timecodes. Proposed lens and coverage detail is explicitly labeled **Proposed · editable** until reviewed.

Cross-chat continuity recovery identified Jelani_Season_1_Studio.json (November 26, 2026). Its approved-cast SHA-256, 1e6851457f1944c7c024e896d89a2622e144492dbbfcf14c3837433eda37f9d4, exactly matches the recovered primary casting reference. A display-sized WebP rendition is bundled in the app's local seed and attached to Jelani's profile. The full-resolution PNG and supporting turnaround files are included in the separate **CinemaSwarm Jelani Authorized Reference Pack** archive.

The primary reference's costume is a royal-vision look. It is approved as Jelani's actor/face identity anchor only; it must not be copied as the opening fisherman wardrobe. Six other recovered turnaround studies are marked candidate/unapproved until individually reviewed. The seventh file in that set is byte-identical to the approved primary image, not a separate angle approval.

The newer December 9 World Seed 001 governs the active screenplay. The older November script remains archived because it contains superseded age/opening/occupation and story-event details. Current opening canon remains: Jelani is eighteen, a fisherman's apprentice, receives CLASSIFICATION: UNDETERMINED, and has not awakened Nexus in Episode 01. Nexus activates only at the established near-death abyssal crossing after the hurricane.

The production migration is additive and repair-capable: it backfills missing world/cast/Episode 01/storyboard/review/casting-preview records even when older migration markers already exist. It preserves customized records and the prior Episode 05 work; it does not clear the browser database. Supporting-cast visual approvals, voice identity, final sound assets, and full-resolution app upload still require their respective production steps.


## Image approval workflow

Image decisions live on each image card in the Asset Library, not on the panel's general production status. The creator can mark an image as Pending review, Approved, Needs revision, or Rejected; add review evidence; assign the image role; and link it to an episode, panel, and character. Each recorded decision appends an audit-history entry. Character links are mirrored into the character dossier's referenceAssetIds list. New image imports default to Pending review; older records are migrated without replacing existing decisions or binaries. Approval data is stored in the same local asset record and therefore travels with full workspace backups.
