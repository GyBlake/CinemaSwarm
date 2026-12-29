# Through the Dust — EP011 bounded source and continuity audit

**Date:** 2026-12-28  
**Branch:** `world/through-the-dust-duat-150ep-20261218`  
**Episode:** S01E011 · Not One Underworld  
**Status:** Structural packet and source-boundary repair recorded; screenplay remains UNAPPROVED.

## Artifacts inspected before edits

- `studio-ui/src/seeds/duat-script-seed-v1.js`
- `studio-ui/src/seeds/duat-script-source-annotations-001-150.js`
- `studio-ui/src/seeds/duat-game-mechanics-001-150.js`
- `studio-ui/src/seeds/duat-storyboard-panels-001-020.js`
- `studio-ui/src/seeds/duat-continuity-seed-v1.js`
- `studio-ui/src/seeds/duat-audio-cue-seed-v1.js`
- `studio-ui/src/db.js`
- EP010 and EP012 adjacent screenplay records.

## Work performed

- Made EP011's opening explicitly carry the word “Remember” from EP010 on Henu's papyrus.
- Clarified that the two floating sheets are didactic dramatic devices, not claimed reproductions of specific historical manuscripts.
- Strengthened source annotation: Amduat and Book of Gates share a nocturnal solar-journey theme but are distinct compositions with different textual and iconographic arrangements. The two sheets are not interchangeable maps.
- Added final image and script links to `duat-source-note-e011`, `duat-production-packet-e011-v1`, and `DUAT-GM-011`; reconciled word-count metadata.
- Created EP011 production packet with separate-corpus guardrails, Concept Weaving mechanic, visual direction, asset dependencies, continuity and music plan.
- Integrated EP011 packet into `studio-ui/src/db.js`, checking the world, adjacent episodes, source annotation and five storyboard panels before writing packet metadata.
- Re-performed EP010→EP011 “Remember” handoff and EP011→EP012 star-chamber handoff. The Henu identity hold from EP009→EP010 remains unresolved and is not silently cleared.
- Added continuous score/SFX plan: EP010's reed note and papyrus rustle lead into two distinct alternating phrases; the water motif persists beneath both and hands into EP012.

## Acceptance checks

| Check | Result | Evidence |
|---|---|---|
| EP010 “Remember” handoff | PASS | Word remains visible on Henu's papyrus at EP011 opening |
| Amduat vs Book of Gates | PASS | Script and packet name them separately |
| Shared theme vs distinct corpus | PASS | Source note and packet state overlap without identity |
| Floating sheets as historical artifacts | PASS | Explicitly marked didactic dramatic devices |
| Book of Gates vs Book of the Dead gate spells | PASS | Source review guardrail added |
| EP011 final image and metadata links | PASS | Script metadata and final image |
| EP011→EP012 star-chamber handoff | PASS | EP011 wall opens to chamber; EP012 opens in chamber |
| Henu identity from EP009/EP010 | UNMEASURED | Carried forward without invented resolution |
| Gameplay | UNMEASURED | DUAT-GM-011 not playtested |
| Historical review | UNMEASURED | Specialist review required |
| Visual/media | UNMEASURED | Five textual panels; no approved/generated media |
| Audio | UNMEASURED | Cue plan only; no recording or mix |
| Source provenance | BLOCKED | Project cosmology source matrix and originating annotation Markdown not found |

## Public sources checked 2026-12-28

- The Met, ["Amduat" Papyrus of Djedmutesankh](https://www.metmuseum.org/art/collection/search/550898) — a specific Amduat papyrus and its selected hour sections.
- Global Egyptian Museum, [The Book of Gates](https://globalegyptianmuseum.org/glossary.aspx?id=373) — separate composition with gatekeepers, divisions and its own historical development.
- The source distinction does not claim that the two compositions have no shared themes. Their shared nocturnal solar-journey theme does not make them the same text. <https://www.metmuseum.org/art/collection/search/550898> <https://globalegyptianmuseum.org/glossary.aspx?id=373>

## Commits

- EP011 screenplay and final image: `6269e68a579168561a9edd7d01f7bdf8e0c45d3e`
- Source annotation: `1a965cc1367736c24408895b6d8721c471caeb0b`
- Continuity ledger: `71659150526dc438ec3e430c1e94cc77c5fa2986`
- Audio cue plan: `4caf1e93fa5f9872d770e3466c8b431472b8edfd`
- Production packet: `89f341c29e8c93a19c829ab5f45e3fe071c745bb`
- Studio DB integration: `19360d4e4742361d4df5302c129bf2f8a324b03e`

No episode is approved or published by these commits. No generated asset, recorded audio, playable rendered master or published episode is claimed.
