# Canonical Studio browser QA — December 31, 2026

Initial candidate: `58674df626b527a13f927446daba8331612a7b15`.

A clean checkout was built using the root npm workspace. The cloud computer's preinstalled Chromium binary was missing. A separate scratch-only Chromium package enabled real, local headless Chromium testing, with a temporary HTTP server and a fresh, disposable IndexedDB browser profile. No provider jobs, live deployment, or production data writes occurred.

## Found and fixed

- The writing room originally selected only the first `episode.screenplay`. Through the Dust uses imported `canonicalScriptDraft` and editable `scriptDraft`; all 150 script records existed, but the writing room falsely said no screenplay was seeded. The repaired episode selector displays and exports the correct episode; edits save a separate working draft and preserve the canonical source.
- Screenplay export and panel linkage were hard-coded to Jelani. They now use the selected episode and its own panels. Episodes display their actual season.
- Browser production run status could mark downstream stages complete despite blocked prerequisites. Added a screenplay-draft gate, per-episode shot coverage, registered target enforcement, and strict stage sequencing. Approved, linked character references count as identity evidence; draft script existence never implies approval.
- Four desktop world cards now fit a single row, with detail dropdowns collapsed by default. The compact layout retains full world detail and an accessible single-column mobile view.

## Observed browser results after correction

| World | Episode selector/list | First episode panel count | Screenplay |
|---|---:|---:|---|
| Jelani | 2 | 8 | Eight source scenes |
| Nexus Genesis | 5 | 0 | No authored source screenplay; working draft editor |
| Through the Dust | 150 | 6 | EP001 and EP150 source drafts display; disposable edit preserved original canon |
| Phantom Kernel | 5 | 0 | No authored source screenplay; working draft editor |

- Each world opened its own estate route, episode/script/panel selectors, and production run (12 UI gates; selector contains only the active world).
- All 4 cover graphics loaded; 4 cards aligned in a single row at 1440px; mobile viewport width and document scroll width both 390px. Zero uncaught page errors.
- npm test: 107 passed, one skipped in the local environment (DB service not configured); Vite build succeeded. Previous candidate CI's PostgreSQL service and Python suite passed; final revision requires independent CI.
- Real media remains incomplete: Nexus and Phantom have no storyboard panels, Duat final art/identity/voice/render remain pending, and absent data is not fabricated. Browser QA is not comparable to a completed episode render.

## Reproduce

Build with `npm install` and `npm run build`. In a disposable checkout, have Playwright available (`npm install --no-save --package-lock=false playwright` then `npx playwright install chromium`, if needed). Run:

```sh
node scripts/studio-browser-smoke.cjs
```

If using a locally provisioned Chromium executable, set `PLAYWRIGHT_CHROMIUM_EXECUTABLE` and optional JSON array `PLAYWRIGHT_CHROMIUM_ARGS`. Test edits live only in the disposable browser context; it does not submit media generation.
