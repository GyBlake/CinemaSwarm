# Canonical Studio reconciliation — 2026-12-31

## Pinned inputs

| Source | Head | Reconciliation |
|---|---|---|
| main | 5ef9a9441adbe4652516b75cb5a8104c4b5488c1 | Twelve main-only commits have no net changed files relative to the shared ancestor; no default-branch update in this candidate. |
| world/through-the-dust-duat-150ep-20261218 | d25723742b4eb60d0ea37f4af6265723d5a64df5 | Base; preserve all four named estates, 150 Duat drafts and source ledgers through EP024. |
| feat/prompt-to-world-complete-edit-20261220 | e1b29bacddc21d4825ef2d160a0c467b597a665c | Import complete-world generation, avatar editing, Nexus seed importer, production run ledger and tests. |
| feat/nexus-seed-ingestion-launch-20261220 | a8d7d3b7f1281639075d982834303a1e3705b3aa | Already an ancestor of prompt-genesis head; startup preserves the Nexus query while normalizing the estate URL. |
| feat/nexus-world-seed-intake-20261220 | 714f62a45078ead52f68053b43290954e891c5a9 | Versioned JSON schema and offline CLI validation. Live requests require registration; asset URI is a pointer, not import evidence. |
| production/verified-execution | 2ba09bd17b832ffb6b2a3be1715ca1c4a876cb24 | Preserve the independent local media assembly / receipt functions and fixture tests; not yet connected to Studio or a real provider. |

## Acceptance
- Exactly four seeded world estates: Jelani, Nexus Genesis, Phantom Kernel and Through the Dust. New generated worlds remain editable and separate.
- Preserve creator edits and existing image approvals. IndexedDB schema v6 adds missing agent/production-run stores without destroying older data; backups can round-trip either registry and migrate missing registries to empty arrays.
- Production run is scoped to the active world; navigation/sitemap include it once without losing Agent Registry.
- Correct stale EP024 script audit assertions to pinned, explicitly enumerated episode numbers; these are metadata checks, never approval.
- Prompt genesis performs authenticated server-side calls only when the creator requests them, and saves a bundle atomically. Nexus import does not overwrite an already imported estate.

## Verification and boundaries
Run root npm test, npm run build, and Python pytest. Run browser smoke checks of each world card, episode directory, script, panel board, production run, backup/restore and Nexus query. Verify deployment ownership/config separately. No live paid generation, release render, site deployment, branch deletion or main merge was authorized by this candidate. Earlier November narrative kernel and MCP panel/provider-adapter branches diverged from the modern CLI; they are retained as separate review work, not implicitly merged or silently deleted. The branch is a reviewable integration candidate, not proof of a fully autonomous end-to-end film studio.

## Mandatory governance reconciliation
Recovered the independent CLI governance branch, including the fifteen-domain audit, receipt sequence, source maps, canonical indexes and workflow specs. Through the Dust retains its explicit 150-episode contract; no draft domain is promoted to approved. CLI governance is not yet a direct browser-to-render execution bridge.
