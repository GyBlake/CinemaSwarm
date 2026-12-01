# CinemaSwarm Studio UI

## Local setup

```bash
npm install
npm run dev
```

Open the local Vite address printed by the dev server.

## Production build

```bash
npm run build
npm run preview
```

## Backups and browser storage

Use **Backup** to export a ZIP containing the structured workspace and original imported media. Use **Restore** to replace the current local workspace from a validated CinemaSwarm ZIP backup. Keep the ZIP in a separate safe location.



Project records and original imported media are stored in IndexedDB in the current browser profile. The JSON workspace manifest export is for structured records only. It does not embed media binaries. The ZIP backup includes the original imported media.

The Characters workspace stores stable identity and approved references separately from panel-level mutable-state logs. Sound Studio uses an episode-scoped timeline with cue timing and mix-intent metadata; it exports an editorial cue sheet but does not render the final mix.

See [STUDIO_2_0.md](../STUDIO_2_0.md) for the module map, continuity seed, data boundaries, and production architecture path.
