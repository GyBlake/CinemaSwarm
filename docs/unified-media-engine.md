# Unified Media Engine · CinemaSwarm Studio 2.0

**Decision:** Higgsfield remains CinemaSwarm's primary external media-generation workspace and current human-approved handoff. CinemaSwarm owns the creative control plane. Alternative models may be evaluated locally against the same production contract, but evaluation is not an execution adapter or subscription approval. Do not add separate paid subscriptions by default.

## One production graph, replaceable execution providers

| Layer | Responsibility |
|---|---|
| Nexus / CinemaSwarm | World seed, canon, story, characters, scripts, direction, shot contracts, identity and continuity, approval gates |
| Studio Generation Desk | Compile production context into a provider-ready brief; bind episode, panel, cast and source assets; retain provenance |
| Higgsfield | Generate/edit image, video, music, speech/voice, sound effects, dubbing, and 3D outputs; manage provider jobs |
| CinemaSwarm Asset Library | Import the returned media, retain source and provider job references, assign to episode/panel, review and approve |
| Sound Studio / Episode Renderer | Arrange score, ambience, dialogue and effects; editorial assembly and final review |

## Supported media lanes

- **Image:** key art, character and environment references, storyboard frames, image editing.
- **Video:** text/image/video/audio-reference generation, shot animation, video editing and extension, motion transfer, reframing and enhancement.
- **Audio:** music and songs, voice/dialogue, speech, dubbing/translation, stem separation and sound effects.
- **3D:** image/text-to-3D assets, texturing, PBR, rigging and animation where the selected model supports it.
- **Finishing:** provider editing tools plus CinemaSwarm's local editorial cue timeline and episode assembly. CinemaSwarm's current Sound Studio is an editorial audition/cue arrangement, not a professional DAW or mastering suite.

The exact model and parameters are selected from the live Higgsfield catalog at execution time. Do not hardcode model IDs or assume every model supports every reference type, duration, aspect ratio or resolution.

## Generation contract

Every handoff must carry:
1. task and output type;
2. project, episode and panel IDs where applicable;
3. source prompt plus camera/performance/audio direction;
4. character identity and approved reference links;
5. local asset provenance and approval state;
6. continuity and negative constraints;
7. output format requirements;
8. a human approval boundary before paid generation;
9. provider job ID, status, returned media URL and import receipt after execution.

**Important asset boundary:** a CinemaSwarm IndexedDB asset ID is not a Higgsfield media ID. The source file must be uploaded through the connected Higgsfield workflow and the provider's returned media/Element ID bound before it can be used as a generation reference. Pending/rejected local images must never be silently presented as approved canon.

## Execution and account boundary

The ChatGPT Higgsfield connector can execute supported provider tools in this conversation. The Studio browser application cannot call that private connector directly, and the repository does not contain a user-authorized standalone Higgsfield API credential. Therefore this implementation compiles and exports an auditable handoff; execution is performed through the connected Higgsfield workflow, and completed outputs are imported back into Studio. Do not put connector tokens, OAuth credentials or provider secrets in browser code, Git, or Vite environment variables.

The separate draft CLI adapter in PR #2 is video-only and has a standalone MCP authentication boundary. It is not the Studio's all-media execution adapter and must not be represented as one.

## Spend and subscription rule

- One Higgsfield subscription/workspace is the default media-generation spend.
- Quote or inspect model costs before each paid render.
- No generation is submitted by merely compiling a brief.
- Do not start a trial, upgrade, purchase credits or spend credits without explicit user approval.
- Add a second paid provider only after a documented capability failure that blocks production and the user approves the exception.

## Acceptance gates

- Brief compiles for image, video, music, voice, sound, 3D and edit tasks.
- Episode/panel links are validated.
- Only explicitly approved image references are labeled approved.
- Provider upload requirements are visible.
- Brief export includes continuity and negative constraints.
- Provider completion is not claimed until a real job receipt exists.
- Returned media is imported into Asset Library and passes the existing image/visual/canon review gates.


## Evidence-gated provider review

Generation Desk now supports a local, optional comparison before any provider execution. Select quality, total-job cost, or latency as the ranking priority. Compile a brief, download its candidate evidence template, gather provider evidence externally, then paste the populated JSON array and recompile. The compiled asset records the review, rejection reasons, evidence timestamps and candidate recommendation. No job is submitted and the existing Higgsfield handoff remains unchanged.

- **Eligibility:** exact task/output/format/duration/reference-kind counts, explicit supported capability and dated source, unexpired total-job quote in integer USD cents, and a comparable empirical benchmark. A provider credit balance or a price in unrelated credits is not a normalized USD quote. Missing, stale, duplicate or incompatible claims are excluded.
- **Freshness:** capability and benchmark samples must be no more than 30 days old; the quote must also be within its stated expiry. Recheck live availability and price immediately before execution. These are conservative review defaults, not provider SLAs.
- **Benchmarks:** compare only identical suite/version, reference set, settings and output targets. The initial suite naming convention is `cinemaswarm-<task>-v1`. Use at least three independent runs on the same approved, non-sensitive test cases; record the individual results and source reference in a separate benchmark report. Score each output on a 0–100 scale using equal-weight task fidelity, continuity/reference fidelity, technical quality, and usability without repair (each 0–25). Record median end-to-end completion time from accepted submission to completed artifact, excluding human review, and total-job USD quote for the exact request. A failed output must be represented in the quality score; do not exclude failures or claim an unobserved latency. Compare only equivalent benchmark reports. The router validates declared metadata, not the authenticity of operator assertions.
- **Ranking:** lexicographic priority (quality descending, cost ascending, latency ascending), then the other metrics in that order and stable provider/model tie-break. No fabricated composite score or default benchmark. None of the candidates are pre-certified.
- **Governance:** unapproved image references or invalid durations block a recommendation. Execution authorization is always false. The template contains empty evidence, never synthetic production claims. Do not paste sensitive prompts, private signed URLs, credentials or account tokens into evidence fields. Quotes/benchmarks are operator-supplied; verify them against their source before selecting a provider.
- **Provider scope:** Higgsfield, Kling, Sora, Veo/Gemini, OpenArt, ElevenLabs and other providers can be investigated in the review process. This list is a discovery watchlist, not a declaration of current model availability, connectivity, pricing or capability.
- **Remaining gates:** real paid/authorized benchmarks; approved alternative execution adapters with model/version and quote receipts; normalized usage/cost and failure telemetry; rendered-asset QA and reproducible continuity checks; a separate distribution receipt. The Studio still exports the supported Higgsfield handoff, and recommendations do not silently switch it.

### Competitive advancement loop

1. Discover candidate model releases and provider catalog updates; archive dated claims without assuming they are proven.
2. Run the fixed benchmark protocol only after approved access and spend. Compare against the current reference baseline.
3. Route each production task by evidence and bottleneck; retain the current provider as fallback without silently substituting a new model.
4. Import actual outputs and job receipts, run the existing continuity and technical gates, and record accepted-output cost, rejection rate and latency.
5. Review regressions and promote only after an equivalent benchmark, human approval, and integration tests pass.

Tests: `node --test studio-ui/src/media-engine.test.js studio-ui/src/provider-routing.test.js` exercises the local decision engine using synthetic evidence only.

### Executable benchmark lab (video v1)

`benchmarks/video-v1.json` defines an original, non-sensitive fixed prompt and exact output contract (5 seconds, 9:16, 720 × 1280, no audio stream). `benchmark_engine.py` generates a request fingerprint and unique attempt identifiers, compiles quote-only connector handoffs for Higgsfield and OpenArt, and verifies locally imported media with FFprobe and SHA-256. This is not a live API client: execution still occurs in an authorized provider workspace using the current provider quote and explicit budget approval. Never add provider tokens, signed URLs, quote handles, account balances, or private receipts to Git.

1. Create a private experiment plan using the exact model ID discovered from the current provider catalog. Keep all experiment files outside the public repository:
   ```bash
   mkdir -p /tmp/cinemaswarm-lab
   python benchmark_engine.py plan --provider Higgsfield --model MODEL_ID --run-id lab-001 --samples 3 > /tmp/cinemaswarm-lab/plan.json
   python benchmark_engine.py handoff --plan /tmp/cinemaswarm-lab/plan.json
   ```
   The handoff is quote-only, never an authorization. Verify returned settings and availability; if the quote changes the contract, reject it rather than silently weakening the benchmark. Keep provider credit units separate. Do not start a trial or upgrade accounts to bypass insufficient balance.
2. Obtain explicit approval for each exact quote or bounded batch; submit through an authorized connector. Capture the provider's actual job ID, actual accept/terminal UTC times and billing evidence. A quote is not a bill and a queued job is not completed media. If submission outcome is ambiguous, reconcile provider history instead of starting a duplicate.
3. After terminal results, import the actual artifact locally, complete blind manual review using the fixed rubric, and prepare one private JSON receipt per attempt with the fields below. A failed job uses `status: "failed"`, `accepted: false`, and no media. Preserve technically rejected outputs as rejected receipts rather than hiding them.
   ```json
   {
     "attemptId": "exact attemptId from plan",
     "requestSha256": "exact requestSha256 from plan",
     "provider": "Higgsfield",
     "model": "MODEL_ID",
     "jobId": "actual provider job identifier",
     "acceptedAt": "2026-12-31T20:00:00Z",
     "terminalAt": "2026-12-31T20:00:10Z",
     "status": "completed",
     "accepted": false,
     "rubric": {"taskFidelity": 0, "continuity": 0, "technicalQuality": 0, "usability": 0},
     "billed": null
   }
   ```
   The example is a placeholder, not measured results. Set `billed` only when there is evidence of actual billing: `{"unit":"Higgsfield credits","amount":5,"source":"actual receipt reference"}`. Keep this evidence local.
   ```bash
   python benchmark_engine.py record --plan /tmp/cinemaswarm-lab/plan.json --receipt /tmp/cinemaswarm-lab/raw-1.json --media /tmp/cinemaswarm-lab/take-1.mp4 > /tmp/cinemaswarm-lab/receipt-1.json
   # Collect the validated receipts into one JSON array (receipts.json).
   python benchmark_engine.py summarize --plan /tmp/cinemaswarm-lab/plan.json --receipts /tmp/cinemaswarm-lab/receipts.json
   ```
4. A report with fewer than three independent attempts, unrecorded attempts, provider failures or technically rejected artifacts has no comparable benchmark output. Completed output quality is human-rated, technical metadata is locally probed, and provider job/cost information is operator-supplied; the program cannot independently authenticate provider receipts. Actual costs are aggregated only with complete same-unit billing evidence, never inferred from a quote.
5. Copy a comparable report's `benchmark` object into the Generation Desk candidate evidence template, supply current capability evidence and a valid independently sourced total-job USD quote, and recompile. The benchmark now carries its own request settings; the route evaluator rejects a benchmark measured on incompatible duration, resolution, aspect ratio, reference counts or output type. Previously entered evidence lacking this nested request must be recompiled with the current template. The fixed 5-second no-reference video case does not certify different formats or character-reference continuity jobs.

Reproduce local verification:
```bash
python -m unittest discover -s tests -p test_benchmark_engine.py -v
node --test studio-ui/src/provider-routing.test.js studio-ui/src/media-engine.test.js
```

The tests create synthetic color clips using FFmpeg to verify dimensions, duration, audio absence, artifact hashing, and rejection cases. They are intentionally not labeled as generated-provider quality results.
