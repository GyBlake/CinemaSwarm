# CinemaSwarm 🎬

**CinemaSwarm** is an experimental Python multi-agent production-planning application for serialized short-form cinema. An executive orchestrator delegates work to nine specialist agents covering narrative structure, continuity, symbolism, actor direction, cinematography, audience retention, social-platform packaging, production prompting, and quality control.

**What it produces:** a text-based, five-clip production packet with a connected storyline and scene-level production prompts. It **does not render video** or verify final visual identity consistency.

## Repository applications

This repository contains two separately runnable applications:

- **CinemaSwarm CLI:** the original Python production-planning tool at the repository root.
- **CinemaSwarm Studio 2.0:** the React/Vite production workspace in `studio-ui/`.

For a separate Vercel Studio deployment, set the Vercel project's Root Directory to `studio-ui`. Do not use the repository root as the Studio app root: the Python requirements at the top level belong to the CLI, not the Vite frontend. The Studio's Vercel configuration is in `studio-ui/vercel.json`.

## Features

- Modular agent tools for nine creative-production disciplines
- Configurable UTF-8 story briefs
- Namespaced world packages with structured canon, entity, relationship, chronology, glossary, mechanics, and canon-lock indexes
- Local SQLite FTS5 world-memory indexes with strict one-world-per-database namespace binding and provenance-bearing search results
- Optional hybrid lexical/semantic retrieval with pluggable local Ollama or hosted OpenAI embedding providers
- Deterministic fail-closed gates on every world-bound specialist handoff; missing evidence or namespace mismatch blocks execution as UNMEASURED
- Final quality control requires a successful continuity review, and any later specialist change invalidates that review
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
python cinema_swarm.py --world seeds/transmigration-phantom-kernel --memory-db outputs/phantom-kernel-memory.sqlite3 --build-world-index

# Search only that world's indexed context
python cinema_swarm.py --search-world 'D-7 Circuit bearer' --memory-db outputs/phantom-kernel-memory.sqlite3

# Load a registered world package (brief + structured world index + orchestrator retrieval)
python cinema_swarm.py --world seeds/transmigration-phantom-kernel --memory-db outputs/phantom-kernel-memory.sqlite3 --output outputs/phantom-kernel-pilot.md

# Audit canonical source hashes; writes a report only, never changes canon
python sync_world_sources.py
```

Live generation uses the OpenAI Agents SDK and requires `OPENAI_API_KEY`; it may incur API charges. The default series brief is optional. To replace an existing output, add `--overwrite`.

### Optional semantic retrieval

Lexical FTS5 works without an embedding provider. To add hybrid semantic retrieval, select exactly one provider before building or running a world index:

```bash
# Local embeddings through Ollama
ollama pull nomic-embed-text
export CINEMASWARM_EMBEDDING_PROVIDER=ollama
export CINEMASWARM_EMBEDDING_MODEL=nomic-embed-text

# Or hosted embeddings through OpenAI
export CINEMASWARM_EMBEDDING_PROVIDER=openai
export CINEMASWARM_EMBEDDING_MODEL=text-embedding-3-small
```

Then run the normal `--build-world-index` or `--world` command. The semantic index is rebuilt from the mounted world's records and is invalidated whenever those source records are rebuilt. A configured provider with a missing or stale semantic index fails closed during gated retrieval. Ollama keeps embedding requests local; the Agents SDK production run still requires `OPENAI_API_KEY`, so this is local embedding retrieval, not a fully offline generation pipeline.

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

## Prompt-to-world genesis

CinemaSwarm Studio includes a prompt-to-world workflow at **Worlds → Generate from prompt**. A generation pass builds an editable world bible, named cast and NPC profiles, locations, factions, a season arc, episode synopses, and detailed scene records. Every scene includes dialogue/performance, camera and composition, lighting, visual and video-generation prompts, negative prompts, sound/music direction, and continuity in/out.

The import gate rejects incomplete world packages. It requires at least four named characters, three locations, two factions, and the exact requested episode count. Every character must have a generated avatar image before the world is written to IndexedDB. The complete record bundle is saved in one IndexedDB transaction; if generation or an avatar fails, no partial world is imported.

Generated worlds remain editable:
- World bible fields, canon rules, locations and factions can be revised in the world editor; episode arcs and scene briefs have dedicated editors.
- Character biographies, motivations, appearance, wardrobe, equipment, voice, abilities, relationships and avatar prompts can be revised in character profiles.
- Avatar images can be regenerated from the character editor; prior avatar assets remain in the library.
- Episode arcs and scene-level dialogue, performance, camera, lighting, visual prompts, video prompts, negative prompts and audio direction can be edited before media production.

### Server configuration

Set these as **server-side Vercel environment variables** for the Studio project (Root Directory: `studio-ui`):

- `OPENAI_API_KEY` — required; never expose this key in browser code.
- `CINEMASWARM_WORLD_MODEL` — optional; defaults to `gpt-6.3-astra`.
- `CINEMASWARM_IMAGE_MODEL` — optional; defaults to `gpt-image-2.6-flare`.
- `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` (or the existing `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY`) — used by the server to validate the signed-in user's bearer token.
- `CINEMASWARM_GENESIS_ALLOW_PUBLIC=true` — only for a deployment protected by Vercel Deployment Protection when Supabase auth is intentionally unavailable. Do not enable this on an unrestricted public deployment.


When Supabase is configured, both generation endpoints require a valid signed-in user session. Without Supabase, public generation is disabled unless explicitly enabled for a deployment protected by Vercel Deployment Protection. Requests also receive same-origin checks and best-effort per-IP rate limits. The world endpoint uses the Responses API with Structured Outputs; the avatar endpoint uses the Images API. Image generation runs once per character during genesis and again when an avatar is regenerated, so provider usage may incur charges. The UI does not silently claim a missing image is complete.

The initial genesis pass supports 3–12 episodes, each with at least three fully specified scenes. Longer seasons and multi-season sagas should be expanded in subsequent bounded batches rather than asking one response to emit an unbounded production bible.

**Important production boundary:** character avatars are actually generated and stored locally during genesis. Scene video prompts are fully specified and ready for a connected video provider, but video clips are not rendered automatically by world genesis. Rendering remains a separate, explicit Generation Desk action.

For local development, Vercel serverless routes under `studio-ui/api` require the Vercel development runtime (for example, `vercel dev`); plain Vite `npm run dev` serves the frontend only unless an API proxy is configured.

## Current engineering limitations

- Agent responses are free-form text. A strict machine-validated packet schema is planned.
- Hybrid semantic retrieval is an optional vector layer over SQLite, not a graph database. It requires an explicitly selected embedding provider and a built semantic index. Local Ollama embeddings avoid sending embedding text to a hosted embedding API; live agent orchestration still uses the OpenAI Agents SDK.
- Live runs with `--world` rebuild that world's SQLite memory from its local package, then expose a namespace-pinned retrieval tool to the Executive Orchestrator. Each specialist tool performs its own deterministic evidence retrieval before execution. Missing evidence, a missing database, or a namespace mismatch blocks the handoff as `UNMEASURED`. Retrieved passages carry record IDs, source, certainty, and world namespace.
- Final quality control is gated behind a successful continuity-warden run. Any subsequent specialist invocation invalidates that approval, requiring continuity to run last before QC.
- Each world's default database path is isolated by `world_id`; `--memory-db` can override it when needed. Semantic vectors are model-keyed and stored in that same world-scoped database.
- Canonical source synchronization remains report-only. `source-manifest.json` records the imported Git blob SHA-1 values for 12 source documents on `Dreamcorpus/siren-avatar` `main`. `sync_world_sources.py` resolves the declared `source_root` through Git tree metadata, compares blob hashes, and creates unified diffs for changed public documents. Private-governance documents are hash-checked only: their blob contents are never fetched, diffed, or reproduced. Every changed or missing source receives an unsigned, pending Creator-approval record; nothing updates the manifest or canon automatically.
- The source audit uses the public GitHub REST API and supports an optional `GITHUB_TOKEN` environment variable for API rate-limit headroom. A truncated remote tree blocks the audit rather than producing potentially false missing-source results.
- A full real-provider integration run and media-rendering pipeline are not yet proven.
- API cost measurement and rendered-frame continuity checking are not implemented.
- Dependencies use bounded version ranges rather than a fully reproducible lockfile.
- Generated creative outputs should be reviewed by a human prior to production.

## Security and data handling

No credentials, proprietary briefs, character assets, or generated client content are bundled. Keep local `.env` files and production packets private. External AI services may process submitted briefs and prompts; consult their applicable data terms before using confidential material. Treat externally supplied briefs and model outputs as untrusted data.

## License

This project is distributed under the **Eclipse Public License 2.0**. See [LICENSE](LICENSE).


## Canonical Studio integration candidate (2026-12-31)

See [integration reconciliation](docs/canonical-studio-reconciliation-20261231.md) for pinned inputs, preserved world estates and verification boundaries. Nexus JSON intake via `python cinema_swarm.py --world-seed seed.json --dry-run` validates the envelope and previews the production request offline; register the seed as an isolated world package before live production. This does not assert imports of linked 3D assets or a finished playable master.

### Mandatory world genesis gates
Use `python cinema_swarm.py --audit-world --world seeds/<world>` to inspect all 15 domains. Live CLI production is blocked until Creator-approved readiness passes. Initialize a resumable evidence ledger via `--init-production --world seeds/<world>`. For Through the Dust, the target is automatically 150 episodes, across three seasons of 50. See [governance](docs/PRODUCTION_GOVERNANCE.md).
