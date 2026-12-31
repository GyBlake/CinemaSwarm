/**
 * Keep every production registry inside the selected story estate.
 * Global registries remain available to the Worlds directory and workspace backup.
 */
export function scopeWorkspaceToWorld(workspace, worldId) {
  if (!worldId) return workspace;
  const episodes = workspace.episodes.filter((item) => item.worldId === worldId);
  const episodeIds = new Set(episodes.map((item) => item.id));
  const characters = workspace.characters.filter((item) => item.worldId === worldId);
  const characterIds = new Set(characters.map((item) => item.id));
  const panels = workspace.panels.filter((item) => episodeIds.has(item.episodeId) || item.worldId === worldId);
  const panelIds = new Set(panels.map((item) => item.id));
  const characterAssetIds = new Set(characters.flatMap((item) => item.referenceAssetIds || []));
  const assets = workspace.assets.filter((item) =>
    item.worldId === worldId ||
    episodeIds.has(item.episodeId) ||
    panelIds.has(item.panelId) ||
    characterIds.has(item.characterId) ||
    characterAssetIds.has(item.id)
  );
  const assetIds = new Set(assets.map((item) => item.id));
  const cues = workspace.cues.filter((item) =>
    episodeIds.has(item.episodeId) || panelIds.has(item.panelId) || assetIds.has(item.assetId)
  );
  const reviews = workspace.reviews.filter((item) => panelIds.has(item.panelId));
  const characterStates = workspace.characterStates.filter((item) =>
    characterIds.has(item.characterId) || episodeIds.has(item.episodeId) || panelIds.has(item.panelId)
  );
  const agents = (workspace.agents || []).filter((item) => !item.worldId || item.worldId === worldId);
  const productionRuns = (workspace.productionRuns || []).filter((item) => item.worldId === worldId);
  return { ...workspace, characters, episodes, panels, characterStates, assets, cues, reviews, agents, productionRuns };
}
