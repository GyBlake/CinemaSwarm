# CinemaSwarm Production Governance

## Nucleus and world boundaries

Nexus is the architectural nucleus of the cinematic multiverse: it coordinates workflow sequencing, production state, continuity interfaces, and shared infrastructure. This is an architectural designation, not a fictional canon merger. Every world keeps its own world_id, namespace, source hierarchy, canon, entities, relationships, timeline, and unresolved locks.

## Mandatory lifecycle

CinemaSwarm's production lifecycle is mandatory for every micro-drama:

1. WORLD_SEED
2. WORLD_GENESIS
3. CANON_LOCK
4. FRANCHISE_ARCHITECTURE
5. SEASON_ARCHITECTURE
6. EPISODE_WRITING
7. STORYBOARD
8. ASSET_PRODUCTION
9. EDIT_ASSEMBLY
10. EPISODE_QA
11. SEASON_FULFILLMENT
12. FRANCHISE_QA
13. DISTRIBUTION
14. ARCHIVE

The default three-season target is 60-120 episodes per season, each 60-120 seconds. Through the Dust has a locked Creator format of three seasons of 50 episodes (150 total); the ledger derives that target from the registered world index and rejects a conflicting override. A pilot or five-clip sample never satisfies this target.

## World genesis gate

Every world must have a structured `world-index.json` with the fifteen domains in `specs/world-genesis-contract.json`. Each domain must contain substantive content, provenance, `status: approved`, and `approval: creator`. A heading, placeholder, short label, or unreviewed model draft cannot pass. Existing source briefs are preserved; the gate identifies missing work rather than inventing canon.

Run:

```bash
python cinema_swarm.py --audit-world --world seeds/<world>
```

A failed audit exits non-zero and lists the incomplete domains. Live generation through `--world` is blocked until the world passes. Dry runs remain available for inspection only.

## Production ledger

Initialize a resumable three-season ledger:

```bash
python cinema_swarm.py --init-production --world seeds/<world> --episodes-per-season 100
```

Inspect status:

```bash
python cinema_swarm.py --production-status --production-dir productions/<world>
```

Stage completion requires a JSON receipt containing the stage_id, PASS status, verifier, non-empty PASS checks, and project-relative evidence artifacts with matching SHA-256 hashes. Stages cannot be skipped. The WORLD_GENESIS receipt re-runs the world audit before acceptance.

```bash
python cinema_swarm.py --record-stage-receipt receipts/<stage>.json --production-dir productions/<world>
```

The ledger starts with no stages complete. Initialization never implies fulfillment.

## Status semantics

- PASS: evidence meets the acceptance contract.
- FAIL: a required condition failed.
- UNMEASURED: not evaluated.
- BLOCKED: prerequisite or evidence missing.
- INCONCLUSIVE: evidence is insufficient.
- PENDING: ready for work but not yet started.

No agent may convert missing evidence into PASS. All changes to canon-bearing material require provenance and Creator approval.

## Current implementation boundary

This governance layer supplies deterministic world-genesis checks, production ledger initialization, ordered stage receipts, SHA-256 artifact verification, and CLI gates. It does not yet constitute the complete autonomous creative/media-production engine. Agent-driven world development, season/episode batch generation, media rendering, frame-level identity checks, and end-to-end fulfillment execution remain separate implementation milestones and must not be represented as complete until implemented and tested.
