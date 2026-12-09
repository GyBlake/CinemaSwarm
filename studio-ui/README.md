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
