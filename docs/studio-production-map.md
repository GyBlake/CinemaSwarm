# CinemaSwarm Studio production map

## Why this is a map

The Sitemap is an interactive model of the Studio's production system, not only a list of URLs. It exposes the sequence of work, module handoffs, cross-feeds, live workspace counts, and direct navigation in one view.

## The four map stages

1. **Foundation:** Overview → Worlds → Characters. World canon also feeds Episodes; character records supply cast continuity.
2. **Story design:** Episodes → Script → Panel Board. Episode structure becomes scenes and dialogue, then the board turns scenes into shots.
3. **Media production:** Generation Desk → Asset Library → Sound Studio. Shot briefs feed visual generation; sound direction is planned alongside the picture. Media and sound join at review.
4. **Governance and delivery:** Review & Governance → Cloud & Sync → Sitemap. Review gates record explicit decisions; cloud sync remains user-initiated; the map remains the directory.

The visual sequence snakes across desktop rows. The second and fourth rows read right-to-left. On narrow screens, all destinations return to a simple top-to-bottom reading order.

## Dependencies represented

- Overview → Worlds
- Worlds → Characters and Episodes
- Characters → Episodes
- Episodes → Script
- Script → Panel Board
- Panel Board → Generation Desk and Sound Studio
- Generation Desk → Asset Library
- Asset Library and Sound Studio → Review & Governance
- Review & Governance → Cloud & Sync

The stage handoff labels call out these branches and joins in plain language, rather than pretending every module is a single straight line.

## Interaction

- Every node is a keyboard-focusable button that navigates to the corresponding canonical Studio route.
- The active destination is marked **You are here**.
- Plan / Create / Manage filters emphasize the selected phase without hiding the rest of the system.
- Node telemetry uses live workspace counts for worlds, characters, episodes, panels, assets, cues and open review items.
- The map preserves the Plan → Create → Manage IA and current responsive visual system.
- Automated Node tests assert complete route coverage, unique map membership, valid graph endpoints, and required cross-feed relationships.

## Source of truth

- `studio-ui/src/navigation.js`: route registry, map stages, module metadata and dependency graph.
- `studio-ui/src/main.jsx`: interactive map rendering and navigation actions.
- `studio-ui/src/skin.css`: responsive visual treatment, arrows, phase highlighting, handoffs and node states.
- `studio-ui/src/navigation.test.js`: integrity checks for routes, sitemap and map dependencies.

The map does not claim generation or synchronization has completed. It visualizes production handoffs while preserving the real state and approval boundaries of the underlying modules.
