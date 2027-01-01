import { createClient } from "@supabase/supabase-js";
import { validateAgentProfile } from "./agent-governance.js";

let client;

export function getCloudConfig(env = import.meta.env || {}) {
  const url = String(env.VITE_SUPABASE_URL || "").trim().replace(/\/$/, "");
  const anonKey = String(env.VITE_SUPABASE_PUBLISHABLE_KEY || env.VITE_SUPABASE_ANON_KEY || "").trim();
  const bucket = String(env.VITE_SUPABASE_STORAGE_BUCKET || "cinemaswarm-media").trim();
  return { url, anonKey, bucket, configured: Boolean(url && anonKey) };
}

export function getSupabaseClient() {
  const config = getCloudConfig();
  if (!config.configured) {
    throw new Error("Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to studio-ui/.env.local.");
  }
  if (!client) {
    client = createClient(config.url, config.anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: "pkce"
      }
    });
  }
  return client;
}

export async function sendMagicLink(email) {
  const normalized = String(email || "").trim().toLowerCase();
  if (!normalized || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    throw new Error("Enter a valid email address.");
  }
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.signInWithOtp({
    email: normalized,
    options: {
      emailRedirectTo: window.location.origin + window.location.pathname,
      shouldCreateUser: true
    }
  });
  if (error) throw error;
  return true;
}

export async function getCloudSession() {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase.auth.getSession();
  if (error) throw error;
  return data.session;
}

export function subscribeToCloudAuth(callback) {
  const supabase = getSupabaseClient();
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session));
  return () => data.subscription.unsubscribe();
}

export async function signOutCloud() {
  const supabase = getSupabaseClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function listCloudProjects() {
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("studio_projects")
    .select("id,name,slug,created_at")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function createCloudProject(name, userId) {
  const projectName = String(name || "").trim();
  if (projectName.length < 2) throw new Error("Project name must contain at least two characters.");
  if (!userId) throw new Error("Sign in before creating a project.");
  const base = projectName.toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 36) || "cinemaswarm-project";
  const slug = base + "-" + crypto.randomUUID().slice(0, 8);
  const supabase = getSupabaseClient();
  const { data, error } = await supabase
    .from("studio_projects")
    .insert({ name: projectName, slug, owner_id: userId })
    .select("id,name,slug,created_at")
    .single();
  if (error) throw error;
  return data;
}

function fileSlug(name) {
  const value = String(name || "asset").trim().replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
  return value.slice(-110) || "asset";
}

async function sha256(blob) {
  if (!globalThis.crypto?.subtle) return null;
  const digest = await crypto.subtle.digest("SHA-256", await blob.arrayBuffer());
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function runtimeSeconds(value) {
  const values = String(value || "").match(/\d+/g);
  return values?.length ? Number(values[values.length - 1]) * 60 : null;
}

function statusToReview(status) {
  if (status === "Pass") return "PASS";
  if (status === "Needs changes") return "FAIL";
  if (status === "Blocked") return "BLOCKED";
  return "UNMEASURED";
}

async function upsertRows(supabase, table, projectId, rows) {
  if (!rows.length) return new Map();
  const result = new Map();
  const batchSize = 100;
  for (let offset = 0; offset < rows.length; offset += batchSize) {
    const batch = rows.slice(offset, offset + batchSize);
    const { data, error } = await supabase
      .from(table)
      .upsert(batch, { onConflict: "project_id,client_key" })
      .select("id,client_key");
    if (error) throw new Error(table + " sync failed in batch " + (Math.floor(offset / batchSize) + 1) + ": " + error.message);
    for (const record of data || []) result.set(record.client_key, record.id);
  }
  return result;
}

export function validateWorkspaceSnapshot(workspace) {
  const stores = ["worlds", "characters", "episodes", "panels", "characterStates", "assets", "cues", "reviews", "agents"];
  const data = Object.fromEntries(stores.map((store) => [store, Array.isArray(workspace?.[store]) ? workspace[store] : []]));
  const maps = {};
  for (const store of stores) {
    maps[store] = new Map();
    for (const record of data[store]) {
      if (!record?.id || typeof record.id !== "string") throw new Error("Every " + store + " record needs a stable local ID.");
      if (maps[store].has(record.id)) throw new Error("Duplicate local ID in " + store + ": " + record.id);
      maps[store].set(record.id, record);
    }
  }
  for (const agent of data.agents) {
    const result = validateAgentProfile(agent);
    if (!result.valid) throw new Error("Agent “" + (agent.name || agent.id) + "” has an invalid governance profile: " + result.errors.join(", "));
  }
  for (const episode of data.episodes) {
    if (!episode.title?.trim()) throw new Error("Every episode requires a title before cloud sync.");
    if (!maps.worlds.has(episode.worldId)) throw new Error("Episode “" + episode.title + "” refers to a missing world.");
  }
  for (const panel of data.panels) {
    if (!panel.title?.trim()) throw new Error("Every panel requires a title before cloud sync.");
    if (!maps.episodes.has(panel.episodeId)) throw new Error("Panel “" + panel.title + "” refers to a missing episode.");
  }
  for (const state of data.characterStates) {
    if (!maps.characters.has(state.characterId)) throw new Error("A character-state record refers to a missing character.");
    if (!maps.episodes.has(state.episodeId)) throw new Error("A character-state record refers to a missing episode.");
    if (state.panelId) {
      const panel = maps.panels.get(state.panelId);
      if (!panel) throw new Error("A character-state record refers to a missing panel.");
      if (panel.episodeId !== state.episodeId) throw new Error("A character-state panel must belong to the selected episode.");
    }
  }
  for (const asset of data.assets) {
    if (asset.episodeId && !maps.episodes.has(asset.episodeId)) throw new Error("Asset “" + asset.name + "” refers to a missing episode.");
    if (asset.panelId) {
      const panel = maps.panels.get(asset.panelId);
      if (!panel) throw new Error("Asset “" + asset.name + "” refers to a missing panel.");
      if (asset.episodeId && panel.episodeId !== asset.episodeId) throw new Error("Asset “" + asset.name + "” is linked to a panel outside its selected episode.");
    }
    for (const referenceId of asset.referenceAssetIds || []) {
      if (!maps.assets.has(referenceId)) throw new Error("Asset “" + asset.name + "” references a missing source asset.");
      if (referenceId === asset.id) throw new Error("An asset cannot reference itself as a source.");
    }
  }
  for (const character of data.characters) {
    if (!character.name?.trim()) throw new Error("Every character requires a name before cloud sync.");
    if (character.worldId && !maps.worlds.has(character.worldId)) throw new Error("Character “" + character.name + "” refers to a missing world.");
    for (const assetId of character.referenceAssetIds || []) {
      if (!maps.assets.has(assetId)) throw new Error("Character “" + character.name + "” references a missing canonical asset.");
    }
  }
  for (const state of data.characterStates) {
    for (const assetId of state.assetIds || []) {
      if (!maps.assets.has(assetId)) throw new Error("A character-state record references a missing evidence asset.");
    }
  }
  for (const cue of data.cues) {
    if (!maps.episodes.has(cue.episodeId)) throw new Error("Sound cue “" + cue.title + "” refers to a missing episode.");
    if (cue.panelId) {
      const panel = maps.panels.get(cue.panelId);
      if (!panel) throw new Error("Sound cue “" + cue.title + "” refers to a missing panel.");
      if (panel.episodeId !== cue.episodeId) throw new Error("Sound cue “" + cue.title + "” is linked to a panel outside its selected episode.");
    }
    if (cue.assetId && !maps.assets.has(cue.assetId)) throw new Error("Sound cue “" + cue.title + "” refers to a missing audio asset.");
  }
  for (const review of data.reviews) {
    if (!maps.panels.has(review.panelId)) throw new Error("A review record refers to a missing panel.");
  }
  return { valid: true, counts: Object.fromEntries(stores.map((store) => [store, data[store].length])) };
}

export async function pushWorkspaceSnapshot(workspace, project, user, options = {}) {
  if (!project?.id || !user?.id) throw new Error("Select a cloud project and sign in before syncing.");
  validateWorkspaceSnapshot(workspace);
  const supabase = options.client || getSupabaseClient();
  const bucket = options.bucket || getCloudConfig().bucket;
  const projectId = project.id;
  const userId = user.id;
  const counts = {};
  const ids = {
    worlds: new Map(),
    characters: new Map(),
    episodes: new Map(),
    panels: new Map(),
    characterStates: new Map(),
    assets: new Map(),
    agents: new Map()
  };
  const rows = (key) => Array.isArray(workspace[key]) ? workspace[key] : [];

  const worldRows = rows("worlds").map((item) => ({
    project_id: projectId, client_key: item.id,
    name: item.name, genre: item.genre || null,
    logline: item.logline || "", canon_text: item.canon || "",
    canon_rules: String(item.canonRules || "").split(/\r?\n/).filter(Boolean),
    seed_data: item.seedData || {},
    status: String(item.status || "Draft").toLowerCase().replaceAll(" ", "_"),
    created_by: userId
  }));
  if (worldRows.some((item) => !item.name)) throw new Error("Every world requires a name before cloud sync.");
  ids.worlds = await upsertRows(supabase, "worlds", projectId, worldRows);
  counts.worlds = worldRows.length;

  const agentRows = rows("agents").map((item) => {
    const validation = validateAgentProfile(item);
    if (!validation.valid) throw new Error("Agent “" + (item.name || item.id) + "” has an invalid governance profile: " + validation.errors.join(", "));
    return {
      project_id: projectId,
      client_key: item.id,
      name: item.name,
      kind: item.kind || "agent",
      primary_role: item.primaryRole,
      primary_domain: item.primaryDomain,
      lifecycle_state: item.lifecycleState,
      autonomy_level: item.autonomyLevel,
      permission_tier: item.permissionTier,
      visibility: item.visibility || "internal",
      public_listing: item.publicListing === true,
      runtime_binding_status: item.runtimeBindingStatus || "not-bound",
      profile: item,
      created_by: userId
    };
  });
  ids.agents = await upsertRows(supabase, "agent_profiles", projectId, agentRows);
  counts.agents = agentRows.length;

  const characterRows = rows("characters").map((item) => ({
    project_id: projectId, client_key: item.id,
    world_id: item.worldId ? ids.worlds.get(item.worldId) || null : null,
    name: item.name, role: item.role || "",
    invariant_identity: item.identity || "",
    canonical_appearance: item.canonicalAppearance || "",
    voice_reference: item.voice || "",
    abilities: item.abilities || "",
    relationships: item.relationships ? [{ notes: item.relationships }] : [],
    baseline_wardrobe: item.baselineWardrobe || "",
    baseline_equipment: item.baselineEquipment || "",
    status: String(item.status || "Draft").toLowerCase(),
    notes: item.notes || "", created_by: userId
  }));
  if (characterRows.some((item) => !item.name)) throw new Error("Every character requires a name before cloud sync.");
  ids.characters = await upsertRows(supabase, "characters", projectId, characterRows);
  counts.characters = characterRows.length;

  const episodeRows = rows("episodes").map((item) => ({
    project_id: projectId, client_key: item.id,
    world_id: ids.worlds.get(item.worldId) || null,
    season_number: Number(item.seasonNumber || 1),
    episode_number: Number(item.number || 1),
    title: item.title, synopsis: item.synopsis || "",
    target_runtime_seconds: runtimeSeconds(item.targetRuntime),
    status: String(item.status || "Seed").toLowerCase().replaceAll(" ", "_"),
    created_by: userId
  }));
  if (episodeRows.some((item) => !item.world_id)) throw new Error("An episode refers to a world that has not been synced. Fix the world link before continuing.");
  if (episodeRows.some((item) => !item.title)) throw new Error("Every episode requires a title before cloud sync.");
  ids.episodes = await upsertRows(supabase, "episodes", projectId, episodeRows);
  counts.episodes = episodeRows.length;

  const panelRows = rows("panels").map((item) => ({
    project_id: projectId, client_key: item.id,
    episode_id: ids.episodes.get(item.episodeId),
    panel_number: Number(item.number || 1),
    title: item.title, story_beat: item.beat || "",
    camera_staging: item.shot || "",
    sound_direction: item.audio || "",
    status: String(item.status || "Planned").toLowerCase().replaceAll(" ", "_"),
    duration_seconds: item.durationSeconds ? Number(item.durationSeconds) : null,
    continuity_notes: item.continuityNotes || "", created_by: userId
  }));
  if (panelRows.some((item) => !item.episode_id)) throw new Error("A panel refers to an episode that has not been synced. Sync the episode registry first.");
  ids.panels = await upsertRows(supabase, "panels", projectId, panelRows);
  counts.panels = panelRows.length;

  const stateRows = rows("characterStates").map((item) => ({
    project_id: projectId, client_key: item.id,
    character_id: ids.characters.get(item.characterId),
    episode_id: ids.episodes.get(item.episodeId),
    panel_id: item.panelId ? ids.panels.get(item.panelId) || null : null,
    wardrobe: item.wardrobe || "",
    body_condition: item.bodyCondition || "",
    equipment: item.equipment || "",
    carried_items: item.carriedItems || "",
    change_notes: item.changeNotes || "", created_by: userId
  }));
  if (stateRows.some((item) => !item.character_id || !item.episode_id)) {
    throw new Error("A character state refers to a missing character or episode.");
  }
  ids.characterStates = await upsertRows(supabase, "character_states", projectId, stateRows);
  counts.characterStates = stateRows.length;

  const assetRows = [];
  const skippedAssets = [];
  const skippedLinks = [];
  const localAssetKeys = rows("assets").map((asset) => asset.id).filter(Boolean);
  if (localAssetKeys.length) {
    const { data: existingAssets, error: existingAssetError } = await supabase
      .from("media_assets")
      .select("id,client_key")
      .eq("project_id", projectId)
      .in("client_key", localAssetKeys);
    if (existingAssetError) throw new Error("Could not resolve existing cloud media references: " + existingAssetError.message);
    for (const item of existingAssets || []) ids.assets.set(item.client_key, item.id);
  }
  for (const asset of rows("assets")) {
    if (!(asset.blob instanceof Blob)) {
      skippedAssets.push({ id: asset.id, name: asset.name, reason: "No local media binary is attached." });
      continue;
    }
    const path = projectId + "/" + fileSlug(asset.id) + "/" + fileSlug(asset.name);
    const { error: uploadError } = await supabase.storage.from(bucket).upload(path, asset.blob, {
      contentType: asset.mime || asset.blob.type || "application/octet-stream",
      upsert: true,
      cacheControl: "3600"
    });
    if (uploadError) throw new Error("Media upload failed for " + asset.name + ": " + uploadError.message);
    const assetType = asset.kind === "Image" ? "image" : asset.kind === "Audio" ? "audio" : asset.kind === "Video" ? "video" : "document";
    assetRows.push({
      project_id: projectId, client_key: asset.id,
      episode_id: asset.episodeId ? ids.episodes.get(asset.episodeId) || null : null,
      panel_id: asset.panelId ? ids.panels.get(asset.panelId) || null : null,
      asset_type: assetType, display_name: asset.name,
      storage_bucket: bucket, storage_path: path,
      mime_type: asset.mime || asset.blob.type || "application/octet-stream",
      byte_size: asset.size || asset.blob.size,
      sha256: await sha256(asset.blob),
      source_kind: asset.source === "Generated" ? "generated" : "import",
      metadata: { localKind: asset.kind, tags: asset.tags || [] },
      created_by: userId
    });
  }
  const uploadedAssetIds = await upsertRows(supabase, "media_assets", projectId, assetRows);
  for (const [key, value] of uploadedAssetIds) ids.assets.set(key, value);
  counts.assets = assetRows.length;
  counts.skippedAssets = skippedAssets;

  async function replaceLinks(table, parentColumn, parentIds, linkRows, label) {
    const uniqueParentIds = [...new Set(parentIds.filter(Boolean))];
    if (uniqueParentIds.length) {
      const { error: deleteError } = await supabase.from(table)
        .delete()
        .eq("project_id", projectId)
        .in(parentColumn, uniqueParentIds);
      if (deleteError) throw new Error(label + " relationship cleanup failed: " + deleteError.message);
    }
    if (linkRows.length) {
      const { error: insertError } = await supabase.from(table).insert(linkRows);
      if (insertError) throw new Error(label + " relationship sync failed: " + insertError.message);
    }
  }

  const localCharacterIds = [];
  const characterReferenceRows = [];
  for (const character of rows("characters")) {
    const characterId = ids.characters.get(character.id);
    if (!characterId) continue;
    localCharacterIds.push(characterId);
    for (const referenceAssetId of character.referenceAssetIds || []) {
      const assetId = ids.assets.get(referenceAssetId);
      if (!assetId) {
        skippedLinks.push({ parent: character.name, assetId: referenceAssetId, reason: "Character reference asset is not registered in the cloud project." });
        continue;
      }
      characterReferenceRows.push({
        project_id: projectId,
        character_id: characterId,
        asset_id: assetId,
        reference_role: "canonical",
        sort_order: characterReferenceRows.length
      });
    }
  }
  await replaceLinks("character_reference_assets", "character_id", localCharacterIds, characterReferenceRows, "Character reference");

  const localStateIds = [];
  const characterStateAssetRows = [];
  for (const state of rows("characterStates")) {
    const stateId = ids.characterStates.get(state.id);
    if (!stateId) continue;
    localStateIds.push(stateId);
    for (const localAssetId of state.assetIds || []) {
      const assetId = ids.assets.get(localAssetId);
      if (!assetId) {
        skippedLinks.push({ parent: state.id, assetId: localAssetId, reason: "Continuity evidence asset is not registered in the cloud project." });
        continue;
      }
      characterStateAssetRows.push({
        project_id: projectId,
        character_state_id: stateId,
        asset_id: assetId,
        purpose: "continuity_evidence"
      });
    }
  }
  await replaceLinks("character_state_assets", "character_state_id", localStateIds, characterStateAssetRows, "Character-state evidence");

  const localAssetIds = [];
  const mediaReferenceRows = [];
  for (const asset of rows("assets")) {
    const assetId = ids.assets.get(asset.id);
    if (!assetId) continue;
    localAssetIds.push(assetId);
    for (const referenceLocalId of asset.referenceAssetIds || []) {
      const referenceAssetId = ids.assets.get(referenceLocalId);
      if (!referenceAssetId) {
        skippedLinks.push({ parent: asset.name, assetId: referenceLocalId, reason: "Source/reference asset is not registered in the cloud project." });
        continue;
      }
      if (referenceAssetId === assetId) continue;
      mediaReferenceRows.push({
        project_id: projectId,
        asset_id: assetId,
        reference_asset_id: referenceAssetId,
        relationship: "derived_from"
      });
    }
  }
  await replaceLinks("media_asset_references", "asset_id", localAssetIds, mediaReferenceRows, "Media provenance");

  const cueRows = rows("cues").map((item) => ({
    project_id: projectId, client_key: item.id,
    episode_id: ids.episodes.get(item.episodeId),
    panel_id: item.panelId ? ids.panels.get(item.panelId) || null : null,
    media_asset_id: item.assetId ? ids.assets.get(item.assetId) || null : null,
    title: item.title,
    category: String(item.category || "Ambience").toLowerCase(),
    start_ms: Math.max(0, Math.round(Number(item.startSeconds || 0) * 1000)),
    duration_ms: Math.max(1, Math.round(Number(item.durationSeconds || 60) * 1000)),
    gain_db: Number(item.gainDb ?? -18),
    fade_in_ms: Math.max(0, Math.round(Number(item.fadeInSeconds || 0) * 1000)),
    fade_out_ms: Math.max(0, Math.round(Number(item.fadeOutSeconds || 0) * 1000)),
    loop_to_duration: Boolean(item.loop),
    duck_under_dialogue: Boolean(item.duckUnderDialogue),
    notes: item.notes || "",
    status: String(item.status || "Briefed").toLowerCase().replaceAll(" ", "_"),
    created_by: userId
  }));
  if (cueRows.some((item) => !item.episode_id)) throw new Error("A sound cue refers to an episode that has not been synced.");
  ids.cues = await upsertRows(supabase, "sound_cues", projectId, cueRows);
  counts.cues = cueRows.length;

  const reviewRows = rows("reviews").map((item) => ({
    project_id: projectId, client_key: item.id,
    panel_id: ids.panels.get(item.panelId),
    discipline: String(item.discipline || "Narrative").toLowerCase().replaceAll(" ", "_"),
    result: statusToReview(item.status),
    reviewer_id: userId,
    notes: item.notes || "",
    evidence: item.notes ? [{ note: item.notes }] : [],
    reviewed_at: item.status && item.status !== "Not reviewed" ? item.updatedAt || new Date().toISOString() : null
  }));
  if (reviewRows.some((item) => !item.panel_id)) throw new Error("A review refers to a panel that has not been synced.");
  ids.reviews = await upsertRows(supabase, "review_decisions", projectId, reviewRows);
  counts.reviews = reviewRows.length;
  counts.characterReferences = characterReferenceRows.length;
  counts.characterStateEvidence = characterStateAssetRows.length;
  counts.mediaProvenance = mediaReferenceRows.length;
  return { counts, skippedAssets, skippedLinks, syncedAt: new Date().toISOString() };
}
