# CinemaSwarm Studio · Navigation and Information Architecture

## Design objective

Make the Studio feel like one connected production environment. The navigation model must be learnable at first use, predictable under pressure, direct-linkable, responsive, and visually distinctive without sacrificing familiar interaction conventions.

## Primary journey

1. **Plan:** Overview, Worlds, Characters, Episodes, Script, Panel Board.
2. **Create:** Generation Desk, Asset Library, Sound Studio.
3. **Manage:** Review & Governance, Cloud & Sync, Sitemap.

This order reflects the production lifecycle. It is not a rigid wizard: every destination remains reachable at any time.

## Route contract

All destinations use stable, human-readable paths under /studio/. The canonical route map lives in studio-ui/src/navigation.js; do not duplicate route strings in components. pageFromPath resolves direct links and trailing slashes. pathForPage is the single page-to-route encoder. Browser history is authoritative for Back and Forward navigation.

| Destination | Canonical route |
|---|---|
| Overview | /studio/overview |
| Worlds | /studio/worlds |
| Characters | /studio/characters |
| Episodes | /studio/episodes |
| Script | /studio/script |
| Panel Board | /studio/panel-board |
| Generation Desk | /studio/generation-desk |
| Asset Library | /studio/asset-library |
| Sound Studio | /studio/sound-studio |
| Review & Governance | /studio/review-governance |
| Cloud & Sync | /studio/cloud-sync |
| Sitemap | /studio/sitemap |

## Navigation behavior

- Desktop: persistent left rail, grouped under Plan / Create / Manage.
- Mobile: horizontally scrollable touch rail; route names remain visible.
- Breadcrumb: CinemaSwarm returns to Overview; current destination is identified.
- Quick switcher: Ctrl+K / Cmd+K opens searchable destinations; Escape closes.
- Sitemap: complete visual directory, grouped by lifecycle and linked to every primary destination.
- Navigation changes the URL, updates browser history, closes overlays, and returns the viewport to the top.
- Unknown paths safely fall back to Overview; the app canonicalizes the path on load.
- Vercel SPA rewrite must remain enabled so deep links and refreshes resolve to the app shell.

## Visual language

Use the existing CinemaSwarm charcoal / warm-metal palette, typography and cinematic atmosphere. Keep familiar usability conventions: clear labels, active states, consistent hit targets, predictable placement, visible keyboard focus, responsive layouts and readable contrast. Creative departures are welcome only when they improve orientation or delight without making controls harder to find.

## Validation

studio-ui/src/navigation.test.js asserts unique routes, route round-trips, trailing-slash handling, fallback behavior, and exact sitemap coverage. The Studio production build and repository checks must pass before the navigation branch is merged.
