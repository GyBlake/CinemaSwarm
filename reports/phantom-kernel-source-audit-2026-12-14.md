# Phantom Kernel Canonical Source Audit

- Audit date: 2026-12-14
- World: `world-transmigration-phantom-kernel`
- Source: `Dreamcorpus/siren-avatar` @ `main`
- Method: GitHub Contents API blob SHA comparison against `source-manifest.json`
- Mode: **REPORT ONLY**
- Result: **12 unchanged, 0 changed, 0 missing**

## Results

| Status | Category | Source path | Verified current blob SHA |
|---|---|---|---|
| UNCHANGED | canon | `apps/novel-forge/storymaps/transmigration-phantom-kernel-comic-storymap-v0.2.md` | `5d60dd5be3cf7b9d4e066a77ec9f8aa8a07f0bd5` |
| UNCHANGED | canon | `apps/novel-forge/continuity/canon-continuum-seal-v1.0.md` | `20747f3090c25c9cb36b8753837514dcf48e2c32` |
| UNCHANGED | canon | `apps/novel-forge/canon-ledger.json` | `b1ee2b76bd58159c4c5c6e7f8237ba19bddf2fbc` |
| UNCHANGED | canon | `apps/novel-forge/mechanics/synchron-circuit-continuum-v0.2.md` | `3806b998919623d1bded78c55e4fec8cb865a003` |
| UNCHANGED | canon | `apps/novel-forge/mechanics/solar-relic-pyramid-gate-mechanics-v0.1.md` | `7b0abcd3bde4b3aa3e5f39f75910271157ad646d` |
| UNCHANGED | canon | `apps/novel-forge/storymaps/mars-cydonia-pyramid-gate-expansion-v0.1.md` | `ead6ba8defe2b48d0450d1595b4479050525ebd4` |
| UNCHANGED | canon | `apps/novel-forge/structure/phantom-kernel-unfolding-plan-v0.1.md` | `6eca95f718c2a919e8284e8bf7c54f72c1d9ea9f` |
| UNCHANGED | production | `apps/novel-forge/production/issue-01-the-export-that-failed-studio-activation-v0.1.md` | `787f1f05d21440d1c632664982dad575111447eb` |
| UNCHANGED | canon | `apps/novel-forge/books/book-01/act-01/chapter-01.card.json` | `f53ddeb3ea519ce2453260727f80e587554ea2bf` |
| UNCHANGED | canon | `apps/novel-forge/series-bible.json` | `4fdf6e18f88c91f5427da368e7c6994aecffe72e` |
| UNCHANGED | private_governance | `apps/novel-forge/agents/phantom-kernel-ai-studio-charter-v0.1.md` | `70735aa098598427b1574fdc7d4bbe10cdadb8a3` |
| UNCHANGED | private_governance | `apps/novel-forge/infrastructure/transmigration-repo-separation-charter-v0.1.md` | `1c84199a20eda5e6551299c3ab4f2f41b8be4572` |

## Review outcome

All 12 registered source documents match their recorded Git blob SHA-1 baselines on the inspected `main` ref. No source drift was detected. No canon diff is required, no source content was imported, and no world-index or canon-ledger changes were made.

Private-governance sources were hash-checked as registered but their content is not reproduced here.

This report records the live comparison performed through the connected GitHub repository interface. The local CLI command `python sync_world_sources.py` remains available for repeatable execution from a CinemaSwarm checkout with GitHub API access.
