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

## Browser storage

Project records and original imported media are stored in IndexedDB in the current browser profile. Use the workspace manifest export for structured records; it does not embed media binaries. Keep separate copies of source media until a durable server-side media store is connected.

See [STUDIO_2_0.md](../STUDIO_2_0.md) for the module map, continuity seed, data boundaries, and production architecture path.
