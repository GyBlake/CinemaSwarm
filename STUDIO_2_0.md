# CinemaSwarm Studio 2.0 — architecture and visual target

This branch starts a cohesive Studio UI prototype while preserving the existing Python production-planning CLI.

## Visual direction
- Graphite dark surfaces, restrained brass accents, editorial typography and large cinematic imagery.
- Global navigation, world/season context, production pulse, asset cards and connected workspace modules.
- Responsive layout rather than separate page styles.

## Production architecture (target)
Generation → durable storage → registration → narrative review → visual review → simulated authentication → creator approval → episode assembly.

### Registry object
- Stable asset ID, project/world/season/episode/panel, asset type, title and description.
- Original media URI and derivative URIs, content hash, source scene/prompt, reference asset IDs.
- Version lineage, status, separate narrative/visual review records, simulated authentication receipt, creator approval.
- Storage: Git for manifests/canon/code; Git LFS or object storage for larger media; database for searchable registry and workflow state.

## Prototype
The UI under studio-ui/ is a runnable Vite + React shell with a dark cinematic design system, navigation modules and image asset import. Browser-local storage is a prototype convenience, not canonical cross-device storage. The production registry/backend and real uploads are not yet wired.

## Run
```bash
cd studio-ui
npm install
npm run dev
```

## Planned modules
Overview; Worlds; Episodes; Panel Board; Asset Library; Sound Studio; Review & Governance; sequence assembly.

## Important limitation
The current deployed ChatGPT-hosted CinemaSwarm site is not linked to this repository in the available tooling. This branch therefore develops the repository-owned prototype, not a direct update to that deployed URL.
