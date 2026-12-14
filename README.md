# CinemaSwarm 🎬

**CinemaSwarm** is an experimental Python multi-agent production-planning application for serialized short-form cinema. An executive orchestrator delegates work to nine specialist agents covering narrative structure, continuity, symbolism, actor direction, cinematography, audience retention, social-platform packaging, production prompting, and quality control.

**What it produces:** a text-based, five-clip production packet with a connected storyline and scene-level production prompts. It **does not render video** or verify final visual identity consistency.

## Features

- Modular agent tools for nine creative-production disciplines
- Configurable UTF-8 story briefs
- Namespaced world packages with structured canon, entity, relationship, chronology, glossary, mechanics, and canon-lock indexes
- Local SQLite FTS5 world-memory indexes with strict one-world-per-database namespace binding and provenance-bearing search results
- `--world` loading that mounts a world's brief and structured index together while enforcing namespace/isolation metadata
- Safe offline request preview, without API keys or installed SDK packages
- Output path selection, no-clobber default, optional `--overwrite`
- Neutral sample project: **Lantern City**
- Unit tests and GitHub Actions CI

## Quick start

Requires Python 3.11 or later.

**Offline preview (no installation or API key):**

```bash
python cinema_swarm.py --dry-run
```

**Install and test:**

```bash
python -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements-dev.txt
python -m pytest -q
```

On Windows use `.venv\Scripts\activate` instead of the `source` command.

**Live generation:**

1. Set an `OPENAI_API_KEY` environment variable locally. Do not commit it.
2. Create a UTF-8 brief, e.g. `series.txt`, with your series title, premise, characters, style, and continuity rules.
3. Run:

```bash
python cinema_swarm.py --brief series.txt --output outputs/pilot.md

# Build a local searchable memory index for one registered world
python cinema_swarm.py --world seeds/transmigration-phantom-kernel --build-world-index

# Search only that world's indexed context
python cinema_swarm.py --search-world 'D-7 Circuit bearer' --memory-db outputs/world-memory.sqlite3

# Load a registered world package (brief + structured world index + orchestrator retrieval)
python cinema_swarm.py --world seeds/transmigration-phantom-kernel --memory-db outputs/phantom-kernel-memory.sqlite3 --output outputs/phantom-kernel-pilot.md

# Audit canonical source hashes; writes a report only, never changes canon
python sync_world_sources.py
```

Live generation uses the OpenAI Agents SDK and may incur API charges. The default series brief is optional. To replace an existing output, add `--overwrite`.

## Architecture

```text
World Package (series.txt + world-index.json) -> Namespace/Isolation Check -> Request Builder -> Executive Orchestrator
                                      |-- Story Structure
                                      |-- Continuity
                                      |-- Symbolism
                                      |-- Performance
                                      |-- Cinematography
                                      |-- Retention
                                      |-- Platform Packaging
                                      |-- Production Prompting
                                      '-- Quality Control
                                    -> Production Packet (.md)
```

The specialist agents are delegated through the Agents SDK and are constructed only during a live run. The offline `--dry-run` prints the composed request and never calls an AI provider.

## Current engineering limitations

- Agent responses are free-form text. A strict machine-validated packet schema is planned.
- Local world-memory retrieval uses SQLite FTS5 lexical search; it is not a vector/graph semantic retrieval service. Databases are bound to one world namespace and default to separate per-world paths (`outputs/world-memory-<world_id>.sqlite3`).
- Live runs with `--world` rebuild that world's SQLite memory from its local package, then expose a namespace-pinned retrieval tool to the Executive Orchestrator. The orchestrator is instructed to retrieve canon evidence before specialist delegation and again for continuity review; retrieved passages carry source and certainty metadata.
- Retrieval is lexical SQLite FTS5, not vector/graph semantic retrieval. Each world's default database path is isolated by `world_id`; `--memory-db` can override it when needed.
- Canonical source synchronization is currently a report-only hash audit. `source-manifest.json` records the imported Git blob SHA-1 values for the 12 source documents on `Dreamcorpus/siren-avatar` `main`. `sync_world_sources.py` compares current remote blob hashes and writes a change report; it never copies source content, updates the manifest, or retcons the world. Every changed or missing source requires Creator review.
- The source audit uses the public GitHub Contents API and supports an optional `GITHUB_TOKEN` environment variable for API rate-limit headroom.
- A full real-provider integration run and media-rendering pipeline are not yet proven.
- API cost measurement and rendered-frame continuity checking are not implemented.
- Dependencies use bounded version ranges rather than a fully reproducible lockfile.
- Generated creative outputs should be reviewed by a human prior to production.

## Mandatory production governance

Nexus is the architectural nucleus for orchestration and workflow sequencing. It does not merge the fictional canon of registered worlds. Each world retains its own namespace, provenance, canon, and isolation boundaries.

Every micro-drama uses the mandatory lifecycle defined in `specs/production-workflow.json`: world seed, world genesis, canon lock, franchise architecture, season architecture, episode writing, storyboard, asset production, edit assembly, episode QA, season fulfillment, franchise QA, distribution, and archive.

The franchise target is **three seasons**, **60-120 episodes per season**, and **60-120 seconds per episode**. A five-clip pilot packet is a development sample, not season fulfillment.

Audit a world before live production:

```bash
python cinema_swarm.py --audit-world --world seeds/nexus-genesis
python cinema_swarm.py --audit-world --world seeds/pelagic-crown-jelani
python cinema_swarm.py --audit-world --world seeds/transmigration-phantom-kernel
```

Initialize a resumable production ledger (100 episodes per season by default):

```bash
python cinema_swarm.py --init-production --world seeds/<world-directory> --episodes-per-season 100
python cinema_swarm.py --production-status --production-dir productions/<world-directory>
```

Stage receipts are accepted only in order, only with PASS checks, and only when every listed project artifact exists and its SHA-256 matches. World-seed and world-genesis receipts are rechecked against the registered world package. Live `--world` generation is blocked until the genesis dossier passes. Unmanaged `--brief` generation is restricted to offline dry-runs.

See [Production Governance](docs/PRODUCTION_GOVERNANCE.md), [workflow contract](specs/production-workflow.json), and [world-genesis contract](specs/world-genesis-contract.json).

**Implementation boundary:** the repository now contains deterministic genesis auditing, a resumable three-season ledger, ordered evidence receipts, and CLI gates. The autonomous stage-by-stage creative compiler, complete episode batch producer, video/audio rendering adapters, rendered-frame continuity checks, and end-to-end franchise fulfillment runner are not yet implemented. Do not represent the workflow as fully autonomous or media-complete until those components and their integration tests exist.

## Security and data handling

No credentials, proprietary briefs, character assets, or generated client content are bundled. Keep local `.env` files and production packets private. External AI services may process submitted briefs and prompts; consult their applicable data terms before using confidential material. Treat externally supplied briefs and model outputs as untrusted data.

## License

This project is distributed under the **Eclipse Public License 2.0**. See [LICENSE](LICENSE).
