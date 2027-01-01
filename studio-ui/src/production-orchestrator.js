export const PRODUCTION_STAGES = [
  { id: "world", label: "World foundation", page: "Worlds", instruction: "Confirm the world bible, canon and cast." },
  { id: "cast", label: "Character identity assets", page: "Characters", instruction: "Generate and review canonical identity assets." },
  { id: "episodes", label: "Season architecture", page: "Episodes", instruction: "Create and review every episode in this world." },
  { id: "scripts", label: "Screenplay drafts", page: "Script", instruction: "Author a screenplay for every episode." },
  { id: "scenes", label: "Scenes and shot plans", page: "Panel Board", instruction: "Break every episode into ordered, directed panels." },
  { id: "briefs", label: "Production briefs", page: "Generation Desk", instruction: "Compile a provider brief for every shot." },
  { id: "storyboards", label: "Storyboard frames", page: "Asset Library", instruction: "Import and link a storyboard image to every panel." },
  { id: "renders", label: "Rendered shots", page: "Asset Library", instruction: "Import and link a finished video to every panel." },
  { id: "sound", label: "Sound package", page: "Sound Studio", instruction: "Attach rendered audio to every episode cue." },
  { id: "assembly", label: "Episode assembly", page: "Asset Library", instruction: "Import the assembled episode master and tag it final-master." },
  { id: "qa", label: "Continuity and QA", page: "Review & Governance", instruction: "Pass narrative, canon and visual review for every panel." },
  { id: "archive", label: "Delivery and archive", page: "Cloud & Sync", instruction: "Back up the workspace, then record the archive location." }
];

const hasText = (value) => typeof value === "string" && value.trim().length > 0;

export function evaluateProductionRun(worldId, workspace, run = {}) {
  const world = (workspace.worlds || []).find((item) => item.id === worldId);
  const characters = (workspace.characters || []).filter((item) => item.worldId === worldId);
  const episodes = (workspace.episodes || []).filter((item) => item.worldId === worldId).sort((a, b) => (a.number || 0) - (b.number || 0));
  const episodeIds = new Set(episodes.map((item) => item.id));
  const panels = (workspace.panels || []).filter((item) => episodeIds.has(item.episodeId));
  const assets = workspace.assets || [];
  const cues = (workspace.cues || []).filter((item) => episodeIds.has(item.episodeId));
  const reviews = workspace.reviews || [];
  const panelIds = new Set(panels.map((panel) => panel.id));
  const worldReviews = reviews.filter((review) => panelIds.has(review.panelId));
  const characterIds = new Set(characters.map((item) => item.id));
  const relevantAssets = assets.filter((asset) => characterIds.has(asset.characterId) || episodeIds.has(asset.episodeId) || panels.some((panel) => panel.id === asset.panelId));
  const relevantRecords = [world, ...characters, ...episodes, ...panels, ...relevantAssets, ...cues, ...worldReviews].filter(Boolean);
  const latestWorkspaceChange = relevantRecords.map((record) => Date.parse(record.updatedAt || record.createdAt || "")).filter(Number.isFinite).reduce((latest, value) => Math.max(latest, value), 0);
  const archiveReceipt = run.stageStates?.archive;
  const archiveTime = Date.parse(archiveReceipt?.completedAt || "");
  const archiveIsCurrent = Number.isFinite(archiveTime) && archiveTime > 0 && archiveTime >= latestWorkspaceChange && hasText(archiveReceipt?.location);
  const linkedAsset = (panel, kind) => assets.some((asset) => asset.panelId === panel.id && asset.kind === kind && (kind !== "Image" || asset.imageApprovalStatus === "Approved"));
  const approvedIdentity = (character) => assets.some((asset) =>
    asset.kind === "Image" && asset.imageApprovalStatus === "Approved" &&
    (asset.id === character.avatarAssetId ||
      ((character.referenceAssetIds || []).includes(asset.id) && asset.characterId === character.id &&
        ["Character reference", "Character avatar"].includes(asset.assetRole))));
  // Script existence is measured separately from canon/art approval. Later QA remains mandatory.
  const hasScript = (episode) => hasText(episode.scriptDraft) || hasText(episode.canonicalScriptDraft) ||
    (Array.isArray(episode.screenplay?.scenes) && episode.screenplay.scenes.length > 0 &&
      episode.screenplay.scenes.every((scene) => hasText(scene.action)));
  const episodeTarget = Number.isInteger(world?.episodeTarget) && world.episodeTarget > 0 ? world.episodeTarget : episodes.length;
  const planComplete = (panel) => hasText(panel.beat) && (hasText(panel.shot) || hasText(panel.videoPrompt));
  const stages = [
    { id: "world", label: "World foundation", page: "Worlds", instruction: "Confirm the world bible, canon and cast.", done: Boolean(world && hasText(world.logline) && hasText(world.canon) && characters.length), count: world && hasText(world.logline) && hasText(world.canon) && characters.length ? 1 : 0, total: 1, detail: world ? characters.length + " world-scoped characters" : "World record not found" },
    { id: "cast", label: "Character identity assets", page: "Characters", instruction: "Generate and review a canonical avatar/reference for every character.", done: characters.length > 0 && characters.every(approvedIdentity), count: characters.filter(approvedIdentity).length, total: characters.length || 1, detail: "Canonical identity images linked to the cast" },
    { id: "episodes", label: "Season architecture", page: "Episodes", instruction: "Create and review every episode in this world.", done: episodes.length > 0 && episodes.length === episodeTarget, count: episodes.length, total: episodeTarget || 1, detail: episodes.length + " episodes registered; target " + (episodeTarget || "not yet established") },
    { id: "scripts", label: "Screenplay drafts", page: "Script", instruction: "Author a screenplay for every episode; drafts still require canon and continuity review.", done: episodes.length > 0 && episodes.every(hasScript), count: episodes.filter(hasScript).length, total: episodes.length || 1, detail: "Draft existence only; approval is not inferred" },
    { id: "scenes", label: "Scenes and shot plans", page: "Panel Board", instruction: "Break every episode into ordered, directed panels.", done: panels.length > 0 && episodes.every((episode) => panels.some((panel) => panel.episodeId === episode.id)) && panels.every(planComplete), count: panels.filter(planComplete).length, total: panels.length || 1, detail: panels.length + " panels; every episode needs directed shots" },
    { id: "briefs", label: "Production briefs", page: "Generation Desk", instruction: "Compile a provider brief for every shot.", done: panels.length > 0 && panels.every((panel) => hasText(panel.videoPrompt) && panel.videoPrompt.trim().length >= 40), count: panels.filter((panel) => hasText(panel.videoPrompt) && panel.videoPrompt.trim().length >= 40).length, total: panels.length || 1, detail: "Each panel needs a compiled, saved production prompt" },
    { id: "storyboards", label: "Storyboard frames", page: "Asset Library", instruction: "Import and link a storyboard image to every panel.", done: panels.length > 0 && panels.every((panel) => linkedAsset(panel, "Image")), count: panels.filter((panel) => linkedAsset(panel, "Image")).length, total: panels.length || 1, detail: "Linked image references across panels" },
    { id: "renders", label: "Rendered shots", page: "Asset Library", instruction: "Import and link a finished video to every panel.", done: panels.length > 0 && panels.every((panel) => linkedAsset(panel, "Video")), count: panels.filter((panel) => linkedAsset(panel, "Video")).length, total: panels.length || 1, detail: "Linked rendered video clips across panels" },
    { id: "sound", label: "Sound package", page: "Sound Studio", instruction: "Attach rendered audio to every episode cue.", done: episodes.length > 0 && cues.length > 0 && episodes.every((episode) => cues.some((cue) => cue.episodeId === episode.id)) && cues.every((cue) => assets.some((asset) => asset.id === cue.assetId && asset.kind === "Audio")), count: cues.filter((cue) => assets.some((asset) => asset.id === cue.assetId && asset.kind === "Audio")).length, total: cues.length || 1, detail: cues.length + " cues; every cue must reference an imported audio asset" },
    { id: "assembly", label: "Episode assembly", page: "Asset Library", instruction: "Import the assembled episode master and tag it final-master.", done: episodes.length > 0 && episodes.every((episode) => assets.some((asset) => asset.episodeId === episode.id && asset.kind === "Video" && (asset.tags || []).includes("final-master"))), count: episodes.filter((episode) => assets.some((asset) => asset.episodeId === episode.id && asset.kind === "Video" && (asset.tags || []).includes("final-master"))).length, total: episodes.length || 1, detail: "Each episode needs a final-master video asset" },
    { id: "qa", label: "Continuity and QA", page: "Review & Governance", instruction: "Pass narrative, canon and visual review for every panel.", done: panels.length > 0 && panels.every((panel) => ["Narrative", "Canon integrity", "Visual continuity"].every((discipline) => worldReviews.some((review) => review.panelId === panel.id && review.discipline === discipline && review.status === "Pass"))), count: panels.filter((panel) => ["Narrative", "Canon integrity", "Visual continuity"].every((discipline) => reviews.some((review) => review.panelId === panel.id && review.discipline === discipline && review.status === "Pass"))).length, total: panels.length || 1, detail: "Three explicit review passes required per panel" },
    { id: "archive", label: "Delivery and archive", page: "Cloud & Sync", instruction: "Back up the workspace, then record the archive location.", done: archiveIsCurrent, count: archiveIsCurrent ? 1 : 0, total: 1, detail: archiveIsCurrent ? run.stageStates.archive.location : (archiveReceipt?.location ? "Workspace changed after the last archive; create a fresh backup" : "Awaiting verified backup location") }
  ];
  let priorComplete = true;
  return stages.map((stage) => {
    const complete = Boolean(stage.done);
    const status = !priorComplete ? "blocked" : complete ? "complete" : "ready";
    priorComplete = priorComplete && complete;
    return { ...stage, status };
  });
}
