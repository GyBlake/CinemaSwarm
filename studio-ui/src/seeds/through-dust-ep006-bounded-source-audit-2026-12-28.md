# Through the Dust — EP006 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E006 · A Name Is a Door  
**Status:** Structural repair recorded; script remains UNAPPROVED.

## Repository artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-production-packet-006-v1.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/seeds/duat-studio-seed-v1.js`

## Failure found and repaired

**EP005→EP006 crossing contradiction.** EP005 explicitly ends without a crossing and leaves the boatman's question unresolved. The prior EP006 packet implied that a crossing had been elided and opened with the boat touching the far bank. That silently resolved a dependency and could imply payment/passage.

Repair: EP006 now remains on the same bank. The boat stays moored behind Pharaoh and Henu; the boatman's question remains open; no toll, offering exchange, departure, or crossing occurs. The guardian is still a distinct, unidentified figure. The script, production packet, storyboard panel 1, continuity record, and sound plan now agree.

## EP006 acceptance checks

| Check | Result | Evidence |
|---|---|---|
| Same-bank bridge from EP005 | PASS | Script and packet state no crossing |
| Boatman's question remains unresolved | PASS | Packet and continuity preserve open question |
| Boatman distinct from guardian | PASS | Packet separation lock retained |
| Ba/ka and offerings persist | PASS | Packet incoming state retained; no resource consumed |
| Daughter remains voice-only | PASS | Script and packet preserve off-screen voice |
| Pharaoh's personal name remains unassigned | PASS | Script and REN-02 state flags |
| First Gate remains closed | PASS | Script and REN-02 state flags |
| Abstract glow is not a fabricated hieroglyph | PASS | REN-02 rule and visual guardrail |
| EP006→EP007 handoff | PASS | Missing sign glows at EP006 end and is the EP007 opening cue |
| Final image and metadata links | PASS | Script metadata now links source annotation, production packet and REN-02 |
| Music continuity plan | PASS (plan only) | EP005 water/reed motif narrows in EP006 and hands into EP007 dry wind/pulse |
| Source provenance | BLOCKED | Referenced originating Markdown source paths were not found; JS records are present |
| Historical interpretation | UNMEASURED | No episode-specific primary-text witness for this exact gate action; specialist review required |
| Gameplay | UNMEASURED | REN-02 remains draft, not playtested |
| Visual/media approval | UNMEASURED | Textual boards and direction only; no approved or generated media |
| Audio recording/mix | UNMEASURED | Cue plans only; no recorded audio or mix |

## Historical-source boundary

The episode's gate challenge is explicitly fictional. The ren learning line is qualified and must not be presented as proof of a universal spoken-name password. Public scholarly/museum references checked 2026-12-28:

- Smarthistory, [Ancient Egyptian mortuary texts](https://smarthistory.org/ancient-egyptian-mortuary-texts/) — distinguishes the major funerary corpora and their historical contexts.
- Yale Peabody Museum, [Egyptian Book of the Dead](https://echoesofegypt.peabody.yale.edu/hieroglyphs/egyptian-book-dead) — explains manuscript variation and personal-name spaces.
- University of Chicago ISAC, [The Egyptian Book of the Dead: documents in the OI Museum](https://isac.uchicago.edu/publications/egyptian-book-dead-documents-oi-museum) — documents a collection of distinct Eighteenth Dynasty and later objects/manuscripts.

These sources contextualize textual variation and personal naming; they do not attest the fictional gate test. Specialist approval is not claimed.

## Audio handoff

EP005's low reed/water and wooden-hull pulse carries into EP006. EP006 narrows the water motif to a breath with sparse stone resonance and an unresolved interval. The sustained final note hands into EP007, where dry wind interrupts the water motif and a muted pulse begins beneath each footprint. This is a written cue plan only.

## Provenance warning

The script and source-annotation records still reference originating Markdown paths that were not found at their expected repository paths. The current JavaScript seed records are inspectable and have been linked, but they do not retroactively prove the missing Markdown source. Preserve this blocker until the original is recovered or a separately approved provenance supersession is recorded.

## Commit set

- Screenplay same-bank continuity and metadata repair: `62dd6658fe9d32eb704ccc91a112b5a4c873a47b`
- Continuity ledger update: `b6ca10cf03d4d7bd4c0d54a9fb201392ae929f36`
- Production packet correction: `a2db3f37637feabde1c48f84cb97cf2c769064f9`
- Storyboard alignment: `7174479adcaf165092b962ac101af73471df532e`
- Source annotation boundary/provenance: `b171afa90105c8c03c7a1210f28f8b3b3e733c51`
- Audio cue plan: `8cac50a4aab2771e9ad525c44a09ac7bfe72d110`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master, or published episode is claimed.
