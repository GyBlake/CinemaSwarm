# CinemaSwarm Studio UI

CinemaSwarm Studio is a local-first production workspace for worldbuilding, character continuity, episodic storyboards, media provenance, sound planning, and production review.

## Run locally

Requirements: Node.js 22+ and npm.

```bash
cd studio-ui
npm install
npm run dev
```

For a production build:

```bash
npm run build
npm run preview
```

## Workspace modules

- **Overview:** current world, episode, production status, and workspace navigation.
- **Worlds:** premise, genre, canon, and explicit guardrails.
- **Characters:** stable identity, canonical appearance, voice/performance references, abilities, relationships, and baseline state.
- **Episodes and Panel Board:** episode structure, story beats, camera/staging, sound direction, panel media, and shot-list export.
- **Character continuity:** episode- and panel-scoped wardrobe, body condition, equipment, carried items, and evidence.
- **Asset Library:** image, audio, video, and document imports with episode/panel links and provenance.
- **Sound Studio:** episode timelines for ambience, continuous score, dialogue, foley, and transitions; cue timing, gain, fades, looping, dialogue ducking, local audition, and cue-sheet export.
- **Review & Governance:** separate narrative, canon-integrity, and visual-continuity decisions.
- **Cloud & Sync:** Supabase magic-link sign-in, cloud project selection/creation, and explicit local-to-cloud snapshot push.

## Local storage and backups

Structured records and original imported media are stored in IndexedDB in the current browser profile. They are not automatically shared between browsers or devices. Clearing browser site data can remove local records and media.

Use **Backup** to export a ZIP containing the structured workspace and original imported media. **Restore** validates the ZIP and asks before replacing the current local workspace. The JSON manifest export is for structured records and does not contain original media binaries.

## Supabase setup

The browser app uses the public Supabase publishable key and relies on row-level security. Never put a service-role key in browser code or a `VITE_` environment variable.

1. Apply `supabase/migrations/202612010001_studio_core.sql` to the intended Supabase project.
2. Copy `.env.example` to `.env.local` in `studio-ui/`.
3. Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and optionally `VITE_SUPABASE_STORAGE_BUCKET`.
4. In Supabase Authentication URL Configuration, allow the local Studio origin and the deployed Studio origin.
5. Open **Cloud & Sync**, sign in through the magic link, and select or create a cloud project.
6. Review the project selection and explicitly confirm the local workspace push.

The ChatGPT Supabase account connection is separate from the Supabase JavaScript client in this app. Connecting the account in ChatGPT does not inject credentials into the browser bundle.

### Current sync boundary

Cloud sync currently pushes local records and original media to Supabase. It uses stable per-project client keys for retryable upserts and preflights local relationships before writing. It does **not** yet pull remote changes, reconcile concurrent edits, provide real-time collaboration, or delete cloud-only records. A failed multi-table push can be retried, but the entire push is not one database transaction. Keep a ZIP backup before major migrations or sync operations.

## Vercel deployment

This repository contains two applications: the original Python CLI at the repository root and the Vite Studio UI in this directory. The recommended Vercel setup uses the repository root as the project root (`./`) with the root `package.json` npm workspace and root `vercel.json`. The workspace installs the `studio-ui` dependencies and delegates the build to the Studio package; Vercel serves `studio-ui/dist`. This avoids depending on a dashboard Root Directory override.

A second configuration remains in `studio-ui/vercel.json` for a Vercel project whose Root Directory is explicitly set to `studio-ui`. Use one configuration path at a time. For the current recovery, set Root Directory back to `./` (or clear the override), let the root `vercel.json` control install/build/output, and remove any conflicting dashboard Install Command or Build Command overrides. Keep the Vercel project separate from the existing CinemaSwarm site. The Studio can be previewed without Supabase credentials; Cloud & Sync remains disabled until its public Supabase URL and publishable key are configured.

## Jelani: The Abyssal Sovereign · World Seed 001

The Studio imports the uploaded World Seed 001 through an additive, versioned IndexedDB migration. On the first load after this update, the migration adds the full world dossier, 17 character profiles, Season One narrative structure, 27 ordered story beats, Episode 01's eight-panel opening storyboard, Jelani's opening continuity state, and three separate review gates for each new panel. It preserves the prior Episode 05 record and its three panels, existing media, and review records. The migration uses a metadata marker and is idempotent: reopening the app does not duplicate the seeded content.

The World Bible dossier includes the seven maritime domains, Ascension Registry, seven cultivation ranks, Abyss Body traits and costs, beast-core bestiary, private Nexus activation/visibility rules, navigation progression, political court, reform campaign, character arcs, film-crew roles, scene-production contract, music identity by environment, and franchise expansion.

The source does not lock Episode 01's final runtime or detailed cue timings. Panel sound directions and environment music briefs are populated, but exact Sound Studio timing must be set against an edited cut. The linked images in the source are unapproved visual direction only. Jelani's final identity image, voice, exact wardrobe/equipment, and supporting-cast reference images remain approval locks. No character images, voice tracks, generated audio, or mastered soundtrack are claimed as completed.

See [STUDIO_2_0.md](../STUDIO_2_0.md) for the architecture, continuity boundary, and remaining production work.


## Script room and Episode 01 production seed

The Script workspace contains an eight-scene draft of Episode 01, **The Unclassified**, corresponding to the eight opening storyboard beats in the current World Seed 001. It exposes scene action, supplied dialogue, protagonist interiority, performance/blocking, sound direction, continuity, and editable Director of Photography fields. Saving a scene updates the matching Episode 01 panel so the script and board remain connected. The screenplay can be exported as text.

The active draft deliberately does not import the older November 2026 pilot screenplay verbatim: that document contains a superseded version of Jelani's age, opening situation, smuggler identity, and story events. Its provenance remains in the archived Library artifact. World Seed 001 (uploaded December 9, 2026) governs the current opening. Episode 01's runtime remains unassigned because the current source does not specify one.

## Authorized Jelani casting reference

Cross-chat production records recovered the November 26, 2026 Jelani_Season_1_Studio.json manifest. Its approved_cast_sha256 matches the recovered primary casting image exactly: 1e6851457f1944c7c024e896d89a2622e144492dbbfcf14c3837433eda37f9d4.

The app carries a small WebP display rendition of that approved master in the local Asset Library and links it to Jelani's visual identity lock. The full-resolution PNG and six supporting turnaround studies are supplied separately in the recovered CinemaSwarm Jelani image pack. The six additional turnaround studies and four storyboard images/sheets are recorded as creator-confirmed approved references based on the creator's explicit confirmation about the Jelani Panel Production image set. One older low-angle reference is byte-identical to the approved primary casting image and is not imported a second time. The approved portrait is a royal-vision wardrobe image, so it locks recognizable actor/face identity only. It does not lock Jelani's fisherman-era clothing, equipment, voice, or progression costumes.

The migration is additive and repair-capable. It backfills missing world data, character dossiers, Episode 01, storyboard camera plans, review gates, and the casting preview even when an earlier Studio version has already recorded its initial-seed marker. It preserves customized records and existing Episode 05 work; it does not clear the browser database.

## Approval boundaries

- Jelani: one approved primary casting identity reference is linked. Six other turnaround studies remain candidate references until reviewed.
- Supporting cast: profiles are present, but approved visual references are not supplied by the recovered manifest.
- Voice: no approved voice identity or final dialogue takes have been supplied.
- Camera instructions: per-scene lens, framing, movement, focus, lighting and coverage are proposed DOP elaborations, editable and awaiting creator/director review. They are not falsely marked approved.
- Script: the app has an eight-scene opening draft, not a completed full episode script or complete Season One screenplay.
- Sound: directions are briefs; no final rendered music, dialogue, Foley or mastered mix is claimed.


## Image approvals and visual-reference provenance

Every image in the Asset Library has an independent decision: Pending review, Approved, Needs revision, or Rejected. Decisions are recorded explicitly and include a timestamp, reviewer label, notes, and append-only decision history. The asset itself is never modified by an approval decision.

Image records can be assigned an asset role, an episode, a storyboard panel, and a character. Character assignment updates that character's referenceAssetIds relationship. This is separate from the panel's production status and from the Visual Continuity review gate.

New image imports begin as Pending review. Existing image approvals are migrated additively. The recovered Jelani primary casting record remains approved based on its source manifest, with an explicit note that the in-app binary is a display-sized preview derivative rather than the full-resolution master. Existing candidate images remain pending unless they already carry a valid decision.

Approval decisions, role, and linkage metadata are stored with the asset in IndexedDB and included in full workspace backups. They remain browser-local until a cloud project is configured and a snapshot is pushed.


### Importing the recovered Jelani image pack

Open **Asset Library → Import media** and select the supplied `CinemaSwarm_Jelani_Recovered_Images.zip`. The Studio recognizes the CinemaSwarm asset-pack manifest, validates each image's SHA-256 checksum, and appends the images to the current browser workspace without replacing existing worlds, scripts, panels, or media. The pack contains six individual Jelani turnaround studies and four storyboard images/sheets. It preserves composite sheets as-is; it does not invent crops or assign them to Episode 01 panel IDs. Each imported image carries its role, Jelani character link, source provenance, and recovered creator-confirmed approval record. The normal image-file import path continues to start new images as Pending review.

## Routed navigation and information architecture

The Studio uses canonical, deep-linkable browser routes under `/studio/`. Every primary destination is directly addressable, supports browser Back/Forward, and is represented in the in-app Sitemap directory.

| Workspace group | Route |
|---|---|
| Plan · Overview | `/studio/overview` |
| Plan · Worlds | `/studio/worlds` |
| Plan · Characters | `/studio/characters` |
| Plan · Episodes | `/studio/episodes` |
| Plan · Script | `/studio/script` |
| Plan · Panel Board | `/studio/panel-board` |
| Create · Generation Desk | `/studio/generation-desk` |
| Create · Asset Library | `/studio/asset-library` |
| Create · Sound Studio | `/studio/sound-studio` |
| Manage · Review & Governance | `/studio/review-governance` |
| Manage · Cloud & Sync | `/studio/cloud-sync` |
| Manage · Sitemap | `/studio/sitemap` |

- The left navigation groups destinations by the production journey: Plan → Create → Manage.
- The Sitemap page is the visual directory and workflow overview.
- Quick navigation is available with **Ctrl+K** (Windows/Linux) or **⌘K** (macOS); Escape closes it.
- Routes are managed centrally in `src/navigation.js` and covered by `src/navigation.test.js`.
- Vercel's SPA rewrite serves the app shell for deep links. Route state remains in the URL, so refresh and shared links reopen the selected destination.
- At narrow widths, navigation becomes a horizontally scrollable, touch-friendly destination rail.
