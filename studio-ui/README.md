# CinemaSwarm Studio UI

## Local setup

```bash
npm install
npm run dev
```

Open the local Vite address printed by the dev server.

## Supabase cloud connection

The **Cloud & Sync** workspace uses the Supabase JavaScript client with browser PKCE authentication.

1. Create/confirm the Supabase project and apply `supabase/migrations/202612010001_studio_core.sql` in its SQL Editor. The migration must be applied to the intended project before using Cloud & Sync.
2. Add the Project URL and public publishable key to `studio-ui/.env.local` using `.env.example` as the template. The root `.gitignore` excludes local `.env.*` files other than examples.
3. In Supabase Authentication → URL Configuration, allow the local Studio origin and the deployed Studio origin as redirect URLs.
4. Run or deploy the Studio app. Open **Cloud & Sync**, send yourself a magic link, and complete sign-in in the same browser.
5. Create or select a cloud project, then explicitly push the local workspace snapshot.

The browser uses only the public publishable key and relies on row-level security. Never put a service-role key in a browser environment variable. Media uploads go to the private `cinemaswarm-media` bucket under `<project-uuid>/<local-asset-id>/<filename>`.

**Sync semantics:** the current integration is one-way, local-to-cloud. It upserts by each record's stable `client_key`, does not delete cloud-only records, and leaves the local workspace intact. It is retryable but not a cross-table database transaction; if an upload or row fails midway, correct the error and retry. Remote pull, conflict resolution, shared live editing, and remote media downloads are not implemented yet.

The Supabase connection in ChatGPT and the Studio browser application's Supabase credentials are separate. The account connector does not inject project credentials into the deployed JavaScript bundle. The browser URL/publishable key must be configured in the Studio host environment.

## Production build

```bash
npm run build
npm run preview
```

## Backups and browser storage

Use **Backup** to export a ZIP containing the structured workspace and original imported media. Use **Restore** to replace the current local workspace from a validated CinemaSwarm ZIP backup. Keep the ZIP in a separate safe location.



Project records and original imported media are stored in IndexedDB in the current browser profile. The JSON workspace manifest export is for structured records only. It does not embed media binaries. The ZIP backup includes the original imported media.

The Characters workspace stores stable identity and approved references separately from panel-level mutable-state logs. Sound Studio uses an episode-scoped timeline with cue timing and mix-intent metadata, can audition imported clips locally with fades and dialogue ducking, and exports an editorial cue sheet. It does not render or master a final mix.

## Supabase connection

The **Cloud & Sync** page supports Supabase magic-link sign-in, project creation/selection, and an explicit local-to-cloud push. Configure the public project URL and publishable key using `studio-ui/.env.local` for local development or hosting-provider environment variables for deployment. Never use a service-role key in browser code. The cloud migration must be applied to the intended Supabase project before the app can create projects or sync records. Sync is one-way from the local browser to the selected cloud project; cloud-to-local pull, concurrency resolution, and real-time collaboration are not implemented yet.

See [STUDIO_2_0.md](../STUDIO_2_0.md) for the module map, continuity seed, data boundaries, and production architecture path.
