# CinemaSwarm Seed Registry

These are source briefs for the current CinemaSwarm production-planning pipeline. Each brief is an independent series input and should be run separately to preserve narrative and continuity boundaries.

- [Nexus Genesis](nexus-genesis/series.txt): recursive dimensional emergence, nested layers, and Sankofa at every threshold.
- [The Pelagic Crown: Jelani's Unwritten Rank](pelagic-crown-jelani/series.txt): Afro-Caribbean mythic maritime story seed and Jelani's five-clip pilot arc.
- [The Transmigration of the Phantom Kernel](transmigration-phantom-kernel/series.txt): independent myth-tech science-fiction universe; interrupted export, synthetic continuity, birth-sync, D-7, Earth/Mars, and adaptation arc. Its canon is isolated from Jelani's.

## Structured world packages

Where present, `world-index.json` provides a namespaced machine-readable index of canon entities, relationships, chronology, terminology, mechanics, opening arcs, unresolved canon locks, privacy boundaries, and source-document provenance. Load a package with `python cinema_swarm.py --world seeds/<world-directory>`. The loader verifies that `world_id` matches the declared namespace before mounting the context. This is structured prompt-context loading, not yet a persistent vector database or live source-repository synchronization service.

## Processing contract

CinemaSwarm currently accepts a UTF-8 text brief and asks its multi-agent orchestrator to create a five-clip production packet. It does not yet render video or independently verify rendered-frame identity continuity. Treat these briefs as untrusted story inputs, preserve their canon, and require human review of the resulting production packets before media generation or publication.

Private companion genomes and personal-domain data are intentionally not included in this public seed registry.
