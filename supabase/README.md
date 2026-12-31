# CinemaSwarm Studio cloud foundation

This folder contains the first shared-backend schema for CinemaSwarm Studio. The migration is staged in Git only. It has **not** been applied to a Supabase project, and the Studio UI is not yet connected to this backend.

## Target architecture

- Vercel: private preview/production deployment of the Studio UI.
- Supabase Postgres: shared project, world, character, episode, panel, state, media, sound, and review records.
- Supabase Auth: account identity and project membership.
- Supabase Storage: private media bucket `cinemaswarm-media`.
- Git: canon source, migration history, application code, and workflow definitions.

## Apply prerequisites

- A Supabase project owned by the user.
- PostgreSQL 15 or newer. The migration uses column-scoped `ON DELETE SET NULL (column_name)` actions for composite foreign keys so nullable relationship IDs can be cleared without nulling the required `project_id`.
- The CI pipeline runs the migration against an ephemeral PostgreSQL 17 service with test `auth` and `storage` schemas, then exercises owner/editor/reviewer/viewer isolation and media storage policies.
- A reviewed backup of any existing local browser workspace before any future local-to-cloud migration.

## Migration

Apply `migrations/202612010001_studio_core.sql` using the Supabase SQL editor or the Supabase CLI after linking the intended project. Review the SQL and the RLS/storage policies before applying. The migration creates the private media bucket and role-scoped project access policies. Authorization predicates and trigger routines live in a non-exposed `private` schema; function search paths are pinned to `pg_catalog, public`, trigger-only `SECURITY DEFINER` functions are not executable by API roles, and the RLS predicates are explicitly granted only to authenticated/service roles. The new `Cloud & Sync` workspace requires `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and optionally `VITE_SUPABASE_STORAGE_BUCKET` in the Studio environment. Copy `studio-ui/.env.example` to `studio-ui/.env.local` for local development, or set the same variables in the hosting provider's environment settings. Syncable registries carry a unique `(project_id, client_key)` pair. The browser uses the local IndexedDB record ID as `client_key`, so retrying a push updates the same remote record rather than creating duplicates. Media provenance uses project-scoped join tables (`character_reference_assets`, `character_state_assets`, `media_asset_references`, and `generation_job_assets`) rather than unchecked UUID arrays, so referenced records must belong to the same project.

The migration uses PostgreSQL 15+ column-scoped `ON DELETE SET NULL` constraints to detach optional relationships without clearing the tenant/project key. It also prevents the owner membership from being removed or demoted and restricts role-helper function execution to authenticated/service roles.

The project owner role and `owner_id` are immutable in this initial schema. Direct removal or demotion of the owner membership is blocked, while deleting the entire project is permitted to cascade its membership and content.

The migration assumes an object storage path of:

```
<project-uuid>/<asset-uuid>/<filename>
```

Every uploaded object is checked against the first path segment, which must be a valid project UUID. The caller must be a member of that project; writes require editor-level access or above.

## Role model

- `owner`: owns the project and can manage membership.
- `admin`: manages project membership and project settings.
- `producer`, `editor`: create and update production records and media.
- `reviewer`: read project records and create/update review decisions, but cannot edit production content.
- `viewer`: read-only project access.

Review decisions can be deleted only by project owners/admins. The reviewer identity is assigned from `auth.uid()` at insert and remains immutable on subsequent updates. Reviewers can update only their own receipts; owners/admins/producers/editors retain project-level review management. The project owner membership and `owner_id` are immutable in this initial schema. A deliberate ownership-transfer workflow must be designed before transfers are supported.

## Important security notes

- Do not put a Supabase service-role key in browser code or a Vercel `VITE_*` variable. The service-role key bypasses row-level security and belongs only in trusted server-side secrets.
- The browser client should use the project URL and public anon/publishable key; authorization must be enforced by RLS. `studio-ui/.env.example` lists the reserved variable names, but the frontend is not wired to them yet.
- The `studio_projects` insert policy requires the authenticated user to set themselves as `owner_id`; an after-insert trigger creates the owner membership.
- Do not make the media bucket public. Use authenticated Storage requests or short-lived signed URLs after project access has been verified.
- The Studio UI now includes a Supabase browser client, magic-link sign-in, project creation/selection, and an explicit one-way local-to-cloud snapshot push. It upserts worlds, characters, episodes, panels, character states, media metadata, sound cues, and review decisions; uploads original media into the private bucket; and synchronizes character-reference, state-evidence, and derived-media relationships. The browser does not yet pull remote data, merge simultaneous edits, delete cloud-only records, or synchronize in real time. Applying this SQL alone does not configure the browser client or start a migration.
- Backup ZIP files remain the supported export/import path for local workspace data. The current cloud migration does not yet import those archives.

## Current browser connection

The Studio UI now includes Supabase magic-link authentication, remote project creation/selection, and an explicit local-to-cloud push. Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`, and `VITE_SUPABASE_STORAGE_BUCKET` in `studio-ui/.env.local` or the deployment environment. Allow the Studio origin in Supabase Auth redirect settings. The app uses the public publishable key; never place a service-role key in browser configuration.

The push uploads local media to the private bucket and upserts structured records by `(project_id, client_key)` in dependency order. It is intentionally one-way and non-destructive: no cloud-only rows are deleted, local records are not changed, and partial failures can be retried. Pull, conflict resolution, collaborative locks, and bidirectional sync are not implemented yet.

## Next connection sequence

1. Apply the migration to the intended Supabase project and validate Auth, RLS, and private Storage policies there.
2. Configure the browser URL and publishable key, then complete magic-link sign-in from the Studio origin.
3. Create a cloud project and push the local snapshot; verify projects and media as the signed-in user.
4. Test project isolation with a second user who has no membership and one with viewer/reviewer/editor roles.
5. Add remote pull, conflict resolution/version checks, and cross-device media retrieval before enabling shared editing.
6. Connect Vercel to this repository when available, set the project build settings from the root `vercel.json`, and deploy a private preview before a production domain.

## CI validation

The Studio UI workflow starts a disposable PostgreSQL 17 service, applies the complete migration, and tests: owner membership creation and protection, editor content/media writes, reviewer-only review receipts, viewer read-only access, outsider isolation, same-project asset references, and project cascade deletion. Static contract checks also verify the deployment config and migration structure.

This CI database is disposable and does not connect to the user's Supabase project.

## Migration state

`202612010001_studio_core.sql` is a source-controlled schema proposal. It has not been executed against any real Supabase project.
