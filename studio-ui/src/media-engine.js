export const MEDIA_TASKS = [
  { id: "image", label: "Image / key art", output: "image", guidance: "Create or edit a still image. Preserve approved identity references." },
  { id: "video", label: "Cinematic video", output: "video", guidance: "Create a continuous shot or sequence. Respect shot timing and continuity." },
  { id: "music", label: "Music / score", output: "audio", guidance: "Compose score or song. Respect genre, instrumentation, mood, duration and lyric brief." },
  { id: "voice", label: "Voice / dialogue", output: "audio", guidance: "Generate the specified performance using an approved voice reference or selected voice." },
  { id: "sound", label: "Sound effects / ambience", output: "audio", guidance: "Create sound effects or environmental ambience for the scene." },
  { id: "three_d", label: "3D asset", output: "3d", guidance: "Create a 3D asset suitable for the specified production use." },
  { id: "edit", label: "Edit / finish", output: "edit", guidance: "Transform, extend, reframe, dub, upscale or assemble existing media." }
];

const clean = (value) => String(value ?? "").trim();
const unique = (items) => [...new Set(items)];

export function buildMediaBrief(input, workspace) {
  const task = MEDIA_TASKS.find((item) => item.id === input.task);
  if (!task) throw new Error("Choose a supported media task.");
  const prompt = clean(input.prompt);
  if (prompt.length < 12) throw new Error("Add a production prompt of at least 12 characters.");

  const episode = workspace.episodes.find((item) => item.id === input.episodeId) || null;
  const panel = workspace.panels.find((item) => item.id === input.panelId) || null;
  if (input.episodeId && !episode) throw new Error("The selected episode is not in this workspace.");
  if (input.panelId && (!panel || panel.episodeId !== episode?.id)) {
    throw new Error("The selected panel must belong to the selected episode.");
  }

  const sceneCharacterNames = new Set((panel?.characterNames || []).map((name) => String(name).trim().toLocaleLowerCase()));
  const sceneCharacterIds = sceneCharacterNames.size
    ? workspace.characters.filter((character) =>
      sceneCharacterNames.has(String(character.name).trim().toLocaleLowerCase()) &&
      (!episode?.worldId || !character.worldId || character.worldId === episode.worldId)
    ).map((character) => character.id)
    : [];
  const selectedCharacterIds = unique([...(input.characterIds || []), ...sceneCharacterIds]);
  const characterRecords = selectedCharacterIds
    .map((id) => workspace.characters.find((character) => character.id === id))
    .filter(Boolean);
  if (episode?.worldId && characterRecords.some((character) => character.worldId && character.worldId !== episode.worldId)) {
    throw new Error("The selected character belongs to a different world than this episode.");
  }
  const automaticReferenceIds = characterRecords.flatMap((character) => [
    character.avatarAssetId,
    ...(character.referenceAssetIds || [])
  ]).filter(Boolean);
  const selectedAssets = unique([...(input.referenceAssetIds || []), ...automaticReferenceIds])
    .map((id) => workspace.assets.find((asset) => asset.id === id))
    .filter(Boolean)
    .map((asset) => ({
      assetId: asset.id,
      name: asset.name,
      kind: asset.kind,
      role: asset.assetRole || "Production reference",
      approval: asset.kind === "Image" ? (asset.imageApprovalStatus || "Pending review") : "Not applicable",
      providerUploadRequired: true
    }));

  const characters = characterRecords.map((character) => ({
    characterId: character.id,
    name: character.name,
    identity: character.identity || character.description || "",
    appearance: character.canonicalAppearance || character.appearance || character.visualDescription || "",
    wardrobe: character.baselineWardrobe || "",
    equipment: character.baselineEquipment || "",
    voice: character.voice || character.voiceDescription || "",
    approvedReferenceAssetIds: (character.referenceAssetIds || []).filter((id) =>
      selectedAssets.some((asset) => asset.assetId === id && asset.approval === "Approved")
    )
  }));

  return {
    format: "cinemaswarm-higgsfield-media-brief",
    version: 1,
    provider: "Higgsfield",
    task: task.id,
    outputType: task.output,
    createdAt: new Date().toISOString(),
    project: clean(input.project) || "CinemaSwarm",
    episode: episode ? { id: episode.id, number: episode.number, title: episode.title } : null,
    panel: panel ? {
      id: panel.id, number: panel.number, title: panel.title,
      beat: panel.beat || "", shot: panel.shot || "", audio: panel.audio || "",
      dialogue: panel.dialogue || "", performance: panel.performance || "",
      visualPrompt: panel.visualPrompt || "", videoPrompt: panel.videoPrompt || "", negativePrompt: panel.negativePrompt || "",
      camera: panel.camera || "", composition: panel.composition || "", lighting: panel.lighting || "",
      soundDesign: panel.soundDesign || "", musicDirection: panel.musicDirection || "",
      durationSeconds: panel.durationSeconds || null, locationName: panel.locationName || "",
      continuityNotes: panel.continuityNotes || ""
    } : null,
    characters,
    references: selectedAssets,
    prompt,
    constraints: {
      continuity: clean(input.continuity) || "Preserve approved character identity, wardrobe and prop continuity. Do not invent changes.",
      negative: clean(input.negative),
      aspectRatio: clean(input.aspectRatio) || "16:9",
      durationSeconds: input.durationSeconds ? Number(input.durationSeconds) : null,
      resolution: clean(input.resolution) || "Provider default; confirm in the live model catalog.",
      approvalRequiredBeforeGeneration: true
    },
    execution: {
      mode: "human-approved-provider-handoff",
      providerConnection: "ChatGPT Higgsfield connector",
      providerUploadRequired: selectedAssets.length > 0,
      note: "Local Studio asset IDs are provenance references, not Higgsfield uploads. Upload the selected source files to Higgsfield and bind the resulting provider assets before generation."
    }
  };
}

export function formatHiggsfieldHandoff(brief) {
  const task = MEDIA_TASKS.find((item) => item.id === brief.task);
  const lines = [
    "CINEMASWARM · HIGGSFIELD PRODUCTION HANDOFF",
    "Task: " + task.label,
    "Output: " + brief.outputType,
    "Project: " + brief.project,
    brief.episode ? "Episode: " + brief.episode.number + " · " + brief.episode.title : "",
    brief.panel ? "Panel: " + brief.panel.number + " · " + brief.panel.title : "",
    "",
    "PRODUCTION PROMPT",
    brief.prompt,
    "",
    "TASK GUIDANCE",
    task.guidance,
    "",
    "SCENE GENERATION BRIEF",
    brief.panel ? [brief.panel.locationName ? "Location: " + brief.panel.locationName : "", "Duration: " + (brief.panel.durationSeconds || "Provider default") + " seconds", "Visual prompt: " + brief.panel.visualPrompt, "Video prompt: " + brief.panel.videoPrompt, "Negative prompt: " + brief.panel.negativePrompt, "Camera: " + brief.panel.camera, "Composition: " + brief.panel.composition, "Lighting: " + brief.panel.lighting, "Sound design: " + brief.panel.soundDesign, "Music direction: " + brief.panel.musicDirection].filter(Boolean).join("\n") : "No scene selected.",
    "",
    "CHARACTER CONTINUITY",
    ...brief.characters.map((character) => [
      character.name,
      character.identity,
      character.appearance,
      character.wardrobe ? "Baseline wardrobe: " + character.wardrobe : "",
      character.equipment ? "Baseline equipment: " + character.equipment : "",
      character.voice,
      "Approved linked references: " + (character.approvedReferenceAssetIds.join(", ") || "none")
    ].filter(Boolean).join("\n")),
    "",
    "REFERENCE ASSETS",
    ...brief.references.map((asset) => "- " + asset.name + " [" + asset.kind + "] · " + asset.role + " · " + asset.approval + " · upload to Higgsfield before use"),
    "",
    "CONTINUITY RULE",
    brief.constraints.continuity,
    brief.constraints.negative ? "NEGATIVE CONSTRAINTS\n" + brief.constraints.negative : "",
    "FORMAT: " + brief.constraints.aspectRatio,
    brief.constraints.durationSeconds ? "DURATION: " + brief.constraints.durationSeconds + " seconds" : "",
    "RESOLUTION: " + brief.constraints.resolution,
    "",
    "Do not claim a render is complete until Higgsfield returns a completed job and the result is imported into CinemaSwarm for review."
  ];
  return lines.filter((line) => line !== undefined).join("\n");
}
