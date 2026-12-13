# Unified Media Engine · CinemaSwarm Studio 2.0

**Decision:** Higgsfield is the single external media-generation workspace for CinemaSwarm. CinemaSwarm remains the creative control plane; Higgsfield is the media execution plane. Do not add separate image, video, music, voice, sound-effect, or 3D subscriptions by default.

## One platform, one production graph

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
