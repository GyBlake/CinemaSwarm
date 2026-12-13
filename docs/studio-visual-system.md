# CinemaSwarm Studio visual system

## Design target

CinemaSwarm is a production workspace for serialized vertical drama, not a single-prompt video toy. The interface should make a creator feel like they are directing a connected season: world and cast first, episode and scene structure next, then generation, sound, review and delivery.

## Benchmark patterns absorbed

These references informed interaction patterns, not a pixel-for-pixel clone:

- **Higgsfield Cinema Studio** — shot-level control for genre, camera, lens, lighting, color palette and movement; reusable cast, locations and props; AI-assisted script-to-shot planning. [Official product](https://higgsfield.ai/cinematic-video-generator) · [Cinema Studio guide](https://higgsfield.ai/creator-hub/help-center/tools/how-do-i-use-cinema-studio)
- **Dreamina Microdrama** — a short-drama-focused creation path that complements its wider canvas and multi-frame workflows. [Official microdrama creator](https://dreamina.capcut.com/create/microdrama)
- **Topview Drama Studio** — an explicit progression from script and cast references into storyboard previews and episode video. [Official Drama Studio](https://www.topview.ai/drama-studio)
- **OpenArt Director** — script-to-scenes thinking, recurring character references and the idea of an episode as an assembled sequence rather than one long generation. [Product comparison reference](https://storyqz.com/compare/best-ai-short-drama-generators)

## Visual direction

**Cinematic editorial × production control room.** The Sitemap is the visual expression of that direction: an editorial masthead, restrained orbital world mark, four distinct stage canvases, image-language motifs for storyboard/lens/archive, and a connected module rail rather than repeated generic dashboard cards.

- Near-black mineral surfaces, quiet graphite separators and restrained luminous chartreuse as the action/continuity accent.
- High-contrast typography and generous spacing for story titles; compact uppercase metadata for production telemetry.
- Approved stills can take over the Overview hero. If no approved production still exists, the geometric world-horizon artwork remains as a deliberate fallback.
- Navigation stays legible and operational. The Sitemap uses four bespoke stage artworks (world map, storyboard strip, camera lens, continuity archive) and a single visual pipeline. Production controls remain distinct from destructive or review actions.
- Existing records, routes, local-first behavior and approval semantics remain unchanged.

## Surface rules

1. **Discover** — the Overview leads with the active world, current episode, approved key art, production counts and the latest storyboard beats.
2. **Direct** — Episodes, Script and Panel Board retain a common visual language so story structure, performance and shot planning feel connected.
3. **Generate** — the Generation Desk and shared media controls use the same action hierarchy and control surfaces without implying that external media engines are directly embedded.
4. **Finish** — Sound Studio, Review & Governance, Asset Library and Cloud & Sync retain clear state, approval and provenance cues.
5. **Navigate** — Plan → Create → Manage remains the information architecture; the sitemap and command palette stay keyboard- and touch-friendly.

## Implementation

- `studio-ui/src/skin.css` is a dedicated visual layer imported after the existing component stylesheet.
- It centralizes the visual tokens and responsive overrides without rewriting production data logic.
- `Overview` uses an existing approved image asset for its hero only when a browser object URL is available; pending images are not silently promoted into featured artwork.
- Existing Vite build and route tests are the validation gates.
