import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { getWorkspacePreference, initializeDatabase, readWorkspace, rebuildWorldContextIndexes, removeRecord, saveRecord, saveWorkspaceBundle, setWorkspacePreference } from "./db.js";
import { createWorkspaceBackup, restoreWorkspaceBackup } from "./backup.js";
import { unpackStudioAssetPack } from "./asset-pack.js";
import { scopeWorkspaceToWorld } from "./world-scope.js";
import { buildNexusSeedImport } from "./nexus-seed-import.js";
import { buildCompleteWorldImport, validateCompleteWorldSeed } from "./world-generation.js";
import { evaluateProductionRun } from "./production-orchestrator.js";
import { MEDIA_TASKS, buildMediaBrief, formatHiggsfieldHandoff } from "./media-engine.js";
import { evaluateProviderRoutes, parseCandidateEvidence, evidenceTemplate } from "./provider-routing.js";
import { NAV, NAV_GROUPS, PAGE_DESCRIPTIONS, PRODUCTION_MAP_DEPENDENCIES, PRODUCTION_MAP_NODES, PRODUCTION_MAP_STAGES, CINEMASWARM_CANONICAL_WORLDS, ROUTES, pageFromPath, pathForPage } from "./navigation.js";
import { AGENT_GOVERNANCE_V1 } from "./seeds/agent-governance-v1.js";
import { canTransitionAgentLifecycle, validateAgentProfile } from "./agent-governance.js";
import { createCloudProject, getCloudConfig, getCloudSession, listCloudProjects, pushWorkspaceSnapshot, sendMagicLink, signOutCloud, subscribeToCloudAuth } from "./cloud.js";
import "./style.css";
import "./skin.css";

const EMPTY = { worlds: [], characters: [], episodes: [], panels: [], characterStates: [], assets: [], cues: [], reviews: [], agents: [], productionRuns: [] };
const STORY_COVER_ART = {
  "world-nexus-genesis": "/artwork/world-nexus-genesis.svg",
  "world-transmigration-phantom-kernel": "/artwork/world-transmigration-phantom-kernel.svg",
  "world-through-the-dust-duat": "/artwork/world-through-the-dust-duat.svg",
  "world-jelani": "/artwork/world-jelani.svg"
};
const uid = (prefix) => prefix + "-" + (crypto.randomUUID ? crypto.randomUUID() : Date.now() + "-" + Math.random().toString(16).slice(2));
const stamp = () => new Date().toISOString();
const prettyDate = (value) => value ? new Date(value).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }) : "—";

function App() {
  const [page, setPage] = useState(() => pageFromPath(window.location.pathname));
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState("");
  const [data, setData] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const [modal, setModal] = useState(null);
  const [activeWorldId, setActiveWorldId] = useState("");
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [assetUrls, setAssetUrls] = useState({});
  const backupInputRef = useRef(null);
  const nexusSeedHandledRef = useRef(false);
  const cloudConfig = getCloudConfig();
  const [cloudSession, setCloudSession] = useState(null);
  const [cloudProjects, setCloudProjects] = useState([]);
  const [activeCloudProjectId, setActiveCloudProjectId] = useState("");
  const [cloudBusy, setCloudBusy] = useState(false);
  const [cloudError, setCloudError] = useState("");
  const [cloudNotice, setCloudNotice] = useState("");
  const [lastCloudSync, setLastCloudSync] = useState(null);

  async function refresh() {
    const next = await readWorkspace();
    setData(next);
  }

  useEffect(() => {
    initializeDatabase().then(async (workspace) => {
      setData(workspace);
      const savedWorldId = await getWorkspacePreference("activeWorldId");
      const routeWorldId = new URLSearchParams(window.location.search).get("world");
      const selectedWorld = workspace.worlds.find((world) => world.id === routeWorldId)
        || workspace.worlds.find((world) => world.id === savedWorldId)
        || workspace.worlds[0] || null;
      setActiveWorldId(selectedWorld?.id || "");
      if (selectedWorld) {
        await setWorkspacePreference("activeWorldId", selectedWorld.id);
        const currentPage = pageFromPath(window.location.pathname);
        const params = new URLSearchParams(window.location.search);
        params.set("world", selectedWorld.id);
        const canonicalUrl = pathForPage(currentPage) + "?" + params.toString();
        if (window.location.pathname + window.location.search !== canonicalUrl) {
          window.history.replaceState({ cinemaSwarmPage: currentPage, worldId: selectedWorld.id }, "", canonicalUrl);
        }
      }
      setReady(true);
    }).catch((err) => {
      setError(err.message || "The local workspace could not be opened.");
      setReady(true);
    });
  }, []);

  useEffect(() => {
    if (!ready || nexusSeedHandledRef.current) return;
    const url = new URL(window.location.href);
    const serialized = url.searchParams.get("nexusSeed");
    if (!serialized) return;
    nexusSeedHandledRef.current = true;
    url.searchParams.delete("nexusSeed");
    window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
    try {
      void handleNexusSeedImport(JSON.parse(serialized));
    } catch (err) {
      setError(err.message || "The Nexus world seed could not be read.");
    }
  }, [ready]);

  useEffect(() => {
    if (!cloudConfig.configured) return;
    let mounted = true;
    getCloudSession().then((session) => {
      if (mounted) setCloudSession(session);
    }).catch((err) => {
      if (mounted) setCloudError(err.message || "Could not read Supabase session.");
    });
    let unsubscribe = () => {};
    try {
      unsubscribe = subscribeToCloudAuth((session) => {
        if (mounted) setCloudSession(session);
      });
    } catch (err) {
      setCloudError(err.message || "Supabase authentication could not initialize.");
    }
    return () => {
      mounted = false;
      unsubscribe();
    };
  }, [cloudConfig.configured]);

  useEffect(() => {
    if (!cloudSession?.user?.id) {
      setCloudProjects([]);
      setActiveCloudProjectId("");
      return;
    }
    let mounted = true;
    setCloudBusy(true);
    listCloudProjects().then(async (projects) => {
      if (!mounted) return;
      setCloudProjects(projects);
      const savedProjectId = await getWorkspacePreference("activeCloudProjectId");
      const preferred = projects.find((project) => project.id === savedProjectId) || projects[0] || null;
      setActiveCloudProjectId(preferred?.id || "");
    }).catch((err) => {
      if (mounted) setCloudError(err.message || "Could not load cloud projects.");
    }).finally(() => {
      if (mounted) setCloudBusy(false);
    });
    return () => { mounted = false; };
  }, [cloudSession?.user?.id]);

  useEffect(() => {
    const urls = {};
    const ownedUrls = [];
    data.assets.forEach((asset) => {
      if (asset.blob && typeof URL.createObjectURL === "function") {
        try {
          const objectUrl = URL.createObjectURL(asset.blob);
          urls[asset.id] = objectUrl;
          ownedUrls.push(objectUrl);
          return;
        } catch {
          // A malformed or unavailable binary should not prevent other artwork from loading.
        }
      }
      const fallbackUrl = asset.previewUrl || asset.imageUrl || asset.dataUrl || asset.url || asset.src;
      if (typeof fallbackUrl === "string" && fallbackUrl.trim()) urls[asset.id] = fallbackUrl;
    });
    setAssetUrls(urls);
    return () => ownedUrls.forEach((url) => URL.revokeObjectURL(url));
  }, [data.assets]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const onPopState = () => {
      const nextPage = pageFromPath(window.location.pathname);
      const nextWorldId = new URLSearchParams(window.location.search).get("world");
      setPage(nextPage);
      if (nextWorldId) {
        setActiveWorldId(nextWorldId);
        setWorkspacePreference("activeWorldId", nextWorldId).catch(() => {});
      }
      setCommandOpen(false);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      const isCommand = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isCommand) {
        event.preventDefault();
        setCommandOpen((open) => !open);
        setCommandQuery("");
      }
      if (event.key === "Escape") setCommandOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function navigate(nextPage, options = {}) {
    if (!ROUTES[nextPage]) return;
    setPage(nextPage);
    setCommandOpen(false);
    setCommandQuery("");
    const nextWorldId = options.worldId || activeWorldId;
    const nextPath = pathForPage(nextPage) + (nextWorldId ? "?world=" + encodeURIComponent(nextWorldId) : "");
    if (window.location.pathname + window.location.search !== nextPath) {
      const method = options.replace ? "replaceState" : "pushState";
      window.history[method]({ cinemaSwarmPage: nextPage, worldId: nextWorldId }, "", nextPath);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }



  async function handleCloudSignIn(email) {
    setCloudError("");
    setCloudNotice("");
    try {
      setCloudBusy(true);
      await sendMagicLink(email);
      setCloudNotice("A sign-in link has been sent to " + email.trim() + ". Open it in this browser to complete sign-in.");
    } catch (err) {
      setCloudError(err.message || "Could not send a sign-in link.");
    } finally {
      setCloudBusy(false);
    }
  }

  async function handleCloudSignOut() {
    try {
      setCloudBusy(true);
      await signOutCloud();
      setCloudSession(null);
      setCloudProjects([]);
      setActiveCloudProjectId("");
      await setWorkspacePreference("activeCloudProjectId", "");
      setCloudNotice("Signed out of the CinemaSwarm cloud workspace.");
    } catch (err) {
      setCloudError(err.message || "Could not sign out.");
    } finally {
      setCloudBusy(false);
    }
  }

  async function handleCreateCloudProject(name) {
    if (!cloudSession?.user) return;
    try {
      setCloudBusy(true);
      setCloudError("");
      const project = await createCloudProject(name, cloudSession.user.id);
      setCloudProjects((current) => [project, ...current]);
      setActiveCloudProjectId(project.id);
      await setWorkspacePreference("activeCloudProjectId", project.id);
      setCloudNotice("Cloud project created. It is separate from your local workspace until you push a snapshot.");
    } catch (err) {
      setCloudError(err.message || "Could not create cloud project.");
    } finally {
      setCloudBusy(false);
    }
  }

  async function handleSelectCloudProject(projectId) {
    setActiveCloudProjectId(projectId);
    try {
      await setWorkspacePreference("activeCloudProjectId", projectId);
      setCloudNotice("");
    } catch (err) {
      setCloudError(err.message || "Could not save the selected cloud project.");
    }
  }

  async function handlePushWorkspace() {
    const project = cloudProjects.find((item) => item.id === activeCloudProjectId);
    if (!project || !cloudSession?.user) {
      setCloudError("Sign in and select a cloud project before pushing the workspace.");
      return;
    }
    const confirmed = window.confirm("Push the current local workspace into “" + project.name + "”? Existing cloud records with matching local IDs will be updated. Cloud-only records will not be deleted. Local data remains unchanged.");
    if (!confirmed) return;
    try {
      setCloudBusy(true);
      setCloudError("");
      setCloudNotice("");
      const result = await pushWorkspaceSnapshot(data, project, cloudSession.user);
      setLastCloudSync(result);
      setCloudNotice("Workspace snapshot pushed successfully at " + new Date(result.syncedAt).toLocaleString() + ".");
    } catch (err) {
      setCloudError(err.message || "Workspace sync failed.");
    } finally {
      setCloudBusy(false);
    }
  }

  async function commit(store, record, message = "Changes saved") {
    try {
      await saveRecord(store, record);
      if (store === "worlds") {
        setActiveWorldId(record.id);
        await setWorkspacePreference("activeWorldId", record.id);
      }
      await rebuildWorldContextIndexes();
      await refresh();
      setToast(message);
      return true;
    } catch (err) {
      setError(err.message || "The change could not be saved.");
      return false;
    }
  }

  async function remove(store, id) {
    if (!window.confirm("Delete this record and its dependent production records? This cannot be undone.")) return;
    try {
      const clearAssetLinks = async (episodeId, panelId) => {
        for (const asset of data.assets) {
          const next = { ...asset };
          let changed = false;
          if (episodeId && next.episodeId === episodeId) { next.episodeId = ""; next.panelId = ""; changed = true; }
          else if (panelId && next.panelId === panelId) { next.panelId = ""; changed = true; }
          if (changed) await saveRecord("assets", next);
        }
      };
      const clearCharacterStates = async (predicate) => {
        for (const state of data.characterStates.filter(predicate)) await removeRecord("characterStates", state.id);
      };
      if (store === "worlds") {
        for (const run of data.productionRuns.filter((item) => item.worldId === id)) await removeRecord("productionRuns", run.id);
        const episodeIds = data.episodes.filter((item) => item.worldId === id).map((item) => item.id);
        for (const episodeId of episodeIds) {
          await clearAssetLinks(episodeId, null);
          const panelIds = data.panels.filter((item) => item.episodeId === episodeId).map((item) => item.id);
          await clearCharacterStates((state) => state.episodeId === episodeId || panelIds.includes(state.panelId));
          for (const panelId of panelIds) {
            for (const review of data.reviews.filter((item) => item.panelId === panelId)) await removeRecord("reviews", review.id);
            for (const cue of data.cues.filter((item) => item.panelId === panelId)) await removeRecord("cues", cue.id);
            await removeRecord("panels", panelId);
          }
          for (const cue of data.cues.filter((item) => item.episodeId === episodeId)) await removeRecord("cues", cue.id);
          await removeRecord("episodes", episodeId);
        }
        for (const character of data.characters.filter((item) => item.worldId === id)) {
          await saveRecord("characters", { ...character, worldId: "" });
        }
      } else if (store === "episodes") {
        await clearAssetLinks(id, null);
        const panelIds = data.panels.filter((item) => item.episodeId === id).map((item) => item.id);
        await clearCharacterStates((state) => state.episodeId === id || panelIds.includes(state.panelId));
        for (const panelId of panelIds) {
          for (const review of data.reviews.filter((item) => item.panelId === panelId)) await removeRecord("reviews", review.id);
          for (const cue of data.cues.filter((item) => item.panelId === panelId)) await removeRecord("cues", cue.id);
          await removeRecord("panels", panelId);
        }
        for (const cue of data.cues.filter((item) => item.episodeId === id)) await removeRecord("cues", cue.id);
      } else if (store === "panels") {
        await clearAssetLinks(null, id);
        await clearCharacterStates((state) => state.panelId === id);
        for (const review of data.reviews.filter((item) => item.panelId === id)) await removeRecord("reviews", review.id);
        for (const cue of data.cues.filter((item) => item.panelId === id)) await removeRecord("cues", cue.id);
      } else if (store === "characters") {
        await clearCharacterStates((state) => state.characterId === id);
      } else if (store === "assets") {
        for (const character of data.characters.filter((item) => (item.referenceAssetIds || []).includes(id))) {
          await saveRecord("characters", {
            ...character,
            referenceAssetIds: character.referenceAssetIds.filter((assetId) => assetId !== id)
          });
        }
        for (const state of data.characterStates.filter((item) => (item.assetIds || []).includes(id))) {
          await saveRecord("characterStates", {
            ...state,
            assetIds: state.assetIds.filter((assetId) => assetId !== id)
          });
        }
        for (const cue of data.cues.filter((item) => item.assetId === id)) {
          await saveRecord("cues", { ...cue, assetId: null });
        }
        for (const asset of data.assets.filter((item) => (item.referenceAssetIds || []).includes(id))) {
          await saveRecord("assets", {
            ...asset,
            referenceAssetIds: asset.referenceAssetIds.filter((assetId) => assetId !== id)
          });
        }
      }
      await removeRecord(store, id);
      await rebuildWorldContextIndexes();
      await refresh();
      setToast("Record and dependent items deleted");
    } catch (err) {
      setError(err.message || "The record could not be deleted.");
    }
  }

  async function handleRegenerateAvatar(character) {
    if (!character?.id) throw new Error("Save the character profile before generating its avatar.");
    const prompt = [
      character.avatarPrompt || "",
      "Character: " + character.name + ".",
      "Identity: " + (character.identity || ""),
      "Appearance: " + (character.canonicalAppearance || ""),
      "Wardrobe: " + (character.baselineWardrobe || ""),
      "Equipment: " + (character.baselineEquipment || ""),
      "Preserve the character's defining facial features, proportions, silhouette and recognizable identity. No text, logos or collage."
    ].filter(Boolean).join("\n").slice(0, 5800);
    const response = await fetch("/api/worlds/avatar", { method: "POST", headers: { "Content-Type": "application/json", ...(cloudSession?.access_token ? { Authorization: "Bearer " + cloudSession.access_token } : {}) }, body: JSON.stringify({ prompt }) });
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.dataUrl) throw new Error(result.error || "Avatar regeneration failed.");
    const binary = atob(result.dataUrl.split(",")[1]);
    const blob = new Blob([Uint8Array.from(binary, (char) => char.charCodeAt(0))], { type: result.mime || "image/png" });
    const assetId = uid("avatar");
    const asset = {
      id: assetId, name: character.name + " · avatar revision", kind: "Image", mime: result.mime || "image/png",
      size: blob.size, blob, worldId: character.worldId || "", episodeId: "", panelId: "", tags: ["character-avatar", "regenerated"],
      assetRole: "Character avatar", characterId: character.id, imageApprovalStatus: "Pending review",
      imageApprovalNotes: "Regenerated from the character editor; creator review required.", imageApprovalHistory: [],
      source: "CinemaSwarm avatar regeneration", sourcePrompt: prompt, status: "Generated · pending creator review", createdAt: stamp()
    };
    const updated = { ...character, avatarPrompt: prompt, avatarAssetId: assetId, avatarStatus: "Generated · pending creator review", referenceAssetIds: [...new Set([...(character.referenceAssetIds || []), assetId])], updatedAt: stamp() };
    await saveWorkspaceBundle({ assets: [asset], characters: [updated] });
    await refresh();
    setToast("New avatar generated for " + character.name + " · previous image preserved");
    return updated;
  }

  async function handleGenerateWorldFromPrompt(prompt, episodeCount, onProgress) {
    const workspace = await readWorkspace();
    onProgress("Building the world bible, cast, factions, locations and episode architecture…");
    const response = await fetch("/api/worlds/generate", {
      method: "POST", headers: { "Content-Type": "application/json", ...(cloudSession?.access_token ? { Authorization: "Bearer " + cloudSession.access_token } : {}) },
      body: JSON.stringify({ prompt, episodeCount })
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result.error || "World generation could not start.");
    const seed = result.seed;
    const audit = validateCompleteWorldSeed(seed, { expectedEpisodes: episodeCount });
    if (workspace.worlds.some((world) => world.worldId === seed.worldId)) throw new Error("This generated world ID already exists. Generate a fresh world revision.");
    const avatarAssets = [];
    for (let index = 0; index < seed.characters.length; index++) {
      const character = seed.characters[index];
      onProgress("Generating avatar " + (index + 1) + " of " + seed.characters.length + " · " + character.name + "…");
      const avatarResponse = await fetch("/api/worlds/avatar", {
        method: "POST", headers: { "Content-Type": "application/json", ...(cloudSession?.access_token ? { Authorization: "Bearer " + cloudSession.access_token } : {}) },
        body: JSON.stringify({ prompt: character.avatarPrompt })
      });
      const avatarResult = await avatarResponse.json().catch(() => ({}));
      if (!avatarResponse.ok || !avatarResult.dataUrl) throw new Error("Avatar generation failed for " + character.name + ". Nothing was imported. " + (avatarResult.error || ""));
      const binary = atob(avatarResult.dataUrl.split(",")[1]);
      const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
      avatarAssets.push({ characterId: character.id, mime: avatarResult.mime || "image/png", blob: new Blob([bytes], { type: avatarResult.mime || "image/png" }) });
    }
    onProgress("Auditing completeness and saving the complete world package…");
    const plan = buildCompleteWorldImport(seed, avatarAssets, stamp());
    plan.records.productionRuns = [{ id: "production-run-" + plan.records.worlds[0].id, worldId: plan.records.worlds[0].id, status: "Active", createdAt: stamp(), updatedAt: stamp(), stageStates: {} }];
    await saveWorkspaceBundle(plan.records);
    await rebuildWorldContextIndexes();
    await refresh();
    await openEstate(plan.records.worlds[0].id);
    const totals = Object.values(plan.records).reduce((sum, records) => sum + records.length, 0);
    setToast("World generated · " + audit.characterCount + " characters with avatars · " + audit.episodeCount + " episodes · " + audit.sceneCount + " fully directed scenes · " + totals + " records saved");
  }

  async function handleNexusSeedImport(seed) {
    try {
      const workspace = await readWorkspace();
      const plan = buildNexusSeedImport(seed, workspace.worlds, stamp());
      if (plan.alreadyImported) {
        navigate("Worlds");
        setToast("This Nexus world already exists. Existing Studio work was preserved.");
        return;
      }
      await saveWorkspaceBundle(plan.records);
      await rebuildWorldContextIndexes();
      await refresh();
      await openEstate(plan.records.worlds[0].id);
      const totals = Object.values(plan.records).reduce((sum, records) => sum + records.length, 0);
      setToast("Nexus world imported · " + totals + " records added · existing worlds preserved");
    } catch (err) {
      setError(err.message || "The Nexus world seed could not be imported.");
    }
  }

  async function handleNexusSeedFile(file) {
    if (!file) return;
    try {
      await handleNexusSeedImport(JSON.parse(await file.text()));
    } catch (err) {
      setError(err.message || "The selected Nexus seed file is not valid JSON.");
    }
  }

  async function importFiles(fileList) {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const zipFile = files.find((file) => /\\.zip$/i.test(file.name) || file.type === "application/zip");
    if (zipFile) {
      try {
        const pack = await unpackStudioAssetPack(zipFile);
        let count = 0;
        for (const entry of pack.assets) {
          const file = entry.file;
          const metadata = entry.metadata || {};
          const kind = file.type.startsWith("image/") ? "Image" : "File";
          const approved = kind === "Image" && metadata.imageApprovalStatus === "Approved";
          const now = stamp();
          const approvalNote = typeof metadata.approvalNote === "string" ? metadata.approvalNote : "Approval metadata recovered from the source asset pack.";
          const history = approved ? [{
            id: uid("image-approval"),
            from: "Recovered",
            to: "Approved",
            at: now,
            reviewer: "Creator approval · recovered asset pack",
            notes: approvalNote
          }] : [];
          await saveRecord("assets", {
            id: uid("asset"),
            name: file.name,
            kind,
            mime: file.type || metadata.mime || "application/octet-stream",
            size: file.size,
            blob: file,
            worldId: activeWorldId || "",
            episodeId: "",
            panelId: "",
            tags: Array.isArray(metadata.tags) ? metadata.tags.filter((tag) => typeof tag === "string").slice(0, 30) : [],
            ...(kind === "Image" ? {
              assetRole: typeof metadata.assetRole === "string" ? metadata.assetRole : "Storyboard frame",
              characterId: typeof metadata.characterId === "string" ? metadata.characterId : "",
              imageApprovalStatus: approved ? "Approved" : "Pending review",
              imageApprovalNotes: approvalNote,
              imageApprovalHistory: history,
              approvedAt: approved ? now : null,
              imageApprovalUpdatedAt: approved ? now : ""
            } : {}),
            source: typeof metadata.source === "string" ? metadata.source : pack.source,
            sourceSha256: typeof metadata.sha256 === "string" ? metadata.sha256 : "",
            status: "Registered",
            createdAt: now
          });
          count += 1;
        }
        await rebuildWorldContextIndexes();
        await refresh();
        setToast(count + " recovered image" + (count === 1 ? "" : "s") + " imported · existing workspace preserved");
      } catch (err) {
        setError(err.message || "The asset pack could not be imported.");
      }
      return;
    }

    let count = 0;
    for (const file of files) {
      const kind = file.type.startsWith("image/") ? "Image" : file.type.startsWith("audio/") ? "Audio" : file.type.startsWith("video/") ? "Video" : "File";
      try {
        await saveRecord("assets", {
          id: uid("asset"), name: file.name, kind, mime: file.type || "application/octet-stream",
          size: file.size, blob: file, worldId: activeWorldId || "", episodeId: "", panelId: "", tags: [],
          ...(kind === "Image" ? { assetRole: "Storyboard frame", imageApprovalStatus: "Pending review", imageApprovalHistory: [] } : {}),
          source: "Local import", status: "Registered", createdAt: stamp()
        });
        count += 1;
      } catch (err) {
        setError("Could not store " + file.name + ": " + (err.message || "storage error"));
      }
    }
    await rebuildWorldContextIndexes();
    await refresh();
    setToast(count + " asset" + (count === 1 ? "" : "s") + " registered in this browser and indexed to its story estate");
  }

  function exportWorkspace() {
    const clean = {};
    for (const [key, records] of Object.entries(data)) {
      clean[key] = records.map((record) => {
        const copy = { ...record };
        if (copy.blob) {
          delete copy.blob;
          copy.binaryIncluded = false;
        }
        return copy;
      });
    }
    const payload = {
      format: "cinemaswarm-studio-workspace",
      version: 1,
      exportedAt: stamp(),
      note: "Media binaries are stored in this browser and are not embedded in this JSON snapshot.",
      workspace: clean
    };
    downloadText(JSON.stringify(payload, null, 2), "cinemaswarm-workspace-" + new Date().toISOString().slice(0, 10) + ".json", "application/json");
    setToast("Workspace manifest exported");
  }

  async function exportFullBackup() {
    try {
      const archiveBytes = await createWorkspaceBackup(data);
      downloadBlob(new Blob([archiveBytes], { type: "application/zip" }), "cinemaswarm-studio-backup-" + new Date().toISOString().slice(0, 10) + ".zip");
      setToast("Complete workspace backup exported");
    } catch (err) {
      setError(err.message || "Could not create workspace backup.");
    }
  }

  async function restoreFullBackup(file) {
    if (!file) return;
    if (!window.confirm("Restore this backup and replace the current local workspace, including its media? Export a backup of the current workspace first if you need to keep it.")) {
      if (backupInputRef.current) backupInputRef.current.value = "";
      return;
    }
    try {
      const result = await restoreWorkspaceBackup(file);
      await refresh();
      setToast("Workspace restored · " + result.assets + " media assets");
    } catch (err) {
      setError(err.message || "Could not restore workspace backup.");
    } finally {
      if (backupInputRef.current) backupInputRef.current.value = "";
    }
  }

  function exportShotList() {
    const rows = [["Episode", "Panel", "Title", "Beat", "Shot", "Audio", "Status"]];
    [...data.panels].sort((a, b) => a.number - b.number).forEach((panel) => {
      const episode = data.episodes.find((item) => item.id === panel.episodeId);
      rows.push([
        episode?.title || "Unassigned", String(panel.number).padStart(3, "0"), panel.title,
        panel.beat, panel.shot, panel.audio, panel.status
      ]);
    });
    const tsv = rows.map((row) => row.map((cell) => String(cell || "").replaceAll("\t", " ").replaceAll("\n", " ")).join("\t")).join("\n");
    downloadText(tsv, "cinemaswarm-shot-list.tsv", "text/tab-separated-values");
    setToast("Shot list exported");
  }

  const currentWorld = data.worlds[0];
  const activeEpisodes = data.episodes.filter((episode) => !currentWorld || episode.worldId === currentWorld.id);
  const counts = {
    worlds: data.worlds.length, characters: data.characters.length, episodes: data.episodes.length, panels: data.panels.length,
    assets: data.assets.length, cues: data.cues.length,
    reviewQueue: data.reviews.filter((review) => review.status === "Not reviewed" || review.status === "Needs changes").length,
    agents: (data.agents || []).length
  };
  const activeWorld = data.worlds.find((world) => world.id === activeWorldId) || data.worlds[0] || null;
  const estateData = scopeWorkspaceToWorld(data, activeWorld?.id || "");
  const estateCounts = {
    ...counts,
    characters: estateData.characters.length,
    episodes: estateData.episodes.length,
    panels: estateData.panels.length,
    assets: estateData.assets.length,
    cues: estateData.cues.length,
    agents: estateData.agents.length
  };

  function openCreate(kind, record = null) { setModal({ kind, record }); }

  async function openEstate(worldId) {
    setActiveWorldId(worldId);
    await setWorkspacePreference("activeWorldId", worldId);
    navigate("Overview", { worldId });
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-lockup">
          <div className="brand-mark">CS</div>
          <div><strong>CINEMASWARM</strong><small>PRODUCTION STUDIO</small></div>
        </div>
        <button type="button" className="workspace-switch" onClick={() => navigate("Worlds")} aria-label="Choose a story estate">
          <span className="live-dot" />
          <span className="workspace-switch-copy"><b>{activeWorld?.displayTitle || activeWorld?.name || "Choose a story estate"}</b><small>{activeWorld ? "ACTIVE STORY ESTATE" : "NO ESTATE SELECTED"}</small></span>
          <span className="chevron">⌄</span>
        </button>
        <div className="nav-caption">PRODUCTION WORKSPACE</div>
        <nav className="studio-navigation" aria-label="Studio navigation">
          {NAV_GROUPS.map((group) => (
            <section className="nav-group" key={group.label}>
              <div className="nav-group-label">{group.label}</div>
              <div className="primary-nav">
                {group.items.map(([label, glyph]) => (
                  <button key={label} type="button" aria-current={page === label ? "page" : undefined} className={"nav-item " + (page === label ? "selected" : "")} onClick={() => navigate(label)}>
                    <span className="nav-glyph" aria-hidden="true">{glyph}</span><span>{label}</span>
                    {label === "Characters" && estateCounts.characters > 0 && <span className="nav-count">{estateCounts.characters}</span>}
                    {label === "Review & Governance" && counts.reviewQueue > 0 && <span className="nav-count">{counts.reviewQueue}</span>}
                  </button>
                ))}
              </div>
            </section>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="storage-indicator"><span className="green-dot" /> LOCAL WORKSPACE READY</div>
          <p>Indexed media · continuity records · production reviews</p>
          <button className="sidebar-export" onClick={exportWorkspace}>⇩ Export workspace manifest</button>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumbs"><button type="button" onClick={() => navigate("Overview")}>CinemaSwarm</button>{activeWorld && <><span>/</span><button type="button" onClick={() => navigate("Worlds")}>{activeWorld.displayTitle || activeWorld.name}</button></>}<span>/</span><strong>{page}</strong></div>
          <div className="topbar-actions">
            <button type="button" className="command-trigger" onClick={() => { setCommandOpen(true); setCommandQuery(""); }} aria-label="Open quick navigation"><span>⌕</span><span>Jump to…</span><kbd>⌘ K</kbd></button>
            <span className="local-pill"><i /> Local workspace</span>
            <button className="topbar-text-action" onClick={exportFullBackup}>Backup</button>
            <button className="topbar-text-action" onClick={() => backupInputRef.current?.click()}>Restore</button>
            <button className="icon-button" title="Export shot list" onClick={exportShotList}>⇩</button>
            <input ref={backupInputRef} type="file" accept=".zip,application/zip" hidden onChange={(e) => restoreFullBackup(e.target.files?.[0])} />
            <div className="user-chip">AP</div>
          </div>
        </header>

        <div className="page-wrap">
          {!ready ? <div className="loading-state"><div className="loader" /><span>Opening production workspace…</span></div> : (
            <>
              {error && <div className="error-banner"><span>{error}</span><button onClick={() => setError("")}>Dismiss</button></div>}
              {page === "Overview" && <Overview data={estateData} urls={assetUrls} counts={estateCounts} activeWorldId={activeWorldId} onNavigate={navigate} onCreate={openCreate} />}
              {page === "Worlds" && <Worlds data={data} urls={assetUrls} activeWorldId={activeWorldId} onCreate={openCreate} onOpenEstate={openEstate} onSave={commit} onDelete={remove} onImport={handleNexusSeedFile} onGenerate={handleGenerateWorldFromPrompt} />}
              {page === "Characters" && <Characters data={estateData} urls={assetUrls} onCreate={openCreate} onDelete={remove} activeWorld={activeWorld} />}
              {page === "Production Run" && <ProductionRun data={{...estateData, worlds: activeWorld ? [activeWorld] : []}} key={activeWorld?.id || "no-estate"} onSave={commit} onNavigate={navigate} />}
              {page === "Episodes" && <Episodes data={estateData} activeWorld={activeWorld} onCreate={openCreate} onSave={commit} onDelete={remove} />}
              {page === "Script" && <Screenplay data={estateData} onSave={commit} activeWorld={activeWorld} />}
              {page === "Panel Board" && <PanelBoard data={estateData} urls={assetUrls} onCreate={openCreate} onSave={commit} onDelete={remove} onExport={exportShotList} activeWorld={activeWorld} />}
              {page === "Generation Desk" && <GenerationDesk data={estateData} onSave={commit} activeWorld={activeWorld} />}
              {page === "Asset Library" && <AssetLibrary data={estateData} urls={assetUrls} characters={estateData.characters} search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} onImport={importFiles} onDelete={remove} onSave={commit} activeWorld={activeWorld} />}
              {page === "Sound Studio" && <SoundStudio data={estateData} urls={assetUrls} onCreate={openCreate} onSave={commit} onDelete={remove} onImport={importFiles} activeWorld={activeWorld} />}
              {page === "Agent Registry" && <AgentRegistry data={data} onSave={commit} />}
              {page === "Review & Governance" && <ReviewGovernance data={estateData} onSave={commit} activeWorld={activeWorld} />}
              {page === "Sitemap" && <SiteMap data={data} onCreate={openCreate} onOpenEstate={openEstate} onNavigate={navigate} counts={counts} page={page} />}
              {page === "Cloud & Sync" && <CloudWorkspace
                config={cloudConfig}
                session={cloudSession}
                projects={cloudProjects}
                activeProjectId={activeCloudProjectId}
                busy={cloudBusy}
                error={cloudError}
                notice={cloudNotice}
                lastSync={lastCloudSync}
                localCounts={counts}
                onSignIn={handleCloudSignIn}
                onSignOut={handleCloudSignOut}
                onCreateProject={handleCreateCloudProject}
                onSelectProject={handleSelectCloudProject}
                onPush={handlePushWorkspace}
                onDismissError={() => setCloudError("")}
                onDismissNotice={() => setCloudNotice("")}
              />}
              <footer className="app-footer"><span>CINEMASWARM STUDIO 2.0</span><span>LOCAL-FIRST PROTOTYPE</span><span>PROJECT DATA STAYS IN THIS BROWSER</span></footer>
            </>
          )}
        </div>
      </main>

      {modal && <EditorModal modal={modal} data={data} urls={assetUrls} activeWorldId={activeWorldId} onClose={() => setModal(null)} onCommit={commit} onRegenerateAvatar={handleRegenerateAvatar} />}
      {commandOpen && <CommandPalette page={page} query={commandQuery} setQuery={setCommandQuery} onNavigate={navigate} onClose={() => setCommandOpen(false)} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}


function SiteMap({ data, onCreate, onOpenEstate, onNavigate, counts, page }) {
  const [activePhase, setActivePhase] = useState("ALL");
  const metrics = {
    Worlds: { value: counts.worlds, unit: "worlds" },
    Characters: { value: counts.characters, unit: "profiles" },
    Episodes: { value: counts.episodes, unit: "episodes" },
    "Panel Board": { value: counts.panels, unit: "panels" },
    "Asset Library": { value: counts.assets, unit: "assets" },
    "Sound Studio": { value: counts.cues, unit: "cues" },
    "Review & Governance": { value: counts.reviewQueue, unit: "open reviews" }
  };
  const phases = [
    { key: "ALL", label: "Full system" },
    { key: "PLAN", label: "Plan" },
    { key: "CREATE", label: "Create" },
    { key: "MANAGE", label: "Manage" }
  ];
  const totalDestinations = PRODUCTION_MAP_STAGES.reduce((total, stage) => total + stage.pages.length, 0);
  const totalDependencies = PRODUCTION_MAP_DEPENDENCIES.length;
  let nodeOrder = 0;

  function nodeTelemetry(label) {
    if (metrics[label]) return String(metrics[label].value).padStart(2, "0") + " " + metrics[label].unit;
    if (label === "Overview") return counts.episodes + " active episode records";
    if (label === "Script") return counts.episodes + " episode source records";
    if (label === "Generation Desk") return "IMAGE · VIDEO · AUDIO · 3D";
    if (label === "Cloud & Sync") return "LOCAL-FIRST · EXPLICIT PUSH";
    return "WORKSPACE DIRECTORY";
  }

  return <>
    <PageHeader
      eyebrow="PRODUCTION SYSTEM / LIVE INFORMATION ARCHITECTURE"
      title="The production map"
      description="Follow the creative chain from a world seed to a finished, governed episode. Every node opens its real Studio module; the handoff labels show how the work connects."
      actions={<button className="button-secondary" onClick={() => onNavigate("Overview")}>← Studio overview</button>}
    />
    <div className="production-map-summary">
      <div><b>{totalDestinations}</b><span>connected destinations</span></div>
      <i />
      <div><b>{PRODUCTION_MAP_STAGES.length}</b><span>production stages</span></div>
      <i />
      <div><b>{totalDependencies}</b><span>cross-module handoffs</span></div>
      <i />
      <div><b>{counts.reviewQueue}</b><span>reviews awaiting decision</span></div>
    </div>

    <section className="production-map-shell" aria-label="Interactive CinemaSwarm production map">
      <div className="production-map-toolbar">
        <div className="production-map-title">
          <span className="eyebrow">ROUTE EXPLORER / 01—04</span>
          <h2>One connected production system</h2>
          <p>Choose a phase to emphasize it, or open any destination directly.</p>
        </div>
        <div className="production-map-filters" role="group" aria-label="Emphasize a production phase">
          {phases.map((phase) => <button
            type="button"
            key={phase.key}
            className={activePhase === phase.key ? "active" : ""}
            aria-pressed={activePhase === phase.key}
            onClick={() => setActivePhase(phase.key)}
          >{phase.label}</button>)}
        </div>
      </div>

      <div className="production-map-legend">
        <span><i className="legend-flow" /> Primary production flow</span>
        <span><i className="legend-branch" /> Cross-feed / shared dependency</span>
        <span><i className="legend-current" /> Current destination</span>
        <span className="map-legend-hint">Select a node to open its workspace ↗</span>
      </div>

      <section className="canonical-world-map" aria-labelledby="canonical-world-map-title">
        <div className="canonical-world-map-heading">
          <div>
            <span className="production-map-stage-kicker">ONE PROJECT / UNLIMITED STORY ESTATES</span>
            <h2 id="canonical-world-map-title">CinemaSwarm story estates</h2>
            <p>Every microdrama is an independent digital estate inside one Studio. Its canon, cast, timelines, episodes, scripts, boards, media, sound, decisions and continuity stay scoped to that story while shared tools serve every estate.</p>
          </div>
          <button type="button" className="button-primary" onClick={() => onCreate("world")}>＋ Create story from scratch</button>
        </div>
        <div className="canonical-world-map-grid">
          {orderedWorlds.map((world, index) => {
            const episodes = data.episodes.filter((item) => item.worldId === world.id);
            const episodeIds = new Set(episodes.map((item) => item.id));
            const panels = data.panels.filter((item) => episodeIds.has(item.episodeId));
            const panelIds = new Set(panels.map((item) => item.id));
            const characters = data.characters.filter((item) => item.worldId === world.id);
            const assets = data.assets.filter((item) => item.worldId === world.id || episodeIds.has(item.episodeId) || panelIds.has(item.panelId));
            const cues = data.cues.filter((item) => item.worldId === world.id || episodeIds.has(item.episodeId) || panelIds.has(item.panelId));
            const title = world.displayTitle || world.name || "Untitled story";
            return (
              <button type="button" className="canonical-world-map-card" key={world.id} onClick={() => onOpenEstate(world.id)}>
                <span className="canonical-world-map-card-index">ESTATE {String(index + 1).padStart(2, "0")} · {world.status || "DRAFT"}</span>
                <strong>{title}</strong>
                <span>{world.logline || world.genre || "Story premise not yet established."}</span>
                <small>{characters.length} cast · {episodes.length}{world.episodeTarget ? " / " + world.episodeTarget : ""} episodes · {panels.length} panels · {assets.length} assets · {cues.length} sound cues · {world.contextIndex?.entryCount || 0} indexed context records</small>
                <span className="canonical-world-map-card-link">OPEN STORY ESTATE ↗</span>
              </button>
            );
          })}
          <button type="button" className="canonical-world-map-card canonical-world-map-create" onClick={() => onCreate("world")}>
            <span className="canonical-world-map-card-index">NEW ESTATE</span>
            <strong>Start a new microdrama</strong>
            <span>Begin with a premise, or bring an existing story package. CinemaSwarm creates a separate story estate for its canon and production records.</span>
            <span className="canonical-world-map-card-link">＋ CREATE STORY ↗</span>
          </button>
        </div>
        <div className="story-estate-contract">
          <b>Every estate owns its context</b>
          <span>World bible + canon · character identities + relationships · season and episode graph · scripts + storyboards · visual and audio assets · production decisions · continuity history · source provenance.</span>
        </div>
      </section>

      <div className="production-map-stages">
        {PRODUCTION_MAP_STAGES.map((stage) => {
          const stageIsActive = activePhase === "ALL" || activePhase === stage.phase;
          return <section
            className={"production-map-stage " + (stageIsActive ? "stage-emphasized" : "stage-muted")}
            key={stage.id}
            aria-labelledby={"map-stage-" + stage.id}
          >
            <div className="production-map-stage-heading">
              <span className="production-map-stage-index">{stage.id}</span>
              <div className="production-map-stage-copy">
                <div className="production-map-stage-kicker">{stage.phase} / {stage.key}</div>
                <h2 id={"map-stage-" + stage.id}>{stage.title}</h2>
                <p>{stage.description}</p>
              </div>
              <span className="production-map-stage-count">{stage.pages.length} DESTINATIONS</span>
            </div>
            <div className={"production-map-node-row " + (stage.direction === "reverse" ? "is-reverse" : "is-forward")}>
              {stage.pages.map((label, index) => {
                nodeOrder += 1;
                const details = PRODUCTION_MAP_NODES[label];
                const isCurrent = page === label;
                const flow = index === stage.pages.length - 1 ? (stage.id === "04" ? "none" : "down") : stage.direction === "forward" ? "right" : "left";
                const column = stage.direction === "forward" ? index + 1 : stage.pages.length - index;
                return <button
                  type="button"
                  key={label}
                  className={"production-map-node phase-" + stage.phase.toLowerCase() + (isCurrent ? " is-current" : "")}
                  style={{ gridColumn: column }}
                  data-flow={flow}
                  aria-current={isCurrent ? "page" : undefined}
                  aria-label={label + ". " + details.detail + " Open module."}
                  onClick={() => onNavigate(label)}
                >
                  <span className="production-map-node-head">
                    <span className="production-map-node-number">{String(nodeOrder).padStart(2, "0")}</span>
                    <span className="production-map-node-phase">{stage.phase}</span>
                    <span className="production-map-node-count">{nodeTelemetry(label)}</span>
                  </span>
                  <span className="production-map-node-main">
                    <span className="production-map-node-icon" aria-hidden="true">{details.icon}</span>
                    <span className="production-map-node-copy">
                      <strong>{label}</strong>
                      <small>{details.detail}</small>
                    </span>
                    <span className="production-map-node-arrow" aria-hidden="true">↗</span>
                  </span>
                  <span className="production-map-node-io">
                    <span><small>INPUT</small><b>{details.input}</b></span>
                    <i aria-hidden="true">→</i>
                    <span><small>OUTPUT</small><b>{details.output}</b></span>
                  </span>
                  <span className={"production-map-node-current " + (isCurrent ? "visible" : "")}>{isCurrent ? "YOU ARE HERE" : "OPEN DESTINATION"}</span>
                </button>;
              })}
            </div>
            <div className="production-map-handoff">
              <span className="production-map-handoff-label">HANDOFF / {stage.id}</span>
              <p>{stage.handoff}</p>
              <div className="production-map-crossfeed"><span>{stage.crossfeed}</span></div>
            </div>
          </section>;
        })}
      </div>

      <div className="production-map-footer">
        <div><span className="eyebrow">SYSTEM CONTRACT</span><strong>Plan → Create → Manage</strong><p>Canon remains upstream. Generated media remains linked to its episode and panel. Reviews stay explicit. Cloud sync remains user-initiated.</p></div>
        <button type="button" className="button-primary" onClick={() => onNavigate("Overview")}>Return to production desk ↗</button>
      </div>
    </section>
  </>;
}

function CommandPalette({ page, query, setQuery, onNavigate, onClose }) {
  const inputRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const results = NAV.filter(([label]) => {
    const haystack = (label + " " + PAGE_DESCRIPTIONS[label]).toLowerCase();
    return haystack.includes(query.trim().toLowerCase());
  });
  useEffect(() => {
    inputRef.current?.focus();
    setActiveIndex(0);
  }, []);
  useEffect(() => { setActiveIndex(0); }, [query]);
  function choose(label) {
    onNavigate(label);
    onClose();
    setQuery("");
  }
  function handleKeyDown(event) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => results.length ? (index + 1) % results.length : 0);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => results.length ? (index - 1 + results.length) % results.length : 0);
    } else if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      choose(results[activeIndex][0]);
    }
  }
  return <div className="command-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="command-palette" role="dialog" aria-modal="true" aria-label="Jump to a workspace destination">
      <div className="command-search-row"><span aria-hidden="true">⌕</span><input ref={inputRef} type="search" value={query} onChange={(event) => setQuery(event.target.value)} onKeyDown={handleKeyDown} placeholder="Search pages, tools and workflows…" aria-label="Search workspace destinations" aria-controls="command-results" /><kbd>ESC</kbd></div>
      <div className="command-results" id="command-results" role="listbox" aria-label="Workspace destinations">
        {results.length ? results.map(([label, glyph], index) => <button type="button" role="option" aria-selected={activeIndex === index} className={"command-result " + (activeIndex === index ? "active" : "")} key={label} onMouseEnter={() => setActiveIndex(index)} onClick={() => choose(label)}>
          <span className="command-result-glyph" aria-hidden="true">{glyph}</span><span><b>{label}</b><small>{PAGE_DESCRIPTIONS[label]}</small></span><kbd>{page === label ? "CURRENT" : "↵"}</kbd>
        </button>) : <div className="command-empty">No destinations match “{query}”. Try a different search.</div>}
      </div>
      <div className="command-footer"><span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span><span><kbd>↵</kbd> to open</span><span><kbd>ESC</kbd> to close</span></div>
    </section>
  </div>;
}

function PageHeader({ eyebrow, title, description, actions }) {
  return <div className="page-heading">
    <div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>
    {actions && <div className="heading-actions">{actions}</div>}
  </div>;
}

function Overview({ data, urls, counts, activeWorldId, onNavigate, onCreate }) {
  const world = data.worlds.find((item) => item.id === activeWorldId) || data.worlds[0] || null;
  const worldEpisodes = data.episodes.filter((item) => !world || item.worldId === world.id);
  const episode = [...worldEpisodes].sort((a, b) => b.number - a.number)[0];
  const latestPanels = [...data.panels].filter((panel) => !episode || panel.episodeId === episode.id).sort((a, b) => a.number - b.number).slice(0, 3);
  const reviewed = data.reviews.filter((item) => item.status === "Pass").length;
  const reviewTotal = data.reviews.length;
  const heroAsset = data.assets.find((asset) => asset.kind === "Image" && asset.imageApprovalStatus === "Approved" && urls[asset.id] && (!world || asset.worldId === world.id || worldEpisodes.some((episodeItem) => episodeItem.id === asset.episodeId)));
  const heroImage = heroAsset ? urls[heroAsset.id] : (world?.coverImage || STORY_COVER_ART[world?.id] || "");
  return <>
    <PageHeader eyebrow="CREATIVE PRODUCTION / WORKSPACE" title="Studio overview" description="The production desk for worlds, episodes, images, sound, and continuity." actions={<><button className="button-secondary" onClick={() => onNavigate("Panel Board")}>Open panel board ↗</button><button className="button-primary" onClick={() => onCreate("episode")}>＋ New episode</button></>} />
    <section className="overview-hero">
      <div className="hero-copy">
        <div className="status-kicker"><span className="live-dot" /> ACTIVE WORLD</div>
        <div className="hero-overline">WORLD / SEASON 01</div>
        <h2>{world?.displayTitle || world?.name || "Create your first world"}</h2>
        <p>{world?.genre || "Set the genre, premise, and continuity rules for your production."}</p>
        <div className="hero-logline">{world?.logline || "A world seed becomes the source of truth for every scene and asset."}</div>
        <button className="button-light" onClick={() => onNavigate("Worlds")}>World bible <span>↗</span></button>
      </div>
      <div className={"hero-art" + (heroImage ? " has-hero-image" : "")}>{heroImage && <img className="hero-art-image" src={heroImage} alt={heroAsset?.name || ((world?.name || "Story") + " cover artwork")} onError={(event) => { event.currentTarget.style.display = "none"; }} />}<div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="art-sun" /><div className="art-horizon" /><div className="art-coordinates">{world?.name || "STORY ESTATE"}<br />WORLD / SEASON 01</div><div className="art-caption">A WORLD IN MOTION</div></div>
    </section>
    <section className="metric-grid">
      <Metric label="WORLD REGISTRY" value={counts.worlds} note="Canonical world seeds" />
      <Metric label="CHARACTERS" value={counts.characters} note="Continuity profiles" />
      <Metric label="EPISODES" value={counts.episodes} note="Across this workspace" />
      <Metric label="PANELS" value={counts.panels} note="Storyboard records" />
      <Metric label="ASSETS" value={counts.assets} note="Media registered" />
      <Metric label="REVIEW QUEUE" value={counts.reviewQueue} note="Awaiting a decision" />
    </section>
    <div className="section-heading"><div><span className="eyebrow">IN PRODUCTION</span><h2>Current episode</h2></div><button className="inline-link" onClick={() => onNavigate("Episodes")}>All episodes ↗</button></div>
    {episode ? <div className="episode-feature">
      <div className="episode-number">EP<br /><b>{String(episode.number).padStart(2, "0")}</b></div>
      <div className="episode-info"><div className="card-kicker">{world?.name || "World"} / SEASON 01</div><h3>{episode.title}</h3><p>{episode.synopsis}</p><div className="episode-meta"><span>{episode.status}</span><span>{episode.targetRuntime || "Runtime unset"}</span><span>{data.panels.filter((p) => p.episodeId === episode.id).length} panels</span></div></div>
      <div className="episode-feature-actions"><button className="button-secondary" onClick={() => onNavigate("Script")}>Open screenplay →</button><button className="button-secondary" onClick={() => onNavigate("Panel Board")}>Open sequence →</button></div>
    </div> : <EmptyState title="No episode has been created" body="Create an episode to begin the production pipeline." action="Create episode" onClick={() => onCreate("episode")} />}
    <div className="section-heading"><div><span className="eyebrow">STORYBOARD / LATEST BEATS</span><h2>Panel sequence</h2></div><button className="inline-link" onClick={() => onNavigate("Panel Board")}>Open panel board ↗</button></div>
    {latestPanels.length ? <div className="panel-preview-grid">{latestPanels.map((panel) => <PanelPreview key={panel.id} panel={panel} episode={data.episodes.find((item) => item.id === panel.episodeId)} asset={data.assets.find((asset) => asset.panelId === panel.id && asset.kind === "Image")} preview={urls[data.assets.find((asset) => asset.panelId === panel.id && asset.kind === "Image")?.id]} />)}</div> : <EmptyState title="The storyboard is empty" body="Add the first beat to establish the visual sequence." action="Add panel" onClick={() => onCreate("panel")} />}
    <div className="section-heading"><div><span className="eyebrow">CONNECTED TOOLS</span><h2>Production modules</h2></div></div>
    <div className="module-grid">
      {[
        ["▤","Worlds & canon","World bible, premise, invariant rules","Worlds"],
        ["♙","Character continuity","Invariant identity, approved references and changing state","Characters"],
        ["✎","Screenplay & direction","Scene action, dialogue, performance and camera plans","Script"],
        ["▦","Episodes & panels","Sequence planning and shot direction","Panel Board"],
        ["▧","Asset library","Media registration and source tracking","Asset Library"],
        ["♫","Sound studio","Score, ambience, dialogue, and stems","Sound Studio"],
        ["✓","Review & governance","Separate narrative and visual review gates","Review & Governance"]
      ].map(([glyph,title,description,target]) => <button className="module-card" key={target} onClick={() => onNavigate(target)}><span className="module-icon">{glyph}</span><span className="module-copy"><b>{title}</b><small>{description}</small></span><span className="module-arrow">↗</span></button>)}
    </div>
  </>;
}

function Metric({ label, value, note }) {
  return <div className="metric-card"><span>{label}</span><b>{String(value).padStart(2, "0")}</b><small>{note}</small></div>;
}

function Worlds({ data, urls, activeWorldId, onCreate, onOpenEstate, onSave, onDelete, onImport, onGenerate }) {
  const nexusSeedInputRef = useRef(null);
  const [genesisOpen, setGenesisOpen] = useState(false);
  const orderedWorlds = [...data.worlds].sort((a, b) => Number(b.id === activeWorldId) - Number(a.id === activeWorldId));
  return <>
    <PageHeader eyebrow="FOUNDATION / CONTINUITY" title="Worlds" description="Every microdrama owns an independent story estate. Its canon, cast, episodes, media, source material and continuity stay indexed to that world inside the shared Studio." actions={<><button className="button-secondary" onClick={() => nexusSeedInputRef.current?.click()}>Import Nexus seed ↥</button><button className="button-secondary" onClick={() => onCreate("world")}>＋ Blank world</button><button className="button-primary" onClick={() => setGenesisOpen(true)}>✧ Generate from prompt</button><input ref={nexusSeedInputRef} type="file" accept=".json,application/json" hidden onChange={(event) => { onImport(event.target.files?.[0]); event.target.value = ""; }} /></>} />
    {genesisOpen && <WorldGenesisModal onClose={() => setGenesisOpen(false)} onGenerate={onGenerate} />}
    {data.worlds.length ? <div className="world-grid">{orderedWorlds.map((world, index) => {
      const characters = data.characters.filter((item) => item.worldId === world.id);
      const episodes = data.episodes.filter((item) => item.worldId === world.id).sort((a, b) => (a.number || 0) - (b.number || 0));
      const panels = data.panels.filter((panel) => episodes.some((episode) => episode.id === panel.episodeId));
      const sourceCount = world.sourceDossier?.documents?.length || 0;
      const avatarCount = characters.filter((character) => data.assets.some((asset) => asset.kind === "Image" && urls?.[asset.id] &&
        (asset.id === character.avatarAssetId || ((character.referenceAssetIds || []).includes(asset.id) && asset.characterId === character.id &&
          ["Character reference", "Character avatar"].includes(asset.assetRole))))).length;
      const videoBriefCount = panels.filter((panel) => String(panel.videoPrompt || "").trim().length > 80).length;
      const episodeIds = new Set(episodes.map((episode) => episode.id));
      const coverAsset = data.assets.find((asset) => asset.kind === "Image" && urls[asset.id] && (asset.worldId === world.id || episodeIds.has(asset.episodeId) || panels.some((panel) => panel.id === asset.panelId)));
      const coverSrc = coverAsset ? urls[coverAsset.id] : (world.coverImage || STORY_COVER_ART[world.id] || "");
      return <article className={"world-card world-card-accordion " + (world.id === activeWorldId ? "world-card-active-estate" : "")} key={world.id}>
        <div className={"world-cover-art world-cover-art-" + (index % 4)} aria-label={world.name + " story artwork"}>
          {coverSrc && <img src={coverSrc} alt={coverAsset?.name || (world.name + " cover artwork")} onError={(event) => { event.currentTarget.style.display = "none"; }} />}
          <div className="world-cover-overlay"><span>{world.genre || "STORY WORLD"}</span><small>{coverAsset ? "REGISTERED ARTWORK" : "STORY ESTATE"}</small></div>
        </div>
        <div className="world-card-top"><span className="world-emblem">W{String(index + 1).padStart(2, "0")}</span><span className="status-label">{world.status || "Draft"}</span></div>
        <div className="eyebrow">WORLD SEED / {world.genre || "Genre not yet specified"}</div>
        <h2>{world.displayTitle || world.name}</h2>
        <p className="world-logline">{world.logline || "No world logline has been added yet."}</p>
        <div className="world-card-stats"><span>{characters.length} cast records</span><span>{avatarCount}/{characters.length} identity images</span><span>{episodes.length} episodes</span><span>{videoBriefCount}/{panels.length} video briefs</span><span>{sourceCount} source documents</span><span>{world.contextIndex?.entryCount || 0} indexed context records</span></div>
        <div className="world-card-sections">
          <details className="world-info-dropdown">
            <summary><span>World overview</span><small>Premise, genre, status and identity</small></summary>
            <div className="world-info-content">
              <p><b>World identity</b><br />{world.name}</p>
              <p><b>Genre / tonal identity</b><br />{world.genre || "Not specified"}</p>
              <p><b>Premise / logline</b><br />{world.logline || "Not specified"}</p>
              {world.generationStatus && <p><b>Generation status</b><br />{world.generationStatus}</p>}{world.seedImportStatus && <p><b>Import status</b><br />{world.seedImportStatus}</p>}
              {world.seedSource && <p><b>Seed source</b><br /><code>{world.seedSource}</code></p>}
            </div>
          </details>
          <details className="world-info-dropdown">
            <summary><span>Canon & invariants</span><small>Established world facts and rules</small></summary>
            <div className="world-info-content"><p>{world.canon || "No canon notes added yet."}</p></div>
          </details>
          {world.canonRules && <details className="world-info-dropdown">
            <summary><span>Canon guardrails</span><small>{world.canonRules.split(/\r?\n/).filter(Boolean).length} preservation rules</small></summary>
            <div className="world-info-content"><ol>{world.canonRules.split(/\r?\n/).filter(Boolean).map((rule, ruleIndex) => <li key={ruleIndex}>{rule}</li>)}</ol></div>
          </details>}
          {(world.locations?.length || world.factions?.length) ? <details className="world-info-dropdown">
            <summary><span>Locations & factions</span><small>{world.locations?.length || 0} locations · {world.factions?.length || 0} factions</small></summary>
            <div className="world-info-content">
              <h4>Locations</h4>{(world.locations || []).map((location) => <article className="world-scene-row" key={location.id}><b>{location.name}</b><small>{location.region}</small><p>{location.description}</p></article>)}
              <h4>Factions</h4>{(world.factions || []).map((faction) => <article className="world-scene-row" key={faction.id}><b>{faction.name}</b><p>{faction.purpose}</p></article>)}
            </div>
          </details> : null}
          {world.visualDirection && <details className="world-info-dropdown visual-direction-dropdown">
            <summary><span>Visual direction · {world.visualDirection.title}</span><small>{world.visualDirection.status}</small></summary>
            <div className="world-info-content">
              <p><b>Creator-approved cultural direction</b><br />Ta-Merry Kemet · Afrocentric Nile Valley. The Pharaoh is an original fictional African Nile Valley ruler. Historical portrait references remain separate dossiers, not a blended identity.</p>
              <p><b>Final art gate</b><br />The creative brief is approved. Final likeness, period, complexion lock, hair, costume, and generated character assets remain unapproved pending object-level research and Creator selection.</p>
              <p><b>Source bible</b><br /><code>{world.visualDirection.sourcePath}</code></p>
            </div>
          </details>}
          {world.seedData && <details className="world-info-dropdown">
            <summary><span>Canonical production dossier</span><small>World seed and production manifest</small></summary>
            <div className="world-info-content"><WorldSeedDossier seed={world.seedData} /></div>
          </details>}
          {world.sourceDossier && <details className="world-info-dropdown">
            <summary><span>Imported source dossier</span><small>{sourceCount} documents · structured world index and provenance</small></summary>
            <div className="world-info-content"><WorldSourceDossier dossier={world.sourceDossier} worldIndex={world.worldIndex} /></div>
          </details>}
          <details className="world-info-dropdown">
            <summary><span>Cast & characters</span><small>{characters.length} linked records</small></summary>
            <div className="world-info-content">
              {characters.length ? <div className="world-linked-list">{characters.map((character) => <article className="world-cast-row" key={character.id}>{character.avatarAssetId && urls[character.avatarAssetId] ? <img src={urls[character.avatarAssetId]} alt={character.name + " avatar"} /> : <div className="world-cast-fallback">◉</div>}<div className="world-cast-copy"><b>{character.name}</b><small>{character.role || "Role not specified"} · {character.status || "Draft"} · {character.avatarStatus || "Avatar not generated"}</small><p>{character.identity || "Identity profile unavailable."}</p><button className="inline-link" onClick={() => onCreate("character", character)}>Edit character ↗</button></div></article>)}</div> : <p>No characters are linked to this world yet.</p>}
            </div>
          </details>
          <details className="world-info-dropdown">
            <summary><span>Episodes & production</span><small>{episodes.length} episodes · {panels.length} panels</small></summary>
            <div className="world-info-content">
              {episodes.length ? <div className="world-linked-list">{episodes.map((episode) => <article key={episode.id}><b>E{String(episode.number || 0).padStart(2, "0")} · {episode.title}</b><small>{episode.status || "Seed"} · {episode.targetRuntime || "Runtime unset"}</small><p>{episode.synopsis || "No synopsis recorded."}</p><button className="inline-link" onClick={() => onCreate("episode", episode)}>Edit episode ↗</button>{panels.filter((panel) => panel.episodeId === episode.id).map((panel) => <div className="world-scene-row" key={panel.id}><span>SCENE {String(panel.number).padStart(2, "0")}</span><b>{panel.title}</b><small>{panel.videoPrompt ? "Video prompt ready" : "Scene direction missing"}</small><button className="inline-link" onClick={() => onCreate("panel", panel)}>Edit scene ↗</button></div>)}</article>)}</div> : <p>No episodes are linked to this world yet.</p>}
            </div>
          </details>
        </div>
        <div className="card-actions"><button className="button-primary" onClick={() => onOpenEstate(world.id)}>{world.id === activeWorldId ? "Open active estate" : "Open estate"} ↗</button><button className="button-secondary" onClick={() => onCreate("world", world)}>Edit bible</button><button className="subtle-danger" onClick={() => onDelete("worlds", world.id)}>Delete</button></div>
      </article>;
    })}</div> : <EmptyState title="No worlds seeded" body="Start by defining the world's genre, premise, and rules. Episodes and assets can then inherit that context." action="Create world" onClick={() => onCreate("world")} />}
  </>;
}


function WorldGenesisModal({ onClose, onGenerate }) {
  const [prompt, setPrompt] = useState("");
  const [episodeCount, setEpisodeCount] = useState("6");
  const [busy, setBusy] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  async function submit(event) {
    event.preventDefault(); setBusy(true); setError(""); setProgress("Preparing world genesis…");
    try { await onGenerate(prompt, Number(episodeCount), setProgress); onClose(); }
    catch (err) { setError(err.message || "World generation failed. No partial world was imported."); }
    finally { setBusy(false); }
  }
  return <div className="modal-backdrop genesis-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !busy) onClose(); }}>
    <section className="editor-modal genesis-modal" role="dialog" aria-modal="true" aria-labelledby="genesis-title">
      <div className="modal-header"><div><span className="eyebrow">WORLD GENESIS / COMPLETE PACKAGE</span><h2 id="genesis-title">Create a world from a prompt</h2></div><button className="icon-button" disabled={busy} onClick={onClose} aria-label="Close">×</button></div>
      <form onSubmit={submit}>
        <label className="form-field"><span>Describe the world you want</span><textarea rows={7} minLength={20} maxLength={12000} required value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="A mythic Afro-Caribbean science-fantasy archipelago where a young fisher discovers an ancient system beneath the sea. Describe the people, conflicts, cultures, visual language, tone, and story you want…" /></label>
        <label className="form-field"><span>Initial episode package</span><select value={episodeCount} onChange={(event) => setEpisodeCount(event.target.value)}><option value="3">3 episodes · proof of world</option><option value="6">6 episodes · pilot arc</option><option value="9">9 episodes · extended arc</option><option value="12">12 episodes · complete season</option></select></label>
        <div className="genesis-includes"><b>Included in this generation</b><div>World bible · named cast and NPCs · character biographies · voice profiles · avatar images · locations · factions · season arc · episode synopses · detailed scenes · camera and lighting direction · video prompts · sound and music direction · continuity handoffs.</div><small>Every character avatar is generated before import. If an avatar or required scene field fails, the world is not partially saved. Sign in to the CinemaSwarm Cloud workspace; image and model usage may incur charges on the configured provider account.</small></div>
        {busy && <div className="genesis-progress"><span className="loader" /><div><b>Gestating your world</b><small>{progress}</small></div></div>}
        {error && <div className="form-error">{error}</div>}
        <div className="modal-actions"><button type="button" className="button-secondary" disabled={busy} onClick={onClose}>Cancel</button><button type="submit" className="button-primary" disabled={busy || prompt.trim().length < 20}>{busy ? "Generating…" : "Generate complete world →"}</button></div>
      </form>
    </section>
  </div>;
}

function WorldSourceDossier({ dossier, worldIndex }) {
  const [open, setOpen] = useState(false);
  if (!dossier?.documents?.length) return null;
  const entities = worldIndex?.entities || [];
  const relationships = worldIndex?.relationships || [];
  const chronology = worldIndex?.chronology || [];
  return <section className="seed-dossier source-dossier">
    <button className="seed-dossier-toggle" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
      <span><small>REPOSITORY SOURCE INGESTION · {dossier.documents.length} DOCUMENTS</small><b>{open ? "Close imported source dossier" : "Open complete imported source dossier"}</b></span>
      <span className="seed-dossier-mark">{open ? "−" : "+"}</span>
    </button>
    {open && <div className="seed-dossier-body">
      <div className="seed-source-note">
        <b>Source package preserved verbatim</b>
        <span>{dossier.completeness}</span>
        <small>Imported {dossier.importedAt ? new Date(dossier.importedAt).toLocaleString() : "during Studio initialization"} · source repository: {dossier.sourceRepository}</small>
      </div>
      {worldIndex && <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">STRUCTURED WORLD INDEX</span><h3>{worldIndex.title}</h3></div>
        <div className="seed-chip-list"><span>{entities.length} indexed entities</span><span>{relationships.length} relationship edges</span><span>{chronology.length} chronology entries</span><span>Creator authority: {worldIndex.canon?.creator_authority ? "Yes" : "Not specified"}</span></div>
        <p>{worldIndex.premise}</p>
        {worldIndex.isolation && <div className="seed-two-column"><div><b>Isolation namespace</b><p>{worldIndex.isolation.namespace}</p><b>Forbidden world links</b><p>{(worldIndex.isolation.forbidden_world_ids || []).join(" · ")}</p></div><div><b>Never import</b><p>{(worldIndex.isolation.never_import || []).join(" · ")}</p><b>Never export</b><p>{(worldIndex.isolation.never_export_to_other_worlds || []).join(" · ")}</p></div></div>}
        <h4>Indexed entities</h4>
        <div className="seed-beast-grid">{entities.map((entity) => <article key={entity.id}><b>{entity.name}</b><small>{entity.type} · {entity.id}</small><p>{entity.description}</p></article>)}</div>
        <h4>Relationship graph</h4>
        <ol className="seed-scene-roadmap">{relationships.map((edge, index) => <li key={index}><span>{String(index + 1).padStart(2, "0")}</span><div><b>{edge[0]} → {edge[1]} → {edge[2]}</b></div></li>)}</ol>
        <h4>Chronology</h4>
        <ol className="seed-scene-roadmap">{chronology.map((event) => <li key={event.id}><span>{String(event.order).padStart(2, "0")}</span><div><b>{event.event}</b><small>{event.certainty}</small></div></li>)}</ol>
        {worldIndex.creator_recalled_thread && <div className="seed-note"><b>Creator-recalled thread · {worldIndex.creator_recalled_thread.status}</b><p>{(worldIndex.creator_recalled_thread.sequence || []).join(" → ")}</p><p>{(worldIndex.creator_recalled_thread.constraints || []).join(" ")}</p></div>}
      </section>}
      <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">SOURCE DOCUMENTS</span><h3>Complete imported material</h3></div>
        {dossier.documents.map((document) => <details className="source-document" key={document.path}>
          <summary><b>{document.path}</b><span>{document.category} · {document.content.length.toLocaleString()} characters{document.sourceRepository ? " · " + document.sourceRepository + "@" + document.sourceRef : ""}{document.blobSha ? " · " + document.blobSha.slice(0, 10) : ""}</span></summary>
          <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", maxHeight: "70vh", overflow: "auto" }}>{document.content}</pre>
        </details>)}
      </section>
    </div>}
  </section>;
}

function WorldSeedDossier({ seed }) {
  const [open, setOpen] = useState(true);
  if (!seed) return null;
  return <section className="seed-dossier">
    <button className="seed-dossier-toggle" type="button" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
      <span><small>CANONICAL PRODUCTION MANIFEST · {seed.source?.manifest || "WORLD SEED"}</small><b>{open ? "Close full world dossier" : "Open full world dossier"}</b></span>
      <span className="seed-dossier-mark">{open ? "−" : "+"}</span>
    </button>
    {open && <div className="seed-dossier-body">
      <div className="seed-source-note"><b>{seed.source?.title}</b><span>{seed.source?.ingestion}</span><small>Visual references: {seed.source?.visualReferenceStatus}</small></div>
      <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">WORLD ARCHITECTURE</span><h3>The Seven Maritime Domains</h3></div>
        <div className="seed-domain-grid">{(seed.domains || []).map((domain) => <article className="seed-domain-card" key={domain.order}><span>0{domain.order}</span><h4>{domain.name}</h4><p>{domain.description}</p><small>{domain.storyFunction}</small></article>)}</div>
      </section>
      <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">INSTITUTION / ACCESS / PRIVILEGE</span><h3>{seed.registry?.name}</h3></div>
        <p>{seed.registry?.purpose}</p>
        <div className="seed-chip-list">{(seed.registry?.measuredAttributes || []).map((item) => <span key={item}>{item}</span>)}</div>
        <div className="seed-two-column"><div><b>Institutional consequences</b><p>{seed.registry?.consequences}</p></div><div><b>Why the model fails</b><p>{seed.registry?.structuralCritique}</p><strong>{seed.registry?.protagonistResult}</strong></div></div>
        <p className="seed-note">{seed.registry?.anomaly}</p>
      </section>
      <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">PROGRESSION SYSTEMS</span><h3>Astral Maritime Navigation</h3></div>
        <div className="seed-progression-list">{(seed.navigationEvolution || []).map((stage) => <article key={stage.order}><span>{String(stage.order).padStart(2, "0")}</span><div><b>{stage.name}</b><p>{stage.capability}</p></div>{stage.stage && <small>{stage.stage}</small>}</article>)}</div>
        <h4>Seven cultivation ranks</h4>
        <div className="seed-rank-grid">{(seed.cultivation?.ranks || []).map((rank) => <article key={rank.rank}><span>RANK {rank.rank}</span><b>{rank.name}</b><p>{rank.manifestation}</p></article>)}</div>
        <div className="seed-two-column"><div><b>Abyss Body</b><p>{seed.cultivation?.abyssBody?.definition}</p><small>Traits: {(seed.cultivation?.abyssBody?.traits || []).join(" · ")}</small></div><div><b>Assimilation costs</b><p>{(seed.cultivation?.abyssBody?.costs || []).join(" · ")}</p><small>{seed.cultivation?.abyssBody?.note || seed.cultivation?.abyssBody?.costNote || "Advancement requires control, not only energy."}</small></div></div>
        <h4>Beast-core bestiary</h4>
        <div className="seed-beast-grid">{(seed.cultivation?.beastCores || []).map((beast) => <article key={beast.name}><b>{beast.name}</b><p>{beast.effects}</p></article>)}</div>
        <p className="seed-note">{seed.cultivation?.nonlethalPrinciple}</p>
        <div className="seed-progression-loop">{(seed.cultivation?.progressionLoop || []).map((item, i) => <span key={item}><b>{String(i + 1).padStart(2, "0")}</b>{item}</span>)}</div>
      </section>
      <section className="seed-section seed-nexus">
        <div className="seed-section-heading"><span className="eyebrow">PRIVATE PROTAGONIST INTERFACE</span><h3>Nexus / Abyssal Interface</h3></div>
        <div className="seed-two-column"><div><b>Activation boundary</b><p>{seed.nexus?.activation}</p><b>Visibility</b><p>{seed.nexus?.visibility}</p></div><div><b>Function</b><p>{seed.nexus?.function}</p><b>Limits</b><p>{seed.nexus?.limits}</p></div></div>
        <div className="seed-system-readout"><span>{seed.nexus?.initialReadout?.header}</span><b>{seed.nexus?.initialReadout?.status}</b><strong>{seed.nexus?.initialReadout?.newFunction}</strong><small>SUBJECT: {seed.nexus?.initialReadout?.subject} · BODY: {seed.nexus?.initialReadout?.body} · OFFICIAL RANK: {seed.nexus?.initialReadout?.officialRank}</small>
          <small>INTERNAL STATUS: {seed.nexus?.initialReadout?.internalStatus} · NAVIGATION: {seed.nexus?.initialReadout?.navigationAffinity} · COORDINATES: {seed.nexus?.initialReadout?.worldCoordinates}</small>
        </div>
      </section>
      <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">SEASON ONE / STORY ENGINE</span><h3>{seed.seasonOne?.title}</h3></div>
        <div className="seed-movement-grid">{(seed.seasonOne?.movements || []).map((movement) => <article key={movement.order}><span>MOVEMENT 0{movement.order}</span><b>{movement.title}</b><p>{movement.summary}</p></article>)}</div>
        <h4>Scene roadmap</h4>
        <ol className="seed-scene-roadmap">{(seed.seasonOne?.sceneRoadmap || []).map((scene) => <li key={scene.number}><span>{String(scene.number).padStart(2, "0")}</span><div><b>{scene.title}</b>{scene.note && <small>{scene.note}</small>}</div><em>{seed.seasonOne.movements.find((movement) => movement.order === scene.movement)?.title || ""}</em></li>)}</ol>
        <h4>Detailed story beats</h4>
        <div className="seed-detail-list">{(seed.longFormNarrative?.sceneDetailNotes || []).map((scene) => <details key={scene.scene}><summary><span>{String(scene.scene).padStart(2, "0")}</span><b>{scene.title}</b></summary><p>{scene.detail}</p></details>)}</div>
        <p className="seed-note">{seed.seasonOne?.endState}</p>
      </section>
      <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">POLITICAL ORDER</span><h3>The Crown's hidden architecture</h3></div>
        <p>{seed.politicalOrder?.empress}</p>
        <div className="seed-court-grid">{(seed.politicalOrder?.court || []).map((official) => <article key={official.name}><span>{official.institution}</span><b>{official.name}</b><p>{official.control}</p>{official.ideology && <small>{official.ideology}</small>}{official.conflict && <small>{official.conflict}</small>}</article>)}</div>
        <h4>Campaign against the court</h4>
        <ol className="seed-ordered-list">{(seed.politicalOrder?.campaignOrder || []).map((item) => <li key={item}>{item}</li>)}</ol>
        <div className="seed-detail-grid">{(seed.longFormNarrative?.imperialCampaignDetails || []).map((target) => <article key={target.target}><b>{target.target}</b><p>{target.mechanism}</p></article>)}</div>
        <h4>New imperial philosophy</h4>
        <div className="seed-reform-grid">{(seed.politicalOrder?.reforms || []).map((item) => <p key={item}>{item}</p>)}</div>
      </section>
      <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">CHARACTER DEVELOPMENT / LONG ARC</span><h3>The transformation beyond power</h3></div>
        <div className="seed-progression-list">{(seed.longFormNarrative?.psychologicalProgression || []).map((stage) => <article key={stage.order}><span>{String(stage.order).padStart(2, "0")}</span><div><b>{stage.stage}</b><p>{stage.shift}</p></div></article>)}</div>
        <div className="seed-two-column"><div><b>Jelani's internal evolution</b><ul>{(seed.longFormNarrative?.protagonistStages || []).map((item) => <li key={item}>{item}</li>)}</ul></div><div><b>Supporting cast trajectories</b>{(seed.longFormNarrative?.supportingCastTrajectories || []).map((arc) => <p key={arc.character}><strong>{arc.character}:</strong> {arc.seasonOne} <small>{arc.future}</small></p>)}</div></div>
        <div className="seed-two-column"><div><b>Coronation and new imperial compact</b><p>{seed.longFormNarrative?.coronationAndFinalVoyage?.coronation}</p><strong>{seed.longFormNarrative?.coronationAndFinalVoyage?.title}</strong></div><div><b>The final voyage</b><p>{seed.longFormNarrative?.coronationAndFinalVoyage?.finalVoyage}</p></div></div>
        <div className="seed-open-locks"><b>Source-specific production notes</b>{(seed.longFormNarrative?.sourceNotes || []).map((item) => <span key={item}>{item}</span>)}</div>
      </section>
      <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">PRODUCTION GOVERNANCE</span><h3>Continuity and film crew</h3></div>
        <div className="seed-two-column"><div><b>Character continuity contracts</b><ul>{(seed.production?.characterContinuity || []).map((item) => <li key={item}>{item}</li>)}</ul></div><div><b>Scene production contract</b>{Object.entries(seed.production?.sceneContract || {}).map(([discipline, items]) => <p key={discipline}><strong>{discipline}:</strong> {items.join(" · ")}</p>)}</div></div>
        <div className="seed-crew-grid">{(seed.production?.crew || []).map((member) => <article key={member.role}><b>{member.role}</b><p>{member.responsibility}</p></article>)}</div>
        <div className="seed-pipeline">{(seed.production?.pipeline || []).map((step, i) => <span key={step}><b>{String(i + 1).padStart(2, "0")}</b>{step}</span>)}</div>
        <h4>Music identity by environment</h4>
        <div className="seed-music-grid">{(seed.production?.musicIdentity || []).map((cue) => <article key={cue.environment}><b>{cue.environment}</b><p>{cue.sound}</p></article>)}</div>
        <h4>Production rules</h4>
        <ol className="seed-ordered-list">{(seed.production?.productionRules || []).map((rule) => <li key={rule}>{rule}</li>)}</ol>
      </section>
      <section className="seed-section">
        <div className="seed-section-heading"><span className="eyebrow">FRANCHISE HORIZON</span><h3>Beyond Season One</h3></div>
        <div className="seed-franchise-grid">{(seed.franchiseExpansion || []).map((item) => <article key={item.season}><span>SEASON 0{item.season}</span><b>{item.title}</b><p>{item.development}</p></article>)}</div>
        <blockquote className="seed-thesis">“{seed.thesis}”</blockquote>
        <div className="seed-open-locks"><b>Reference / approval queue</b>{(seed.source?.openLocks || []).map((item) => <span key={item}>{item}</span>)}</div>
      </section>
    </div>}
  </section>;
}

function Characters({ data, urls, onCreate, onDelete, activeWorld }) {
  return <>
    <PageHeader eyebrow={"WORLD / " + (activeWorld?.displayTitle || activeWorld?.name || "STORY ESTATE") + " / CAST"} title="Characters" description="Lock this world’s identity anchors. Log what changes from panel to panel." actions={<button className="button-primary" onClick={() => onCreate("character")}>＋ Create character</button>} />
    <div className="character-principle"><span className="module-icon">♙</span><div><b>Identity is not wardrobe</b><p>Canonical appearance, voice, identity, abilities, and relationships belong to the character profile. Wardrobe, equipment, body condition, and carried items are logged against a specific episode or panel.</p></div></div>
    {data.characters.length ? <div className="character-grid">{data.characters.map((character) => {
      const states = data.characterStates.filter((state) => state.characterId === character.id).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
      const referenceAssets = data.assets.filter((asset) => (character.referenceAssetIds || []).includes(asset.id));
      const primaryReference = referenceAssets.find((asset) => asset.id === character.visualIdentityLock?.referenceAssetId || asset.approvalStatus === "APPROVED PRIMARY CASTING IDENTITY");
      return <article className="character-card" key={character.id}>
        <div className="character-card-head"><div className="character-avatar">{character.avatarAssetId && urls[character.avatarAssetId] ? <img src={urls[character.avatarAssetId]} alt={character.name + " avatar"} /> : "♙"}</div><div className="character-title"><span className="eyebrow">CHARACTER / CANON PROFILE</span><h2>{character.name}</h2><p>{character.role || "Role not yet specified"}</p></div><span className="status-label">{character.status || "Draft"}</span></div>
        <div className="character-identity"><span>INVARIANT IDENTITY</span><p>{character.identity || "Identity not yet recorded."}</p></div>
        {character.avatarAssetId && urls[character.avatarAssetId] ? <div className="approved-casting-card generated-avatar-card">
          <img src={urls[character.avatarAssetId]} alt={character.name + " generated character avatar"} />
          <div><span>GENERATED CHARACTER AVATAR · PENDING CREATOR REVIEW</span><b>{character.name}</b>
            <p>{character.canonicalAppearance || "Generated from the character's current appearance brief."}</p>
            <small>Avatar image is present. Approve or regenerate it before canon lock.</small>
          </div>
        </div> : character.visualIdentityLock ? <div className="approved-casting-card">
          {primaryReference && urls[primaryReference.id] && <img src={urls[primaryReference.id]} alt="Approved primary casting identity reference" />}
          <div><span>APPROVED PRIMARY CASTING IDENTITY</span><b>{primaryReference?.name || "Primary casting reference"}</b>
            <p>Use as the face and actor-identity anchor. Preserve recognizable features. Wardrobe remains a separate mutable state.</p>
            <small>Original SHA-256 · {character.visualIdentityLock.originalSha256}</small>
          </div>
        </div> : <div className="visual-reference-pending"><b>VISUAL IDENTITY REFERENCE NOT APPROVED</b><span>No generated or creator-approved avatar is linked to this profile. Generate an avatar from the character editor before production.</span></div>}

        <div className="character-profile-grid">
          <ProfileFact label="CANONICAL APPEARANCE" value={character.canonicalAppearance} />
          <ProfileFact label="VOICE / PERFORMANCE" value={character.voice} />
          <ProfileFact label="ABILITIES" value={character.abilities} />
          <ProfileFact label="RELATIONSHIPS" value={character.relationships} />
          <ProfileFact label="BASELINE WARDROBE" value={character.baselineWardrobe} />
          <ProfileFact label="BASELINE EQUIPMENT" value={character.baselineEquipment} />
        </div>
        {character.notes && <div className="character-notes"><span>CANON NOTES</span><p>{character.notes}</p></div>}
        {referenceAssets.length > 0 && <div className="character-reference-assets"><span>LINKED VISUAL REFERENCES</span><div>{referenceAssets.map((asset) => <div className="character-reference-thumb" key={asset.id}>{urls[asset.id] && <img src={urls[asset.id]} alt={asset.name} /> }<small>{asset.name}</small></div>)}</div></div>}
        <div className="character-action-row"><button className="button-secondary" onClick={() => onCreate("character", character)}>Edit character profile</button><button className="button-primary" onClick={() => onCreate("characterState", { characterId: character.id, episodeId: data.episodes[0]?.id || "", panelId: "" })}>＋ Log state</button></div>
        <div className="state-log-heading"><div><span className="eyebrow">MUTABLE STATE</span><h3>Continuity log</h3></div><span>{states.length} entries</span></div>
        {states.length ? <div className="state-log-list">{states.map((state) => {
          const episode = data.episodes.find((item) => item.id === state.episodeId);
          const panel = data.panels.find((item) => item.id === state.panelId);
          const stateAssets = data.assets.filter((asset) => (state.assetIds || []).includes(asset.id));
          return <div className="state-log-entry" key={state.id}><div className="state-log-marker" /><div className="state-log-content"><div className="card-kicker">{episode ? "E" + String(episode.number).padStart(2, "0") + " · " + episode.title : "Unassigned episode"}{panel ? " / P" + String(panel.number).padStart(3, "0") : ""}</div><div className="state-summary"><span>{state.wardrobe || "Wardrobe unchanged / unset"}</span><span>{state.bodyCondition || "Body state not logged"}</span></div><p>{state.changeNotes || state.equipment || state.carriedItems || "No state-change note."}</p>{stateAssets.length > 0 && <div className="state-reference-strip">{stateAssets.map((asset) => <div key={asset.id}>{urls[asset.id] && asset.kind === "Image" ? <img src={urls[asset.id]} alt={asset.name} /> : <span>{asset.kind === "Audio" ? "♫" : "▤"}</span>}<small>{asset.name}</small></div>)}</div>}<div className="state-log-actions"><button className="text-action" onClick={() => onCreate("characterState", state)}>Edit entry</button><button className="subtle-danger" onClick={() => onDelete("characterStates", state.id)}>Delete</button></div></div></div>;
        })}</div> : <div className="state-log-empty">No mutable-state entries yet. Log wardrobe, equipment, body condition, or carried items when the story changes them.</div>}
      </article>;
    })}</div> : <EmptyState title="No character profiles" body="Create a character profile to establish invariant identity, appearance, voice, abilities, and relationships." action="Create character" onClick={() => onCreate("character")} />}
  </>;
}

function ProfileFact({ label, value }) {
  return <div className="profile-fact"><span>{label}</span><p>{value || "Not established yet."}</p></div>;
}

function CloudWorkspace({
  config, session, projects, activeProjectId, busy, error, notice, lastSync, localCounts,
  onSignIn, onSignOut, onCreateProject, onSelectProject, onPush, onDismissError, onDismissNotice
}) {
  const [email, setEmail] = useState("");
  const [projectName, setProjectName] = useState("CinemaSwarm · Jelani");
  const activeProject = projects.find((project) => project.id === activeProjectId);
  return <>
    <PageHeader
      eyebrow="CLOUD / IDENTITY / SHARED WORKSPACE"
      title="Cloud & sync"
      description="Authenticate with Supabase, choose a cloud project, and explicitly push a local workspace snapshot."
      actions={<span className={"cloud-state-pill " + (session ? "connected" : config.configured ? "available" : "unconfigured")}><i />{session ? "AUTHENTICATED" : config.configured ? "CONFIGURED / SIGN IN" : "CONFIGURATION REQUIRED"}</span>}
    />
    {error && <div className="error-banner"><span>{error}</span><button onClick={onDismissError}>Dismiss</button></div>}
    {notice && <div className="cloud-notice"><span>{notice}</span><button onClick={onDismissNotice}>Dismiss</button></div>}
    {!config.configured && <section className="cloud-setup-card">
      <div className="cloud-setup-symbol">☁</div>
      <div className="eyebrow">ONE-TIME APP CONFIGURATION</div>
      <h2>Connect this Studio build to your Supabase project</h2>
      <p>The Supabase account connection in ChatGPT does not automatically configure the browser application. Add the project's public URL and publishable key to the Studio environment, then restart the dev server or redeploy.</p>
      <div className="setup-step"><b>1. Open your Supabase project</b><span>Find the Project URL and publishable key in Project Settings → API Keys.</span></div>
      <div className="setup-step"><b>2. Create <code>studio-ui/.env.local</code></b><span>Keep this local file out of Git. It is intentionally ignored by the repository.</span></div>
      <pre className="env-sample">{["VITE_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co","VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SB_PUBLISHABLE_KEY","VITE_SUPABASE_STORAGE_BUCKET=cinemaswarm-media"].join("\n")}</pre>
      <div className="setup-step"><b>3. Configure Auth redirect URLs</b><span>Allow your local development origin and the final deployed Studio domain in Supabase Authentication → URL Configuration.</span></div>
      <div className="cloud-security-note"><b>Key safety</b><p>Use only the public publishable key in the browser. Never put a service-role or secret API key in a VITE_ variable, commit, or client bundle.</p></div>
    </section>}
    {config.configured && !session && <section className="cloud-auth-card">
      <div className="cloud-auth-art"><span>CS</span><div className="auth-orbit" /></div>
      <div className="cloud-auth-form"><div className="eyebrow">SUPABASE AUTHENTICATION</div><h2>Sign in to your Studio</h2><p>Use a one-time email link. The session is stored by Supabase Auth in this browser.</p>
        <form onSubmit={(event) => { event.preventDefault(); onSignIn(email); }}>
          <label className="form-field"><span>Email address</span><input type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="you@example.com" /></label>
          <button className="button-primary" type="submit" disabled={busy}>{busy ? "Sending…" : "Send sign-in link"}</button>
        </form>
        <small>New accounts can be created if your Supabase Auth settings permit sign-up.</small>
      </div>
    </section>}
    {config.configured && session && <>
      <section className="cloud-account-card">
        <div className="cloud-account-avatar">{String(session.user?.email || "CS").slice(0,1).toUpperCase()}</div>
        <div className="cloud-account-copy"><span className="eyebrow">SIGNED IN ACCOUNT</span><b>{session.user?.email || "Authenticated user"}</b><small>Supabase user ID · {session.user?.id}</small></div>
        <button className="button-secondary" onClick={onSignOut} disabled={busy}>Sign out</button>
      </section>
      <div className="cloud-workspace-grid">
        <section className="cloud-project-card">
          <div className="eyebrow">REMOTE PROJECT REGISTRY</div><h2>Choose a project</h2><p>Cloud projects are isolated by Supabase Row Level Security and project membership.</p>
          {projects.length > 0 ? <label className="form-field"><span>ACTIVE CLOUD PROJECT</span><select value={activeProjectId} onChange={(event) => onSelectProject(event.target.value)}><option value="">Choose a project</option>{projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}</select></label> : <div className="cloud-empty-projects">No projects are visible to this account yet.</div>}
          <form className="cloud-create-form" onSubmit={(event) => { event.preventDefault(); onCreateProject(projectName); }}>
            <label className="form-field"><span>NEW PROJECT NAME</span><input value={projectName} onChange={(event) => setProjectName(event.target.value)} required minLength={2} maxLength={80} /></label>
            <button className="button-secondary" type="submit" disabled={busy}>{busy ? "Working…" : "＋ Create cloud project"}</button>
          </form>
        </section>
        <section className="cloud-sync-card">
          <div className="eyebrow">LOCAL → CLOUD</div><h2>Push workspace snapshot</h2><p>Destination: <b>{activeProject?.name || "No project selected"}</b>. This operation uploads the current local data and binary media. Records with matching local IDs are updated. It never deletes cloud-only records.</p>
          <div className="cloud-counts">
            <Metric label="WORLDS" value={localCounts.worlds} note="Local records" />
            <Metric label="CHARACTERS" value={localCounts.characters} note="Local records" />
            <Metric label="AGENTS" value={localCounts.agents} note="Governed profiles" />
            <Metric label="EPISODES" value={localCounts.episodes} note="Local records" />
            <Metric label="PANELS" value={localCounts.panels} note="Local records" />
            <Metric label="MEDIA" value={localCounts.assets} note="Local records" />
            <Metric label="SOUND CUES" value={localCounts.cues} note="Local records" />
          </div>
          <button className="button-primary cloud-push-button" onClick={onPush} disabled={busy || !activeProjectId}>{busy ? "Sync in progress…" : "⇧ Push local snapshot to cloud"}</button>
          {!activeProjectId && <small className="cloud-inline-help">Create or select a cloud project to enable sync.</small>}
          {lastSync && <div className="cloud-last-sync"><span className="green-dot" /><div><b>Last successful push</b><small>{new Date(lastSync.syncedAt).toLocaleString()} · {lastSync.counts.worlds} worlds · {lastSync.counts.agents || 0} agents · {lastSync.counts.panels} panels · {lastSync.counts.assets} media files</small>{lastSync.skippedAssets?.length > 0 && <small>{lastSync.skippedAssets.length} assets skipped because local binary data was unavailable.</small>}{lastSync.skippedLinks?.length > 0 && <small>{lastSync.skippedLinks.length} reference links skipped because their media was not present in the cloud project.</small>}{lastSync.skippedLinks?.length > 0 && <small>{lastSync.skippedLinks.length} asset relationships skipped because a referenced item was not registered in the cloud project.</small>}</div></div>}
        </section>
      </div>
    </>}
    <div className="cloud-boundary-note"><b>Sync boundary</b><p>This first connection is deliberately one-way: local records are pushed to a selected cloud project. It does not yet pull remote changes, reconcile concurrent edits, or delete remote records. Keep the ZIP backup before migrating important work.</p></div>
  </>;
}

function ProductionRun({ data, onSave, onNavigate }) {
  const [worldId, setWorldId] = useState(data.worlds[0]?.id || "");
  useEffect(() => {
    if (!data.worlds.some((world) => world.id === worldId)) setWorldId(data.worlds[0]?.id || "");
  }, [data.worlds, worldId]);
  const world = data.worlds.find((item) => item.id === worldId);
  const run = data.productionRuns.find((item) => item.worldId === worldId);
  const stages = world ? evaluateProductionRun(worldId, data, run || {}) : [];
  const complete = stages.filter((stage) => stage.status === "complete").length;
  async function startRun() {
    if (!world) return;
    await onSave("productionRuns", {
      id: "production-run-" + world.id,
      worldId: world.id,
      status: "Active",
      createdAt: stamp(),
      updatedAt: stamp(),
      stageStates: {}
    }, "Production run created for " + (world.displayTitle || world.name));
  }
  async function recordArchive() {
    if (!run || !stages.slice(0, -1).every((stage) => stage.status === "complete")) return;
    const location = window.prompt("Enter the verified backup filename, archive path, or cloud snapshot reference. Do not mark this complete until the backup exists.");
    if (!location?.trim()) return;
    await onSave("productionRuns", {
      ...run,
      status: "Archived",
      updatedAt: stamp(),
      stageStates: { ...(run.stageStates || {}), archive: { location: location.trim(), completedAt: stamp() } }
    }, "Archive receipt recorded");
  }
  return <>
    <PageHeader eyebrow="PRODUCTION / END-TO-END CONTROL" title="Production run" description="One world, one production ledger. Every gate is calculated from that world's own records and linked media. No phantom episodes from other worlds." actions={world ? <button className="button-secondary" onClick={() => onNavigate("Worlds")}>Open world</button> : null} />
    {!data.worlds.length ? <EmptyState title="Generate a world first" body="A production run is created automatically when prompt-to-world genesis completes. You can also start one for an existing world." action="Go to Worlds" onClick={() => onNavigate("Worlds")} /> : <>
      <div className="production-run-toolbar">
        <label><span className="toolbar-label">WORLD ESTATE</span><select className="select-control" value={worldId} onChange={(event) => setWorldId(event.target.value)}>{data.worlds.map((item) => <option key={item.id} value={item.id}>{item.displayTitle || item.name}</option>)}</select></label>
        <div className="production-run-progress"><b>{complete}/{stages.length}</b><span>GATES COMPLETE</span><div className="production-progress-track"><i style={{ width: (complete / Math.max(1, stages.length) * 100) + "%" }} /></div></div>
        {!run && <button className="button-primary" onClick={startRun}>＋ Start production run</button>}
      </div>
      {run ? <div className="production-run-summary"><div><span className="eyebrow">ACTIVE WORLD</span><h2>{world.displayTitle || world.name}</h2><p>{world.logline || "No logline recorded."}</p></div><div className="production-run-state"><b>{run.status === "Archived" && stages.at(-1)?.status !== "complete" ? "Active · archive outdated" : (run.status || "Active")}</b><small>Created {prettyDate(run.createdAt)}</small></div></div> : <div className="production-run-empty"><b>No run ledger exists for this world yet.</b><p>Start a run to track this world's episodes, shots, media, sound, QA and archive independently.</p></div>}
      <div className="production-stage-list">{stages.map((stage, index) => <article className={"production-stage production-stage-" + stage.status} key={stage.id}>
        <div className="production-stage-number">{String(index + 1).padStart(2, "0")}</div>
        <div className="production-stage-copy"><div className="production-stage-title"><h3>{stage.label}</h3><span className={"status-label " + (stage.status === "complete" ? "status-approved" : stage.status === "blocked" ? "status-revision" : "status-pending")}>{stage.status === "complete" ? "Complete" : stage.status === "blocked" ? "Blocked by earlier gate" : "Ready for work"}</span></div><p>{stage.instruction}</p><small>{stage.detail}</small><div className="production-stage-meter"><i style={{ width: (Math.min(stage.count, stage.total) / Math.max(1, stage.total) * 100) + "%" }} /></div></div>
        <div className="production-stage-actions"><span>{Math.min(stage.count, stage.total)}/{stage.total}</span><button className="button-secondary" onClick={() => onNavigate(stage.page)}>{stage.page === "Asset Library" ? "Open assets" : "Open workspace"}</button></div>
      </article>)}</div>
      <div className="production-run-footer"><div><b>Completion rule</b><p>Gates are not marked complete by clicking a button. CinemaSwarm checks linked records and media. Final archive requires a verified backup location entered after QA passes.</p></div><button className="button-primary" disabled={!run || !stages.slice(0, -1).every((stage) => stage.status === "complete") || stages.at(-1)?.status === "complete"} onClick={recordArchive}>Record verified archive</button></div>
      <div className="production-run-boundary"><b>Provider boundary</b><p>Rendering, voice/music generation and final editing are still external manual handoffs in this branch. This ledger tracks their real imported outputs; it does not pretend to submit provider jobs or render episodes automatically.</p></div>
    </>}
  </>;
}

function Episodes({ data, activeWorld, onCreate, onSave, onDelete }) {
  const episodes = data.episodes.slice().sort((a, b) => a.number - b.number);
  return <>
    <PageHeader eyebrow={"WORLD / " + (activeWorld?.displayTitle || activeWorld?.name || "STORY ESTATE") + " / PRODUCTION"} title="Episodes" description="Track this world’s episodes from premise through storyboard, sound, review, and assembly." actions={<button className="button-primary" onClick={() => onCreate("episode")}>＋ New episode</button>} />
    <div className="toolbar-row"><span className="toolbar-label">{episodes.length} EPISODES IN THIS ESTATE</span><span className="status-label">{activeWorld?.name || "No world selected"}</span></div>
    {episodes.length ? <div className="episode-list">{episodes.map((episode) => {
      const world = data.worlds.find((item) => item.id === episode.worldId);
      const panels = data.panels.filter((item) => item.episodeId === episode.id);
      const cues = data.cues.filter((item) => item.episodeId === episode.id);
      return <article className="episode-row" key={episode.id}>
        <div className="episode-badge">E{String(episode.number).padStart(2, "0")}</div>
        <div className="episode-row-main"><div className="card-kicker">{world?.name || "Unassigned world"} / SEASON {String(episode.season || episode.seasonNumber || 1).padStart(2, "0")}</div><h3>{episode.title}</h3><p>{episode.synopsis}</p><div className="episode-meta"><span>{panels.length} panels</span><span>{cues.length} sound cues</span><span>{episode.targetRuntime || "Runtime unset"}</span></div></div>
        <div className="episode-row-status"><span className="status-label">{episode.status}</span><button className="button-secondary" onClick={() => onCreate("episode", episode)}>Edit</button><button className="subtle-danger" onClick={() => onDelete("episodes", episode.id)}>Delete</button></div>
      </article>;
    })}</div> : <EmptyState title="No episodes in this view" body="Create an episode and connect it to a world." action="Create episode" onClick={() => onCreate("episode")} />}
  </>;
}

function Screenplay({ data, onSave, activeWorld }) {
  const episodes = [...data.episodes].sort((a, b) => (a.season || a.seasonNumber || 1) - (b.season || b.seasonNumber || 1) || a.number - b.number);
  const [episodeId, setEpisodeId] = useState(() => episodes.find((item) => item.screenplay || item.scriptDraft || item.canonicalScriptDraft)?.id || episodes[0]?.id || "");
  const episode = episodes.find((item) => item.id === episodeId) || episodes.find((item) => item.screenplay || item.scriptDraft || item.canonicalScriptDraft) || episodes[0];
  useEffect(() => { if (episode?.id !== episodeId) setEpisodeId(episode?.id || ""); }, [episode?.id, episodeId]);
  const screenplay = episode?.screenplay;
  const scenes = screenplay?.scenes || [];
  const sourceDraft = episode?.scriptDraft || episode?.canonicalScriptDraft || "";
  const episodePanels = data.panels.filter((item) => item.episodeId === episode?.id).sort((a,b) => a.number-b.number);
  const exportScript = () => {
    if (!episode) return;
    const filename = (episode.id + "-screenplay").replace(/[^a-z0-9_-]/gi, "-") + ".txt";
    if (!screenplay) {
      if (sourceDraft) downloadText(sourceDraft, filename, "text/plain");
      return;
    }
    const lines = [episode.title.toUpperCase(), screenplay.status, screenplay.editorialNote, ""];
    for (const scene of scenes) {
      lines.push("SCENE " + String(scene.number).padStart(2, "0") + " — " + scene.title.toUpperCase());
      lines.push(scene.slugline, "", scene.action, "");
      for (const line of scene.dialogue || []) lines.push(line.speaker + "\n" + line.line, "");
      if (scene.internalThought) lines.push("INTERNAL THOUGHT", scene.internalThought, "");
      lines.push("PERFORMANCE", scene.performance || "", "CAMERA", scene.camera?.sourceDirection || "");
      for (const key of ["framing", "lens", "movement", "composition", "focus", "lighting"]) {
        if (scene.camera?.[key]) lines.push(key.toUpperCase() + ": " + scene.camera[key]);
      }
      lines.push("SOUND", scene.sound || "", "CONTINUITY", scene.continuity || "", "", "");
    }
    downloadText(lines.join("\n"), filename, "text/plain");
  };
  return <>
    <PageHeader eyebrow={"WORLD / " + (activeWorld?.displayTitle || activeWorld?.name || "STORY ESTATE") + " / WRITING ROOM"} title="Screenplay" description="Select an episode in this world to read or edit its screenplay and review the linked storyboard." actions={<button className="button-primary" onClick={exportScript} disabled={!screenplay && !sourceDraft}>⇩ Export screenplay</button>} />
    {episodes.length > 0 && <div className="board-toolbar"><div><label className="toolbar-label" htmlFor="screenplay-episode">EPISODE</label><select id="screenplay-episode" className="select-control" value={episode?.id || ""} onChange={(event) => setEpisodeId(event.target.value)}>{episodes.map((item) => <option key={item.id} value={item.id}>S{String(item.season || item.seasonNumber || 1).padStart(2,"0")} · E{String(item.number).padStart(3,"0")} · {item.title}</option>)}</select></div><span className="status-label">{episodes.length} EPISODES IN THIS ESTATE</span></div>}
    {screenplay ? <>
      <section className="screenplay-manifest">
        <div><span className="eyebrow">ACTIVE SCRIPT · {screenplay.revision || "Draft"}</span><h2>{episode.title}</h2><p>{screenplay.editorialNote}</p></div>
        <div className="screenplay-stats"><b>{scenes.length}</b><span>SCENES</span><b>{screenplay.runtimeSeconds ? Math.floor(screenplay.runtimeSeconds / 60) + ":" + String(screenplay.runtimeSeconds % 60).padStart(2, "0") : "—"}</b><span>{screenplay.runtimeSeconds ? "RUNTIME" : "RUNTIME NOT SET"}</span><em>{screenplay.status}</em></div>
      </section>
      <div className="screenplay-source-boundary"><b>Source / approval boundary</b><span>Preserve supplied story events and dialogue. Camera, focus, lighting and coverage expansions remain editable and require review before final shots.</span></div>
      <div className="screenplay-scene-list">{scenes.map((scene) => {
        const panel = episodePanels.find((item) => item.id === scene.panelId || item.sourceSceneId === scene.id) || episodePanels.find((item) => item.number === scene.number);
        return <ScriptSceneCard key={episode.id + ":" + scene.id} scene={scene} episode={episode} panel={panel} onSave={onSave} />;
      })}</div>
    </> : episode ? <EpisodeDraftEditor key={episode.id} episode={episode} panels={episodePanels} onSave={onSave} /> : <EmptyState title="No episodes in this estate" body="Create an episode before authoring its screenplay." />}
  </>;
}

function EpisodeDraftEditor({ episode, panels, onSave }) {
  const sourceDraft = episode.scriptDraft || episode.canonicalScriptDraft || "";
  const [draft, setDraft] = useState(sourceDraft);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => { setDraft(sourceDraft); }, [sourceDraft]);
  async function saveDraft() {
    if (!draft.trim()) return;
    setSaving(true);
    setNotice("");
    // Keep the imported canonical source and original evidence intact. An edit is a
    // separate working draft and requires new review before any downstream approval.
    const saved = await onSave("episodes", {
      ...episode, scriptDraft: draft, scriptDraftReviewStatus: "edited-pending-review",
      scriptDraftUpdatedAt: stamp(), updatedAt: stamp()
    }, "Working screenplay draft saved · review required");
    setNotice(saved ? "Draft saved · canon and storyboard review required" : "Draft could not be saved");
    setSaving(false);
  }
  return <>
    <section className="screenplay-manifest">
      <div><span className="eyebrow">{sourceDraft ? "WORKING SCREENPLAY DRAFT" : "SCREENPLAY NOT YET AUTHORED"}</span><h2>{episode.title}</h2><p>{episode.synopsis}</p></div>
      <div className="screenplay-stats"><b>{panels.length}</b><span>LINKED PANELS</span><em>{episode.scriptDraftReviewStatus || episode.scriptStatus || "Draft · approval pending"}</em></div>
    </section>
    <div className="screenplay-source-boundary"><b>Source / approval boundary</b><span>{episode.scriptSourcePath ? "Imported draft source: " + episode.scriptSourcePath + ". " : ""}Changes are working drafts, not canon approvals. Existing storyboard evidence remains separate until reviewed.</span></div>
    <article className="script-scene-card">
      <label className="script-field"><span>WORKING SCREENPLAY / DRAFT TEXT</span><textarea aria-label="Working screenplay draft" rows="22" value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Write the episode screenplay here after reviewing source material." /></label>
      <div className="script-save-row"><span>{notice || (sourceDraft ? "Editable draft · approval pending" : "No screenplay source has been authored for this episode yet")}</span><button className="button-primary" disabled={saving || !draft.trim() || draft === sourceDraft} onClick={saveDraft}>{saving ? "Saving…" : "Save working draft"}</button></div>
    </article>
    {panels.length > 0 && <section className="screenplay-scene-list"><h3>Linked storyboard source</h3>{panels.map((panel) => <article className="script-scene-card" key={panel.id}><span className="eyebrow">PANEL {String(panel.number).padStart(3,"0")} · {panel.status || "Draft"}</span><h3>{panel.title}</h3><p>{panel.beat}</p></article>)}</section>}
  </>;
}

function ScriptSceneCard({ scene, episode, panel, onSave }) {
  const makeDraft = (source) => ({
    action: source.action || "",
    dialogue: (source.dialogue || []).map((item) => item.speaker + ": " + item.line).join("\n"),
    internalThought: source.internalThought || "",
    performance: source.performance || "",
    sound: source.sound || "",
    continuity: source.continuity || "",
    camera: { ...(source.camera || {}) }
  });
  const [draft, setDraft] = useState(() => makeDraft(scene));
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    setDraft(makeDraft(scene));
  }, [scene]);
  const setField = (key, value) => setDraft((current) => ({ ...current, [key]: value }));
  const setCamera = (key, value) => setDraft((current) => ({ ...current, camera: { ...current.camera, [key]: value } }));
  const parseDialogue = (value) => value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
    const split = line.indexOf(":");
    if (split <= 0 || !line.slice(0, split).trim()) throw new Error("Use SPEAKER: Dialogue on each line.");
    return { speaker: line.slice(0, split).trim(), line: line.slice(split + 1).trim() };
  });
  async function saveScene() {
    setSaving(true);
    setNotice("");
    let dialogue;
    try { dialogue = parseDialogue(draft.dialogue); } catch (err) { setNotice(err.message); setSaving(false); return; }
    const updatedScene = {
      ...scene,
      action: draft.action,
      dialogue,
      internalThought: draft.internalThought,
      performance: draft.performance,
      sound: draft.sound,
      continuity: draft.continuity,
      camera: {
        ...draft.camera,
        coverage: typeof draft.camera.coverageText === "string"
          ? draft.camera.coverageText.split(/\r?\n/).map((item) => item.trim()).filter(Boolean)
          : draft.camera.coverage || []
      }
    };
    delete updatedScene.camera.coverageText;
    const nextScreenplay = {
      ...episode.screenplay,
      scenes: episode.screenplay.scenes.map((item) => item.id === scene.id ? updatedScene : item)
    };
    const episodeSaved = await onSave("episodes", { ...episode, screenplay: nextScreenplay, updatedAt: stamp() }, "Screenplay scene saved");
    if (episodeSaved && panel) {
      await onSave("panels", {
        ...panel,
        beat: updatedScene.action,
        dialogue: dialogue.map((item) => item.speaker + ": " + item.line).join("\n"),
        internalThought: updatedScene.internalThought,
        performance: updatedScene.performance,
        audio: updatedScene.sound,
        shot: updatedScene.camera.sourceDirection || panel.shot,
        cameraPlan: updatedScene.camera,
        updatedAt: stamp()
      }, "Storyboard direction synchronized");
    }
    setNotice(episodeSaved ? "Scene saved" : "Scene could not be saved");
    setSaving(false);
  }
  const cameraFields = [
    ["sourceDirection", "SOURCE SHOT DIRECTION"],
    ["framing", "FRAMING"],
    ["lens", "LENS / FOCAL INTENT"],
    ["movement", "MOVEMENT"],
    ["composition", "COMPOSITION"],
    ["focus", "FOCUS / DEPTH"],
    ["lighting", "LIGHTING"],
  ];
  return <article className="script-scene-card">
    <div className="script-scene-heading">
      <div><span className="eyebrow">SCENE {String(scene.number).padStart(2, "0")} · PANEL {String(scene.number).padStart(3, "0")}</span><h2>{scene.title}</h2><b>{scene.slugline}</b></div>
      <div className="script-scene-status">{panel?.status || "Not linked"}<small>{panel ? "Storyboard linked" : "Panel missing"}</small></div>
    </div>
    <label className="script-field"><span>SCREENPLAY / ACTION</span><textarea rows="5" value={draft.action} onChange={(event) => setField("action", event.target.value)} /></label>
    <label className="script-field"><span>DIALOGUE · ONE SPEAKER PER LINE</span><textarea rows="3" value={draft.dialogue} onChange={(event) => setField("dialogue", event.target.value)} placeholder="SPEAKER: Dialogue..." /></label>
    <label className="script-field"><span>PROTAGONIST INTERIORITY / THOUGHT</span><textarea rows="2" value={draft.internalThought} onChange={(event) => setField("internalThought", event.target.value)} placeholder="Leave blank when no internal thought is scripted." /></label>
    <div className="script-pair-grid">
      <label className="script-field"><span>PERFORMANCE / BLOCKING</span><textarea rows="3" value={draft.performance} onChange={(event) => setField("performance", event.target.value)} /></label>
      <label className="script-field"><span>SOUND / MUSIC</span><textarea rows="3" value={draft.sound} onChange={(event) => setField("sound", event.target.value)} /></label>
    </div>
    <div className="script-camera-heading"><div><span className="eyebrow">DIRECTOR OF PHOTOGRAPHY</span><h3>Camera & staging instructions</h3></div><span className="status-label">PROPOSED · EDITABLE</span></div>
    <div className="script-camera-grid">{cameraFields.map(([key, label]) => <label className="script-field" key={key}><span>{label}</span><textarea rows={key === "sourceDirection" || key === "composition" ? 3 : 2} value={draft.camera[key] || ""} onChange={(event) => setCamera(key, event.target.value)} /></label>)}</div>
    <label className="script-field"><span>SHOT COVERAGE LIST · ONE ITEM PER LINE</span><textarea rows="3" value={typeof draft.camera.coverageText === "string" ? draft.camera.coverageText : (draft.camera.coverage || []).join("\n")} onChange={(event) => setCamera("coverageText", event.target.value)} /></label>
    <label className="script-field"><span>CANON / CONTINUITY CONTRACT</span><textarea rows="2" value={draft.continuity} onChange={(event) => setField("continuity", event.target.value)} /></label>
    <div className="script-save-row"><span>{notice || (screenplayStatus(scene))}</span><button className="button-primary" disabled={saving} onClick={saveScene}>{saving ? "Saving…" : "Save scene + sync panel"}</button></div>
  </article>;
}

function screenplayStatus(scene) {
  return scene.status || "Working draft · approval pending";
}

function PanelBoard({ data, urls, onCreate, onSave, onDelete, onExport, activeWorld }) {
  const [episodeId, setEpisodeId] = useState(data.episodes[0]?.id || "");
  useEffect(() => { if (!data.episodes.some((item) => item.id === episodeId)) setEpisodeId(data.episodes[0]?.id || ""); }, [data.episodes, episodeId]);
  const panels = data.panels.filter((panel) => !episodeId || panel.episodeId === episodeId).sort((a, b) => a.number - b.number);
  const episode = data.episodes.find((item) => item.id === episodeId);
  return <>
    <PageHeader eyebrow={"WORLD / " + (activeWorld?.displayTitle || activeWorld?.name || "STORY ESTATE") + " / SHOT DESIGN"} title="Panel board" description="Build this world’s sequence beat by beat. Keep narrative intent, camera direction, and sound notes attached to each panel." actions={<><button className="button-secondary" onClick={onExport}>⇩ Shot list</button><button className="button-primary" onClick={() => onCreate("panel")}>＋ Add panel</button></>} />
    <div className="board-toolbar"><div><span className="toolbar-label">SEQUENCE</span><select className="select-control" value={episodeId} onChange={(e) => setEpisodeId(e.target.value)}>{data.episodes.map((item) => <option key={item.id} value={item.id}>{String(item.number).padStart(2, "0")} · {item.title}</option>)}</select></div><div className="board-total"><b>{panels.length}</b><span>PANELS IN SEQUENCE</span></div></div>
    {episode && <div className="sequence-context"><div><span className="eyebrow">EPISODE {String(episode.number).padStart(2, "0")}</span><h2>{episode.title}</h2><p>{episode.synopsis}</p></div><div className="sequence-status">{episode.status}</div></div>}
    {panels.length ? <div className="panel-list">{panels.map((panel) => <PanelRow key={panel.id} panel={panel} reviews={data.reviews.filter((review) => review.panelId === panel.id)} assets={data.assets.filter((asset) => asset.panelId === panel.id)} urls={urls} onEdit={() => onCreate("panel", panel)} onSave={onSave} onDelete={() => onDelete("panels", panel.id)} />)}</div> : <EmptyState title="No panels in this episode" body="Add a panel to define the first story beat and production direction." action="Add panel" onClick={() => onCreate("panel")} />}
  </>;
}

function PanelRow({ panel, reviews, assets = [], urls = {}, onEdit, onSave, onDelete }) {
  const [expanded, setExpanded] = useState(false);
  const passCount = reviews.filter((item) => item.status === "Pass").length;
  return <article className={"panel-row " + (expanded ? "expanded" : "")}>
    <div className="panel-number">{String(panel.number).padStart(3, "0")}</div>
    <div className="panel-main"><div className="panel-topline"><span className="card-kicker">PANEL {String(panel.number).padStart(3, "0")}</span><span className={"status-label " + statusClass(panel.status)}>{panel.status}</span></div><h3>{panel.title}</h3><p>{panel.beat}</p>{assets.length > 0 && <div className="panel-media-strip">{assets.map((asset) => <div className="panel-media-chip" key={asset.id}>{asset.kind === "Image" && urls[asset.id] ? <img src={urls[asset.id]} alt={asset.name} /> : <span>{asset.kind === "Audio" ? "♫" : asset.kind === "Video" ? "▷" : "▤"}</span>}<small>{asset.name}</small></div>)}</div>}<div className="panel-quick-meta"><span>◉ {panel.shot ? "Shot notes added" : "Shot notes missing"}</span><span>♫ {panel.audio ? "Sound notes added" : "Sound notes missing"}</span><span>✓ {passCount}/{reviews.length || 3} reviews passed</span></div></div>
    <div className="panel-actions"><button className="button-secondary" onClick={onEdit}>Edit panel</button><button className="icon-button" onClick={() => setExpanded(!expanded)}>{expanded ? "⌃" : "⌄"}</button><button className="subtle-danger" onClick={onDelete}>Delete</button></div>
    {expanded && <div className="panel-expanded">
      <div><span>CAMERA / STAGING</span><p>{panel.shot || "No camera direction recorded."}</p></div>
      {panel.cameraPlan && <div className="panel-camera-breakdown"><span>DOP BREAKDOWN · PROPOSED CAMERA PLAN</span>
        <div className="panel-camera-grid">{[
          ["FRAMING", panel.cameraPlan.framing], ["LENS / FOCAL INTENT", panel.cameraPlan.lens],
          ["MOVEMENT", panel.cameraPlan.movement], ["COMPOSITION", panel.cameraPlan.composition],
          ["FOCUS", panel.cameraPlan.focus], ["LIGHTING", panel.cameraPlan.lighting]
        ].filter((item) => item[1]).map(([label, value]) => <div key={label}><b>{label}</b><p>{value}</p></div>)}</div>
        {panel.cameraPlan.coverage?.length > 0 && <p className="panel-coverage">Coverage: {panel.cameraPlan.coverage.join(" · ")}</p>}
      </div>}
      <div><span>SOUND / MUSIC</span><p>{panel.audio || "No sound direction recorded."}</p></div>
      {panel.dialogue && <div><span>DIALOGUE</span><p>{panel.dialogue}</p></div>}
      {panel.performance && <div><span>PERFORMANCE DIRECTION</span><p>{panel.performance}</p></div>}
      {panel.internalThought && <div><span>PROTAGONIST INTERIORITY</span><p>{panel.internalThought}</p></div>}
      {panel.continuityNotes && <div><span>CONTINUITY / CANON</span><p>{panel.continuityNotes}</p></div>}
    </div>}
    <div className="panel-status-control"><label>Production status</label><select className="select-control small-select" value={panel.status} onChange={(e) => onSave("panels", { ...panel, status: e.target.value, updatedAt: stamp() }, "Panel status updated")}><option>Planned</option><option>In progress</option><option>Ready for review</option><option>Approved</option><option>Blocked</option></select></div>
  </article>;
}


function GenerationDesk({ data, onSave, activeWorld }) {
  const [task, setTask] = useState("video");
  const [episodeId, setEpisodeId] = useState(data.episodes[0]?.id || "");
  const [panelId, setPanelId] = useState("");
  const [characterIds, setCharacterIds] = useState([]);
  const [referenceAssetIds, setReferenceAssetIds] = useState([]);
  const [prompt, setPrompt] = useState("");
  const [continuity, setContinuity] = useState("Preserve approved character identity, face, body proportions, wardrobe and prop continuity. Keep all unrequested elements unchanged.");
  const [negative, setNegative] = useState("");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [durationSeconds, setDurationSeconds] = useState("8");
  const [resolution, setResolution] = useState("Provider default; choose from the live model catalog.");
  const [project, setProject] = useState("CinemaSwarm");
  const [routePriority, setRoutePriority] = useState("quality");
  const [candidateEvidence, setCandidateEvidence] = useState("");
  const [brief, setBrief] = useState(null);
  const [notice, setNotice] = useState("");
  const panels = data.panels.filter((panel) => !episodeId || panel.episodeId === episodeId);
  const selectedTask = MEDIA_TASKS.find((item) => item.id === task);
  const selectedReferences = data.assets.filter((asset) => referenceAssetIds.includes(asset.id));
  const selectedCharacters = data.characters.filter((character) => characterIds.includes(character.id));

  useEffect(() => {
    if (!panels.some((panel) => panel.id === panelId)) setPanelId("");
  }, [episodeId, data.panels]);
  // A previous review must not be mistaken for approval of edited inputs.
  useEffect(() => { setBrief(null); }, [task, episodeId, panelId, characterIds, referenceAssetIds, prompt, continuity, negative, aspectRatio, durationSeconds, resolution, project, routePriority, candidateEvidence, activeWorld?.id]);

  async function compile() {
    try {
      const next = buildMediaBrief({
        task, episodeId, panelId, characterIds, referenceAssetIds, prompt,
        continuity, negative, aspectRatio, durationSeconds, resolution, project
      }, data);
      next.routeReview = evaluateProviderRoutes(next, parseCandidateEvidence(candidateEvidence), { priority: routePriority });
      setBrief(next);
      setNotice("Brief compiled. No provider job has been submitted.");
      const blob = new Blob([JSON.stringify(next, null, 2)], { type: "application/json" });
      await onSave("assets", {
        id: uid("generation-brief"),
        name: "Higgsfield " + task + " brief · " + new Date().toISOString().slice(0, 10) + ".json",
        kind: "File", mime: "application/json", size: blob.size, blob,
        episodeId, panelId, tags: ["generation-brief", "higgsfield", task],
        generationBrief: next, source: "CinemaSwarm Generation Desk",
        status: "Compiled · awaiting provider execution", createdAt: stamp()
      }, "Generation brief saved to Asset Library");
    } catch (error) {
      setNotice(error.message || "The brief could not be compiled.");
    }
  }

  function downloadBrief() {
    if (!brief) return;
    downloadText(JSON.stringify(brief, null, 2), "cinemaswarm-higgsfield-brief.json", "application/json");
  }
  function copyHandoff() {
    if (!brief) return;
    if (brief.routeReview?.blockers.length) { setNotice("Resolve reference and request blockers before copying an execution handoff."); return; }
    navigator.clipboard?.writeText(formatHiggsfieldHandoff(brief))
      .then(() => setNotice("Provider handoff copied. Add the source files in Higgsfield before generating."))
      .catch(() => setNotice("Clipboard access is unavailable. Download the JSON brief instead."));
  }

  return <>
    <PageHeader eyebrow={"WORLD / " + (activeWorld?.displayTitle || activeWorld?.name || "STORY ESTATE") + " / MEDIA GENERATION"} title="Generation desk" description="Compile image, video, music, voice, sound, 3D and finishing briefs from this world’s cast, shots and assets." actions={<span className="provider-lockup">✧ HIGGSFIELD · PRIMARY MEDIA ENGINE</span>} />
    <div className="engine-banner">
      <div><span className="eyebrow">MEDIA CONTROL PLANE</span><h2>One creative control plane. Evidence-gated model selection.</h2><p>Higgsfield remains the default execution workspace. Review comparable alternatives without abandoning canon, approvals or the current handoff.</p></div>
      <div className="engine-capabilities"><span>IMAGE</span><span>VIDEO</span><span>MUSIC</span><span>VOICE</span><span>SFX</span><span>3D</span><span>EDIT</span></div>
    </div>
    <div className="engine-layout">
      <section className="engine-form">
        <div className="section-heading"><div><span className="eyebrow">01 / BUILD THE REQUEST</span><h2>Production brief</h2></div><span className="status-label">No spend until execution</span></div>
        <div className="engine-task-grid">
          {MEDIA_TASKS.map((item) => <button key={item.id} className={"engine-task " + (task === item.id ? "selected" : "")} onClick={() => { setTask(item.id); setBrief(null); }}><b>{item.label}</b><small>{item.output.toUpperCase()}</small></button>)}
        </div>
        <div className="form-grid">
          <Field label="Project / production" value={project} onChange={setProject} />
          <Field label="Episode" value={episodeId} onChange={setEpisodeId} select options={[{value:"",label:"No episode"} , ...data.episodes.map((item) => ({value:item.id,label:"E"+String(item.number).padStart(2,"0")+" · "+item.title}))]} />
          <Field label="Panel / shot" value={panelId} onChange={setPanelId} select options={[{value:"",label:"No panel"} , ...panels.map((item) => ({value:item.id,label:"P"+String(item.number).padStart(3,"0")+" · "+item.title}))]} />
          <Field label="Aspect ratio" value={aspectRatio} onChange={setAspectRatio} select options={["16:9","9:16","1:1","4:3","3:2","21:9"]} />
          <Field label="Duration (seconds, if applicable)" value={durationSeconds} onChange={setDurationSeconds} type="number" min="1" max="600" />
          <Field label="Resolution / quality" value={resolution} onChange={setResolution} placeholder="Choose from the live provider catalog" />
        </div>
        <MultiSelectField label="Cast / character identity" value={characterIds} onChange={setCharacterIds} options={data.characters.map((item) => ({value:item.id,label:item.name}))} help="Only selected character dossiers enter this handoff." />
        <MultiSelectField label="Source references" value={referenceAssetIds} onChange={setReferenceAssetIds} options={data.assets.filter((item) => ["Image","Audio","Video","File"].includes(item.kind)).map((item) => ({value:item.id,label:item.name+" · "+item.kind+(item.kind === "Image" ? " · "+resolveImageApprovalStatus(item) : "")}))} help="Reference assets are local provenance records. They must be uploaded to Higgsfield separately before they can be used there." />
        <Field label="Creative / production prompt" value={prompt} onChange={setPrompt} textarea rows={6} placeholder={"Describe the image, shot, composition, camera movement, acting, score, voice performance, soundscape or 3D asset…"} required />
        <Field label="Continuity contract" value={continuity} onChange={setContinuity} textarea rows={3} />
        <Field label="Negative constraints" value={negative} onChange={setNegative} textarea rows={2} placeholder="What must not change or appear?" />
        <div className="section-heading"><div><h2>Provider evaluation</h2></div></div>
        <Field label="Selection priority" value={routePriority} onChange={setRoutePriority} select options={[{value:"quality",label:"Highest measured quality"},{value:"cost",label:"Lowest total USD quote"},{value:"latency",label:"Lowest measured latency"}]} />
        <Field label="Comparable candidate evidence (optional JSON)" value={candidateEvidence} onChange={setCandidateEvidence} textarea rows={7} placeholder="Compile once to obtain the request-bound evidence template." />
        <p>Supply current model capabilities, normalized USD quotes and comparable benchmark results. Do not enter credentials or private signed links. Empty evidence produces no recommendation.</p>
        <div className="engine-actions"><button className="button-primary" onClick={compile}>✧ Compile brief and review</button><span>Local compilation only; does not spend credits.</span></div>
        {notice && <div className="inline-notice" role="status">{notice}</div>}
      </section>
      <aside className="engine-side">
        <div className="section-heading"><div><span className="eyebrow">02 / EXECUTION ROUTE</span><h2>Handoff protocol</h2></div></div>
        <ol className="engine-steps"><li><b>Compile here</b><span>Package story, cast, panel, references and continuity.</span></li><li><b>Open Higgsfield</b><span>Use the connected Higgsfield workspace in ChatGPT and select the live model for this task.</span></li><li><b>Upload references</b><span>Upload the chosen source files and bind provider media IDs. Local IDs do not transfer automatically.</span></li><li><b>Review the quote</b><span>Confirm model, settings and credit cost before submitting any paid job.</span></li><li><b>Import the result</b><span>Bring completed media back into this Studio's Asset Library, link it to the episode/panel and run review gates.</span></li></ol>
        <div className="engine-boundary"><b>Connection boundary</b><p>The ChatGPT Higgsfield connector is available here, but a private connector cannot be called directly by this browser app. This desk creates an auditable provider handoff rather than pretending to run a render from the Studio.</p></div>
        {brief?.routeReview && <div className="engine-compiled">
          <h3>Provider review</h3>
          <b>{brief.routeReview.recommendation ? brief.routeReview.recommendation.provider + " · " + brief.routeReview.recommendation.model : brief.routeReview.status === "blocked" ? "Review blocked" : "Awaiting comparable evidence"}</b>
          <p>Recommendation only. Operator-provided evidence is not independently verified. Higgsfield remains the current handoff; no provider switch or render is authorized.</p>
          {brief.routeReview.blockers.map(reason => <p key={reason}>{reason}</p>)}
          {brief.routeReview.candidates.map((candidate,i) => <div key={i}><b>{candidate.provider || "Unnamed provider"} · {candidate.model || "Unspecified model"}</b><p>{candidate.eligible ? "Comparable · $" + (candidate.quote.totalUsdCents / 100).toFixed(2) + " · Quality " + candidate.benchmark.qualityScore + "/100 · " + candidate.benchmark.p50LatencyMs + " ms p50" : candidate.reasons.join(" ")}</p></div>)}
          <button className="button-secondary" onClick={() => downloadText(JSON.stringify(evidenceTemplate(brief),null,2), "cinemaswarm-provider-evidence-template.json", "application/json")}>Download evidence template</button>
        </div>}
        {brief && <div className="engine-compiled"><span className="eyebrow">03 / COMPILED</span><b>{selectedTask?.label} · {brief.outputType.toUpperCase()}</b><p>{brief.episode?.title || "Unassigned episode"}{brief.panel ? " · "+brief.panel.title : ""}</p><div className="engine-compiled-meta"><span>{brief.characters.length} cast</span><span>{brief.references.length} refs</span><span>{brief.constraints.aspectRatio}</span></div><div className="engine-actions vertical"><button className="button-primary" disabled={Boolean(brief.routeReview?.blockers.length)} onClick={copyHandoff}>Copy Higgsfield handoff</button><button className="button-secondary" onClick={downloadBrief}>Download JSON brief</button></div></div>}
      </aside>
    </div>
  </>;
}

function AssetLibrary({ data, urls, characters, search, setSearch, filter, setFilter, onImport, onDelete, onSave, activeWorld }) {
  const inputRef = React.useRef(null);
  const assets = data.assets.filter((asset) => {
    const text = [asset.name, asset.kind, asset.source, ...(asset.tags || [])].join(" ").toLowerCase();
    return text.includes(search.toLowerCase()) && (filter === "All" || asset.kind === filter);
  }).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  const images = data.assets.filter((asset) => asset.kind === "Image");
  const approved = images.filter((asset) => resolveImageApprovalStatus(asset) === "Approved").length;
  const pending = images.filter((asset) => resolveImageApprovalStatus(asset) === "Pending review").length;
  const needsRevision = images.filter((asset) => resolveImageApprovalStatus(asset) === "Needs revision").length;
  const rejected = images.filter((asset) => resolveImageApprovalStatus(asset) === "Rejected").length;
  return <>
    <PageHeader eyebrow={"WORLD / " + (activeWorld?.displayTitle || activeWorld?.name || "STORY ESTATE") + " / MEDIA"} title="Asset library" description="Register source media for this story estate, then assign and approve individual images before they become production references." actions={<><button className="button-secondary" onClick={() => downloadText(JSON.stringify(data.assets.map(({ blob, ...meta }) => ({ ...meta, binaryIncluded: false })), null, 2), "cinemaswarm-assets.json", "application/json")}>⇩ Export registry</button><button className="button-primary" onClick={() => inputRef.current?.click()}>＋ Import media</button></>} />
    <input ref={inputRef} type="file" multiple accept="image/*,audio/*,video/*,.pdf,.txt,.zip,application/zip" hidden onChange={(e) => { onImport(e.target.files); e.target.value = ""; }} />
    <div className="asset-toolbar"><input className="search-input" placeholder="Search by name, type, or source…" value={search} onChange={(e) => setSearch(e.target.value)} /><select className="select-control" value={filter} onChange={(e) => setFilter(e.target.value)}><option>All</option><option>Image</option><option>Audio</option><option>Video</option><option>File</option></select><span className="asset-count">{assets.length} / {data.assets.length} ASSETS</span></div>
    <div className="image-approval-summary" aria-label="Image approval totals">
      <div><b>{images.length}</b><span>IMAGES</span></div>
      <div><b>{approved}</b><span>APPROVED</span></div>
      <div><b>{pending}</b><span>PENDING</span></div>
      <div><b>{needsRevision}</b><span>REVISION</span></div>
      <div><b>{rejected}</b><span>REJECTED</span></div>
    </div>
    {assets.length ? <div className="asset-grid">{assets.map((asset) => <AssetCard key={asset.id} asset={asset} preview={urls[asset.id]} episodes={data.episodes} panels={data.panels} characters={characters} allAssets={data.assets} onSave={onSave} onDelete={() => onDelete("assets", asset.id)} />)}</div> : <EmptyState title={data.assets.length ? "No matching assets" : "The library is ready for media"} body="Import image, video, audio, or reference files. Each image gets its own approval decision and audit trail." action="Import media" onClick={() => inputRef.current?.click()} />}
    <div className="storage-note"><span className="green-dot" /><div><b>Local-first media storage</b><p>Files, assignments, approvals, notes, and approval history are retained in this browser's IndexedDB store and included in full workspace backups. They are not yet synchronized across devices or collaborators.</p></div></div>
  </>;
}

const IMAGE_ASSET_ROLES = [
  "Storyboard frame", "Character reference", "Turnaround study",
  "Wardrobe reference", "Environment reference", "Prop reference", "Other"
];
const IMAGE_APPROVAL_STATUSES = ["Pending review", "Approved", "Needs revision", "Rejected"];

function resolveImageApprovalStatus(asset) {
  if (IMAGE_APPROVAL_STATUSES.includes(asset?.imageApprovalStatus)) return asset.imageApprovalStatus;
  return asset?.approvalStatus === "APPROVED PRIMARY CASTING IDENTITY" ? "Approved" : "Pending review";
}

function AssetCard({ asset, preview, episodes, panels, characters, allAssets, onSave, onDelete }) {
  const linkedPanels = panels.filter((panel) => !asset.episodeId || panel.episodeId === asset.episodeId);
  const referenceAssets = allAssets.filter((item) => item.id !== asset.id);
  const isImage = asset.kind === "Image";
  const approvalStatus = isImage ? resolveImageApprovalStatus(asset) : "";
  const [decision, setDecision] = useState(approvalStatus || "Pending review");
  const [decisionNotes, setDecisionNotes] = useState(asset.imageApprovalNotes || "");
  const [savingDecision, setSavingDecision] = useState(false);
  const [savingCharacter, setSavingCharacter] = useState(false);
  const [characterNotice, setCharacterNotice] = useState("");
  useEffect(() => {
    setDecision(resolveImageApprovalStatus(asset));
    setDecisionNotes(asset.imageApprovalNotes || "");
  }, [asset.imageApprovalStatus, asset.approvalStatus, asset.imageApprovalNotes]);
  const approvalHistory = [...(asset.imageApprovalHistory || [])].reverse();

  async function recordImageDecision() {
    const at = stamp();
    const nextHistory = [...(asset.imageApprovalHistory || []), {
      id: uid("image-approval"),
      from: approvalStatus,
      to: decision,
      at,
      reviewer: "Creator",
      notes: decisionNotes.trim()
    }];
    setSavingDecision(true);
    const saved = await onSave("assets", {
      ...asset,
      imageApprovalStatus: decision,
      imageApprovalNotes: decisionNotes.trim(),
      imageApprovalHistory: nextHistory,
      imageApprovalUpdatedAt: at,
      approvedAt: decision === "Approved" ? (asset.approvedAt || at) : null
    }, "Image approval decision recorded");
    setSavingDecision(false);
    if (saved) setDecisionNotes(decisionNotes.trim());
  }

  async function linkCharacter(nextCharacterId) {
    const previousCharacterId = asset.characterId || "";
    setSavingCharacter(true);
    setCharacterNotice("");
    const saved = await onSave("assets", {
      ...asset,
      characterId: nextCharacterId || "",
      updatedAt: stamp()
    }, "Image character link saved");
    if (!saved) {
      setSavingCharacter(false);
      return;
    }
    if (previousCharacterId && previousCharacterId !== nextCharacterId) {
      const previous = characters.find((item) => item.id === previousCharacterId);
      if (previous) {
        const stillLinked = allAssets.some((item) => item.id !== asset.id && item.characterId === previousCharacterId);
        const referenceAssetIds = (previous.referenceAssetIds || []).filter((id) => id !== asset.id);
        if (stillLinked) {
          const otherLinks = allAssets.filter((item) => item.id !== asset.id && item.characterId === previousCharacterId).map((item) => item.id);
          for (const id of otherLinks) if (!referenceAssetIds.includes(id)) referenceAssetIds.push(id);
        }
        await onSave("characters", { ...previous, referenceAssetIds, updatedAt: stamp() }, "Previous character reference link updated");
      }
    }
    if (nextCharacterId) {
      const nextCharacter = characters.find((item) => item.id === nextCharacterId);
      if (nextCharacter) {
        const referenceAssetIds = Array.from(new Set([...(nextCharacter.referenceAssetIds || []), asset.id]));
        await onSave("characters", { ...nextCharacter, referenceAssetIds, updatedAt: stamp() }, "Character reference link updated");
      }
    }
    setCharacterNotice("Character reference link saved");
    setSavingCharacter(false);
  }

  return <article className="asset-card">
    <div className={"asset-preview " + asset.kind.toLowerCase()}>
      {asset.kind === "Image" && preview ? <img src={preview} alt={asset.name} /> : asset.kind === "Video" && preview ? <video src={preview} controls /> : <span className="file-glyph">{asset.kind === "Audio" ? "♫" : asset.kind === "Video" ? "▷" : "▤"}</span>}
      <span className="asset-kind">{asset.kind}</span>
      {isImage && <span className={"image-approval-badge " + approvalStatus.toLowerCase().replaceAll(" ", "-")}>{approvalStatus.toUpperCase()}</span>}
    </div>
    <div className="asset-card-body">
      <h3 title={asset.name}>{asset.name}</h3><p>{formatBytes(asset.size)} · {asset.mime || "Unknown type"}</p>
      <div className="asset-link-fields">
        <label><span>EPISODE</span><select value={asset.episodeId || ""} onChange={(e) => onSave("assets", { ...asset, episodeId: e.target.value, panelId: "" }, "Asset episode link saved")}><option value="">Unassigned</option>{episodes.map((episode) => <option key={episode.id} value={episode.id}>{String(episode.number).padStart(2, "0")} · {episode.title}</option>)}</select></label>
        <label><span>PANEL</span><select value={asset.panelId || ""} onChange={(e) => onSave("assets", { ...asset, panelId: e.target.value }, "Asset panel link saved")}><option value="">Unassigned</option>{linkedPanels.map((panel) => <option key={panel.id} value={panel.id}>P{String(panel.number).padStart(3, "0")} · {panel.title}</option>)}</select></label>
        {isImage && <label><span>CHARACTER REFERENCE</span><select disabled={savingCharacter} value={asset.characterId || ""} onChange={(e) => linkCharacter(e.target.value)}><option value="">Not character-linked</option>{characters.map((character) => <option key={character.id} value={character.id}>{character.name}</option>)}</select></label>}
        <label className="asset-reference-select"><span>DERIVED FROM / REFERENCES</span><select multiple value={asset.referenceAssetIds || []} onChange={(e) => onSave("assets", { ...asset, referenceAssetIds: Array.from(e.target.selectedOptions, (option) => option.value) }, "Asset provenance links saved")}>{referenceAssets.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
      </div>
      {isImage && <section className="image-approval-panel" aria-label={"Image approval for " + asset.name}>
        <div className="image-approval-heading"><div><span>IMAGE-LEVEL REVIEW</span><b>Approval decision</b></div><span className={"status-label " + (approvalStatus === "Approved" ? "status-approved" : approvalStatus === "Rejected" ? "status-rejected" : approvalStatus === "Needs revision" ? "status-revision" : "status-pending")}>{approvalStatus}</span></div>
        <label className="image-approval-field"><span>ASSET ROLE</span><select value={asset.assetRole || "Storyboard frame"} onChange={(e) => onSave("assets", { ...asset, assetRole: e.target.value, updatedAt: stamp() }, "Image role saved")}>{IMAGE_ASSET_ROLES.map((role) => <option key={role}>{role}</option>)}</select></label>
        <label className="image-approval-field"><span>DECISION</span><select value={decision} onChange={(e) => setDecision(e.target.value)}>{IMAGE_APPROVAL_STATUSES.map((status) => <option key={status}>{status}</option>)}</select></label>
        <label className="image-approval-field"><span>REVIEW NOTES / EVIDENCE</span><textarea rows="2" value={decisionNotes} onChange={(e) => setDecisionNotes(e.target.value)} placeholder="What was approved, or what needs changing?" /></label>
        <div className="image-approval-actions"><span>{asset.approvedAt ? "Last approved " + prettyDate(asset.approvedAt) : (asset.imageApprovalUpdatedAt ? "Decision updated " + prettyDate(asset.imageApprovalUpdatedAt) : "No image decision recorded")}</span><button className="button-primary" disabled={savingDecision || (decision === approvalStatus && decisionNotes.trim() === (asset.imageApprovalNotes || "") && Boolean(asset.imageApprovalHistory?.length))} onClick={recordImageDecision}>{savingDecision ? "Saving…" : "Record decision"}</button></div>
        <details className="image-approval-history"><summary>Decision history ({(asset.imageApprovalHistory || []).length})</summary>
          {approvalHistory.length ? <ol>{approvalHistory.map((entry) => <li key={entry.id || entry.at}><b>{entry.to}</b><span>{entry.reviewer || "Creator"} · {prettyDate(entry.at)}</span>{entry.notes && <p>{entry.notes}</p>}</li>)}</ol> : <p>No approval decisions have been recorded for this image.</p>}
        </details>
        {characterNotice && <small className="inline-notice">{characterNotice}</small>}
      </section>}
      <div className="asset-card-foot"><span>{asset.status || "Registered"}</span><button className="subtle-danger" onClick={onDelete}>Remove</button></div>
    </div>
  </article>;
}

function SoundStudio({ data, urls, onCreate, onSave, onDelete, onImport, activeWorld }) {
  const audioAssets = data.assets.filter((asset) => asset.kind === "Audio");
  const [episodeId, setEpisodeId] = useState(data.episodes[0]?.id || "");
  useEffect(() => {
    if (!data.episodes.some((episode) => episode.id === episodeId)) setEpisodeId(data.episodes[0]?.id || "");
  }, [data.episodes, episodeId]);
  const activeEpisode = data.episodes.find((episode) => episode.id === episodeId);
  const episodeCues = data.cues.filter((cue) => !episodeId || cue.episodeId === episodeId);
  const duration = Math.max(runtimeCeilingSeconds(activeEpisode?.targetRuntime), ...episodeCues.map((cue) => Number(cue.startSeconds || 0) + Number(cue.durationSeconds || 60)));
  function exportCueSheet() {
    const rows = [...episodeCues].sort((a, b) => Number(a.startSeconds || 0) - Number(b.startSeconds || 0));
    downloadText(JSON.stringify({
      format: "cinemaswarm-sound-cue-sheet",
      version: 1,
      exportedAt: stamp(),
      episodeId,
      episodeTitle: activeEpisode?.title || "All episodes",
      note: "This is an editorial cue arrangement, not a rendered mix.",
      timelineSeconds: duration,
      cues: rows.map((cue) => ({
        id: cue.id, title: cue.title, category: cue.category,
        episodeId: cue.episodeId, panelId: cue.panelId,
        startSeconds: Number(cue.startSeconds || 0),
        durationSeconds: Number(cue.durationSeconds || 60),
        gainDb: Number(cue.gainDb ?? -18),
        fadeInSeconds: Number(cue.fadeInSeconds || 0),
        fadeOutSeconds: Number(cue.fadeOutSeconds || 0),
        loop: Boolean(cue.loop),
        duckUnderDialogue: Boolean(cue.duckUnderDialogue),
        assetId: cue.assetId || null,
        notes: cue.notes || ""
      }))
    }, null, 2), "cinemaswarm-sound-cue-sheet.json", "application/json");
  }
  return <>
    <PageHeader eyebrow={"WORLD / " + (activeWorld?.displayTitle || activeWorld?.name || "STORY ESTATE") + " / AUDIO"} title="Sound studio" description="Arrange this world’s ambience, score, dialogue, foley, and transitions against a shared episode timeline." actions={<><label className="button-secondary file-button">Import audio<input type="file" accept="audio/*" multiple hidden onChange={(e) => { onImport(e.target.files); e.target.value = ""; }} /></label><button className="button-secondary" onClick={exportCueSheet}>⇩ Export cue sheet</button><button className="button-primary" onClick={() => onCreate("cue")}>＋ Add sound cue</button></>} />
    <div className="sound-principle"><span className="sound-wave">♫</span><div><b>Music is a continuous story layer</b><p>Preview an episode's imported clips in sequence with cue timing, gain, fades, looping, and dialogue ducking. This is a local audition mix, not a final mastered soundtrack.</p></div></div>
    <SoundPreview cues={episodeId ? episodeCues : []} assets={audioAssets} enabled={Boolean(episodeId)} />
    <div className="sound-summary"><Metric label="CUES" value={episodeCues.length} note="Timed cues in this episode" /><Metric label="AUDIO FILES" value={audioAssets.length} note="Imported source media" /><Metric label="LINKED CUES" value={data.cues.filter((cue) => cue.assetId).length} note="Cues with an audio asset" /></div>
    <section className="timeline-section"><div className="timeline-heading"><div><span className="eyebrow">SEQUENCE ARRANGEMENT</span><h2>Episode sound timeline</h2></div><div className="timeline-controls"><select className="select-control" value={episodeId} onChange={(e) => setEpisodeId(e.target.value)}><option value="">All episodes</option>{data.episodes.map((episode) => <option key={episode.id} value={episode.id}>E{String(episode.number).padStart(2, "0")} · {episode.title}</option>)}</select><span className="timeline-length">{formatClock(duration)} view</span></div></div><SoundTimeline cues={episodeCues} duration={duration} onEdit={(cue) => onCreate("cue", cue)} /></section>
    {episodeCues.length ? <div className="cue-list">{episodeCues.map((cue) => {
      const asset = audioAssets.find((item) => item.id === cue.assetId);
      const episode = data.episodes.find((item) => item.id === cue.episodeId);
      const panel = data.panels.find((item) => item.id === cue.panelId);
      return <article className="cue-card" key={cue.id}><div className="cue-symbol">{cue.category === "Score" ? "♫" : cue.category === "Dialogue" ? "◌" : "≈"}</div><div className="cue-main"><div className="card-kicker">{cue.category} / {episode?.title || "Unassigned episode"}{panel ? " / P" + String(panel.number).padStart(3, "0") : ""}</div><h3>{cue.title}</h3><div className="cue-timing">{formatClock(Number(cue.startSeconds || 0))} start · {formatClock(Number(cue.durationSeconds || 60))} duration · {Number(cue.gainDb ?? -18)} dB{cue.loop ? " · loop" : ""}{cue.duckUnderDialogue ? " · dialogue ducking" : ""}</div><p>{cue.notes}</p>{asset && urls[asset.id] && <audio controls src={urls[asset.id]} />}{!asset && <span className="cue-unlinked">No audio file linked · brief only</span>}</div><div className="cue-actions"><span className="status-label">{cue.status}</span><button className="button-secondary" onClick={() => onCreate("cue", cue)}>Edit cue</button><button className="subtle-danger" onClick={() => onDelete("cues", cue.id)}>Delete</button></div></article>;
    })}</div> : <EmptyState title="No sound cues yet" body="Create an ambience, score, dialogue, or transition cue and connect it to a panel." action="Add sound cue" onClick={() => onCreate("cue")} />}
    {!audioAssets.length && <div className="inline-notice">No audio files are registered yet. Import audio to attach playable source media to a cue.</div>}
  </>;
}


function SoundPreview({ cues, assets, enabled }) {
  const [playing, setPlaying] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const playback = useRef({ context: null, sources: [] });
  const playable = cues.filter((cue) => assets.some((asset) => asset.id === cue.assetId && asset.blob instanceof Blob));
  const cueSignature = cues.map((cue) => [cue.id, cue.updatedAt || "", cue.startSeconds || 0, cue.durationSeconds || 0, cue.assetId || ""].join(":")).join("|");

  async function stopPlayback(showMessage = false) {
    const active = playback.current;
    playback.current = { context: null, sources: [] };
    for (const source of active.sources) {
      try { source.stop(); } catch {}
    }
    if (active.context && active.context.state !== "closed") {
      try { await active.context.close(); } catch {}
    }
    setPlaying(false);
    if (showMessage) setMessage("Local soundtrack preview stopped.");
  }

  useEffect(() => () => {
    const active = playback.current;
    for (const source of active.sources) {
      try { source.stop(); } catch {}
    }
    if (active.context && active.context.state !== "closed") active.context.close().catch(() => {});
  }, []);

  useEffect(() => {
    stopPlayback();
  }, [enabled, cueSignature]);

  async function startPlayback() {
    if (!enabled) {
      setMessage("Choose one episode to preview its soundtrack timeline.");
      return;
    }
    if (!playable.length) {
      setMessage("No cue has an imported audio file attached yet. Attach an audio asset to a cue to audition the arrangement.");
      return;
    }
    await stopPlayback();
    setMessage("");
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      setMessage("This browser does not support local multi-track audio preview.");
      return;
    }
    setBusy(true);
    const context = new AudioContextClass();
    playback.current = { context, sources: [] };
    try {
      await context.resume();
      const decoded = [];
      for (const cue of playable) {
        const asset = assets.find((item) => item.id === cue.assetId);
        try {
          const bytes = await asset.blob.arrayBuffer();
          decoded.push({ cue, buffer: await context.decodeAudioData(bytes), asset });
        } catch (error) {
          setMessage((current) => current || ("Could not decode " + asset.name + ": " + (error.message || "unsupported audio format")));
        }
      }
      if (!decoded.length) throw new Error("None of the linked audio files could be decoded by this browser.");

      const intervals = cues
        .filter((cue) => String(cue.category).toLowerCase() === "dialogue")
        .map((cue) => ({
          start: Math.max(0, Number(cue.startSeconds || 0)),
          end: Math.max(0, Number(cue.startSeconds || 0)) + Math.max(0.1, Number(cue.durationSeconds || 60))
        }))
        .sort((a, b) => a.start - b.start);
      const dialogueWindows = [];
      for (const interval of intervals) {
        const previous = dialogueWindows[dialogueWindows.length - 1];
        if (previous && interval.start <= previous.end) previous.end = Math.max(previous.end, interval.end);
        else dialogueWindows.push({ ...interval });
      }

      const timelineStart = context.currentTime + 0.2;
      const sources = [];
      for (const item of decoded) {
        const cue = item.cue;
        const offset = Math.max(0, Number(cue.startSeconds || 0));
        const durationSeconds = Math.max(0.1, Number(cue.durationSeconds || 60));
        const endOffset = offset + durationSeconds;
        const startAt = timelineStart + offset;
        const endAt = timelineStart + endOffset;
        const amplitude = Math.pow(10, Number(cue.gainDb ?? -18) / 20);
        const fadeIn = Math.min(durationSeconds, Math.max(0, Number(cue.fadeInSeconds || 0)));
        const fadeOut = Math.min(durationSeconds, Math.max(0, Number(cue.fadeOutSeconds || 0)));

        const source = context.createBufferSource();
        const envelope = context.createGain();
        const duck = context.createGain();
        source.buffer = item.buffer;
        source.loop = Boolean(cue.loop);
        source.connect(envelope);
        envelope.connect(duck);
        duck.connect(context.destination);

        envelope.gain.setValueAtTime(fadeIn > 0 ? 0 : amplitude, startAt);
        if (fadeIn > 0) envelope.gain.linearRampToValueAtTime(amplitude, startAt + fadeIn);
        if (fadeOut > 0) {
          const fadeOutAt = Math.max(startAt, endAt - fadeOut);
          envelope.gain.setValueAtTime(amplitude, fadeOutAt);
          envelope.gain.linearRampToValueAtTime(0, endAt);
        } else {
          envelope.gain.setValueAtTime(0, endAt);
        }

        duck.gain.setValueAtTime(1, startAt);
        if (cue.duckUnderDialogue && String(cue.category).toLowerCase() !== "dialogue") {
          for (const window of dialogueWindows) {
            const overlapStart = Math.max(offset, window.start);
            const overlapEnd = Math.min(endOffset, window.end);
            if (overlapEnd <= overlapStart) continue;
            const attackAt = timelineStart + overlapStart;
            const releaseAt = timelineStart + overlapEnd;
            const attack = Math.min(0.12, (overlapEnd - overlapStart) / 3);
            const release = Math.min(0.16, (overlapEnd - overlapStart) / 3);
            duck.gain.setValueAtTime(1, attackAt);
            duck.gain.linearRampToValueAtTime(0.28, attackAt + attack);
            duck.gain.setValueAtTime(0.28, Math.max(attackAt + attack, releaseAt - release));
            duck.gain.linearRampToValueAtTime(1, releaseAt);
          }
        }

        source.start(startAt);
        source.stop(endAt);
        sources.push(source);
      }
      playback.current.sources = sources;
      for (const source of sources) {
        source.onended = () => {
          const active = playback.current;
          if (active.context !== context) return;
          active.sources = active.sources.filter((candidate) => candidate !== source);
          if (active.sources.length === 0) {
            playback.current = { context: null, sources: [] };
            context.close().catch(() => {});
            setPlaying(false);
            setMessage("Local soundtrack preview finished.");
          }
        };
      }
      setPlaying(true);
      if (decoded.length !== playable.length) setMessage((current) => current || (playable.length - decoded.length) + " linked audio file(s) could not be decoded and were skipped.");
      else setMessage("Previewing this episode's local soundtrack arrangement.");
    } catch (error) {
      await stopPlayback();
      setMessage(error.message || "The local soundtrack preview could not start.");
    } finally {
      setBusy(false);
    }
  }

  return <div className="sound-preview-control">
    <button className={playing ? "button-secondary" : "button-primary"} disabled={busy || (!enabled && !playing)} onClick={() => playing ? stopPlayback(true) : startPlayback()}>
      {busy ? "Preparing audio…" : playing ? "■ Stop soundtrack preview" : "▶ Play episode soundtrack"}
    </button>
    {message && <span role="status">{message}</span>}
  </div>;
}

function SoundTimeline({ cues, duration, onEdit }) {
  const categories = ["Ambience", "Score", "Dialogue", "Foley", "Transition"];
  const marks = Array.from({ length: 9 }, (_, index) => index / 8 * duration);
  return <div className="sound-timeline">
    <div className="timeline-ruler"><div className="timeline-track-name">TRACK</div><div className="timeline-track-area">{marks.map((mark) => <span key={mark}>{formatClock(mark)}</span>)}</div></div>
    {categories.map((category) => {
      const trackCues = cues.filter((cue) => cue.category === category).sort((a, b) => Number(a.startSeconds || 0) - Number(b.startSeconds || 0));
      return <div className="timeline-track" key={category}><div className="timeline-track-name">{category}</div><div className="timeline-track-area">{trackCues.map((cue) => {
        const start = Math.max(0, Number(cue.startSeconds || 0));
        const span = Math.max(1, Number(cue.durationSeconds || 60));
        return <button key={cue.id} className={"timeline-cue " + category.toLowerCase()} title={cue.title + " · " + formatClock(start) + " to " + formatClock(start + span)} style={{ left: (start / duration * 100) + "%", width: Math.max(2, span / duration * 100) + "%" }} onClick={() => onEdit(cue)}>{cue.title}</button>;
      })}</div></div>;
    })}
  </div>;
}

function AgentRegistry({ data, onSave }) {
  const agents = [...(data.agents || [])].sort((a, b) => a.name.localeCompare(b.name));
  const [pendingStates, setPendingStates] = useState({});
  useEffect(() => setPendingStates({}), [agents.map((agent) => agent.id + ":" + agent.lifecycleState).join("|")]);
  const active = agents.filter((agent) => agent.lifecycleState === "active").length;
  const gestating = agents.filter((agent) => agent.lifecycleState === "gestating").length;
  const runtimeBound = agents.filter((agent) => agent.runtimeBindingStatus === "connected").length;
  const permissionLabel = (id) => AGENT_GOVERNANCE_V1.permissionTiers.find((item) => item.id === id)?.label || id;
  const autonomyLabel = (id) => AGENT_GOVERNANCE_V1.autonomyLevels.find((item) => item.id === id)?.label || id;

  function saveLifecycle(agent) {
    const nextState = pendingStates[agent.id] || agent.lifecycleState;
    if (nextState === agent.lifecycleState || !canTransitionAgentLifecycle(agent.lifecycleState, nextState)) return;
    const now = stamp();
    const updated = {
      ...agent,
      lifecycleState: nextState,
      lifecycleHistory: [...(agent.lifecycleHistory || []), {
        from: agent.lifecycleState,
        to: nextState,
        changedAt: now,
        changedBy: "workspace-owner"
      }],
      updatedAt: now
    };
    onSave("agents", updated, "Agent lifecycle updated");
    setPendingStates((current) => ({ ...current, [agent.id]: agent.lifecycleState }));
  }

  return <>
    <PageHeader eyebrow="SYSTEM / AGENT GOVERNANCE" title="Agent registry" description="Every agent has a lifecycle, an autonomy ceiling, an explicit permission tier and a bounded jurisdiction. Roles can change by context; authority does not silently expand." />
    <div className="review-summary">
      <Metric label="REGISTERED AGENTS" value={agents.length} note={"Governance policy v" + AGENT_GOVERNANCE_V1.version} />
      <Metric label="ACTIVE PROFILES" value={active} note="Eligible for policy evaluation" />
      <Metric label="GESTATING" value={gestating} note="Not eligible to act" />
      <Metric label="RUNTIME BOUND" value={runtimeBound} note="Connected execution runtimes" />
    </div>
    <div className="agent-governance-banner">
      <div><b>Policy boundary</b><p>Profiles and the authorization evaluator are registered locally. Runtime binding is not connected yet, so this page does not claim that these agents are already executing tasks. External actions, spending, publication, deletion, canon locks and permission changes remain human-gated.</p></div>
      <span className="agent-policy-version">POLICY {AGENT_GOVERNANCE_V1.version}</span>
    </div>
    <div className="agent-registry-grid">
      {agents.map((agent) => {
        const validation = validateAgentProfile(agent);
        const selectedState = pendingStates[agent.id] || agent.lifecycleState;
        const canSave = selectedState !== agent.lifecycleState && canTransitionAgentLifecycle(agent.lifecycleState, selectedState);
        const lifecycleOptions = AGENT_GOVERNANCE_V1.lifecycleStates.filter((state) => state === agent.lifecycleState || canTransitionAgentLifecycle(agent.lifecycleState, state));
        const allowedDomains = agent.jurisdiction?.allowedDomains || [];
        const blockedDomains = agent.jurisdiction?.blockedDomains || [];
        return <article className="agent-registry-card" key={agent.id}>
          <div className="agent-card-head">
            <div><span className="card-kicker">{String(agent.kind || "agent").replaceAll("-", " ").toUpperCase()}</span><h3>{agent.name}</h3><p>{agent.primaryRole}</p></div>
            <span className={"status-label agent-lifecycle " + agent.lifecycleState}>{agent.lifecycleState}</span>
          </div>
          <div className="agent-chip-row">
            <span className={"agent-chip " + (agent.visibility === "private" ? "private" : "internal")}>{agent.visibility === "private" ? "Private · excluded from public output" : "Internal profile"}</span>
            <span className="agent-chip">{agent.runtimeBindingStatus || "runtime-not-bound"}</span>
          </div>
          <div className="agent-detail-grid">
            <div><small>ROLES</small><strong>{(agent.roles || []).map((role) => role.id + (role.primary ? " · primary" : " · contextual")).join(", ")}</strong></div>
            <div><small>JURISDICTION</small><strong>{allowedDomains.join(", ") || "None assigned"}</strong></div>
            <div><small>AUTONOMY</small><strong>{autonomyLabel(agent.autonomyLevel)}</strong></div>
            <div><small>PERMISSION</small><strong>{permissionLabel(agent.permissionTier)}</strong></div>
          </div>
          <div className="agent-capability-block"><small>CAPABILITIES</small><div>{(agent.capabilities || []).map((capability) => <span key={capability}>{capability.replaceAll("_", " ")}</span>)}</div></div>
          <div className="agent-guardrail-block">
            <div><small>BLOCKED DOMAINS</small><p>{blockedDomains.length ? blockedDomains.join(" · ") : "None declared"}</p></div>
            <div><small>HUMAN APPROVAL GATES</small><p>{(agent.approvalGates || []).map((gate) => gate.replaceAll("_", " ")).join(" · ") || "None declared"}</p></div>
          </div>
          <div className="agent-lifecycle-form">
            <label>Lifecycle state<select value={selectedState} onChange={(event) => setPendingStates((current) => ({ ...current, [agent.id]: event.target.value }))}>{lifecycleOptions.map((state) => <option value={state} key={state}>{state}</option>)}</select></label>
            <button className="button-secondary" disabled={!canSave} onClick={() => saveLifecycle(agent)}>Save lifecycle</button>
          </div>
          {agent.notes && <p className="agent-notes">{agent.notes}</p>}
          <div className={"agent-validation " + (validation.valid ? "valid" : "invalid")}>{validation.valid ? "Profile invariants valid" : "Profile invalid: " + validation.errors.join(", ")}</div>
        </article>;
      })}
    </div>
    <div className="governance-footnote"><b>Authority is not personality</b><p>A contextual role never grants new permissions. The policy evaluator blocks inactive agents, unknown domains, ungranted capabilities and permission escalation. The cloud adapter can sync project-scoped profiles, while local backup remains the source-preserving path.</p></div>
  </>;
}

function ReviewGovernance({ data, onSave, activeWorld }) {
  const panelIds = [...new Set(data.reviews.map((review) => review.panelId))];
  const reviewsByPanel = panelIds.map((id) => ({ panel: data.panels.find((item) => item.id === id), reviews: data.reviews.filter((item) => item.panelId === id) })).filter((group) => group.panel);
  const passed = data.reviews.filter((item) => item.status === "Pass").length;
  const failed = data.reviews.filter((item) => item.status === "Needs changes").length;
  return <>
    <PageHeader eyebrow={"WORLD / " + (activeWorld?.displayTitle || activeWorld?.name || "STORY ESTATE") + " / QUALITY"} title="Review & governance" description="Narrative quality, canon integrity, and visual continuity for this world are separate gates. Each requires its own evidence and explicit decision." />
    <div className="review-summary"><Metric label="REVIEW RECORDS" value={data.reviews.length} note="Across registered panels" /><Metric label="PASSED" value={passed} note="Explicit pass decisions" /><Metric label="NEEDS CHANGES" value={failed} note="Open remediation items" /><Metric label="NOT REVIEWED" value={data.reviews.filter((item) => item.status === "Not reviewed").length} note="No decision recorded" /></div>
    <div className="governance-key"><span><i className="key-pass" /> Pass</span><span><i className="key-fail" /> Needs changes</span><span><i className="key-open" /> Not reviewed</span><span><i className="key-block" /> Blocked</span></div>
    {reviewsByPanel.length ? <div className="review-groups">{reviewsByPanel.map(({ panel, reviews }) => <section className="review-group" key={panel.id}><div className="review-panel-head"><span className="panel-number">{String(panel.number).padStart(3, "0")}</span><div><span className="card-kicker">PANEL {String(panel.number).padStart(3, "0")}</span><h3>{panel.title}</h3></div><span className="status-label">{reviews.length >= 3 && reviews.every((item) => item.status === "Pass") ? "All gates passed" : "Gate review open"}</span></div><div className="review-lanes">{reviews.map((review) => <ReviewLane key={review.id} review={review} onSave={onSave} />)}</div></section>)}</div> : <EmptyState title="No review records" body="Review records are created for a panel when it is first added. Add a panel to open the review gates." action="Go to panel board" onClick={() => window.dispatchEvent(new CustomEvent("cs:navigate", { detail: "Panel Board" }))} />}
    <div className="governance-footnote"><b>Governance boundary</b><p>These are creator-managed review records. The interface does not claim that independent agents, automated validators, or external authentication services have run. Record the reviewer, decision, and notes explicitly.</p></div>
  </>;
}

function ReviewLane({ review, onSave }) {
  const [status, setStatus] = useState(review.status);
  const [notes, setNotes] = useState(review.notes || "");
  useEffect(() => { setStatus(review.status); setNotes(review.notes || ""); }, [review.status, review.notes]);
  return <div className="review-lane"><div className="review-lane-head"><div><span className="review-discipline">{review.discipline}</span><small>{review.reviewer}</small></div><select className={"select-control review-select " + statusClass(status)} value={status} onChange={(e) => setStatus(e.target.value)}><option>Not reviewed</option><option>Pass</option><option>Needs changes</option><option>Blocked</option></select></div><textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Record evidence, continuity observations, or required corrections…" rows="2" /><div className="review-lane-foot"><small>Updated {prettyDate(review.updatedAt)}</small><button className="button-secondary" onClick={() => onSave("reviews", { ...review, status, notes, updatedAt: stamp() }, "Review decision recorded")}>Save decision</button></div></div>;
}

function EditorModal({ modal, data, urls, activeWorldId, onClose, onCommit, onRegenerateAvatar }) {
  const record = modal.record;
  const kind = modal.kind;
  const [form, setForm] = useState(() => getInitialForm(kind, record, data, activeWorldId));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const titles = { world: record ? "Edit world bible" : "Create world", character: record?.id ? "Edit character profile" : "Create character", characterState: record?.id ? "Edit continuity entry" : "Log character state", episode: record ? "Edit episode" : "Create episode", panel: record ? "Edit panel" : "Add panel", cue: record ? "Edit sound cue" : "Add sound cue" };
  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const store = { world: "worlds", character: "characters", characterState: "characterStates", episode: "episodes", panel: "panels", cue: "cues" }[kind];
    const payload = { ...form, id: record?.id || uid(kind), createdAt: record?.createdAt || stamp(), updatedAt: stamp() };
    if (kind === "world") {
      try {
        payload.themes = String(form.themesText || "").split(/\r?\n/).map((item) => item.trim()).filter(Boolean);
        payload.locations = JSON.parse(form.locationsJson || "[]");
        payload.factions = JSON.parse(form.factionsJson || "[]");
        if (![payload.locations, payload.factions].every(Array.isArray)) throw new Error("Locations and factions must each be JSON arrays.");
      } catch (err) {
        setError("Check the structured world data: " + err.message); setBusy(false); return;
      }
      if (payload.seedData?.world) {
        payload.seedData = { ...payload.seedData, world: {
          ...payload.seedData.world, name: payload.name, genre: payload.genre, logline: payload.logline,
          premise: payload.premise, tone: payload.tone, visualStyle: payload.visualStyle,
          historicalAndCulturalFrame: payload.historicalAndCulturalFrame, worldHistory: payload.worldHistory,
          geography: payload.geography, cosmology: payload.cosmology, technologyOrMagic: payload.technologyOrMagic,
          socialSystems: payload.socialSystems, themes: payload.themes, canonRules: String(payload.canonRules || "").split(/\r?\n/).filter(Boolean),
          narrativeEngine: payload.narrativeEngine, keyArtPrompt: payload.keyArtPrompt
        }, locations: payload.locations, factions: payload.factions };
      }
    }
    if (kind === "world" && !record) {
      payload.estateType = "microdrama";
      payload.estateVersion = 1;
      payload.createdFrom = "scratch";
      payload.estateStatus = "initialized";
    }
    if (kind === "cue") {
      payload.startSeconds = Math.max(0, Number(form.startSeconds || 0));
      payload.durationSeconds = Math.max(1, Number(form.durationSeconds || 60));
      payload.gainDb = Math.min(12, Math.max(-60, Number(form.gainDb ?? -18)));
      payload.fadeInSeconds = Math.max(0, Number(form.fadeInSeconds || 0));
      payload.fadeOutSeconds = Math.max(0, Number(form.fadeOutSeconds || 0));
      payload.loop = Boolean(form.loop);
      payload.duckUnderDialogue = Boolean(form.duckUnderDialogue);
    }
    if (kind === "panel" && !record) {
      payload.number = Number(form.number || 1);
      const reviews = ["Narrative", "Canon integrity", "Visual continuity"].map((discipline) => ({
        id: uid("review"), panelId: payload.id, discipline,
        reviewer: discipline + " review", status: "Not reviewed", notes: "", updatedAt: stamp()
      }));
      const ok = await onCommit(store, payload, "Panel added to sequence");
      if (ok) {
        for (const review of reviews) await onCommit("reviews", review, "Review gate initialized");
        onClose();
      } else setError("The panel could not be saved.");
    } else {
      const messages = { world: "World bible saved", character: "Character profile saved", characterState: "Character state logged", episode: "Episode saved", panel: "Panel updated", cue: "Sound cue saved" };
      const ok = await onCommit(store, payload, messages[kind] || "Record saved");
      if (ok) onClose(); else setError("The record could not be saved. Check the local database and try again.");
    }
    setBusy(false);
  }

  return <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><section className="editor-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
    <div className="modal-header"><div><span className="eyebrow">STUDIO REGISTRY</span><h2 id="modal-title">{titles[kind]}</h2></div><button className="icon-button" onClick={onClose} aria-label="Close">×</button></div>
    <form onSubmit={submit}>
      {kind === "world" && <>
        <Field label="World name" value={form.name} onChange={(v) => set("name", v)} required />
        <Field label="Genre / tonal identity" value={form.genre} onChange={(v) => set("genre", v)} />
        <Field label="Logline" value={form.logline} onChange={(v) => set("logline", v)} required textarea rows={2} />
        <Field label="Premise" value={form.premise} onChange={(v) => set("premise", v)} textarea rows={4} />
        <div className="form-grid"><Field label="Tone" value={form.tone} onChange={(v) => set("tone", v)} /><Field label="Visual style" value={form.visualStyle} onChange={(v) => set("visualStyle", v)} /></div>
        <Field label="Themes (one per line)" value={form.themesText} onChange={(v) => set("themesText", v)} textarea rows={3} />
        <Field label="Historical / cultural frame" value={form.historicalAndCulturalFrame} onChange={(v) => set("historicalAndCulturalFrame", v)} textarea rows={3} />
        <Field label="World history" value={form.worldHistory} onChange={(v) => set("worldHistory", v)} textarea rows={4} />
        <Field label="Geography" value={form.geography} onChange={(v) => set("geography", v)} textarea rows={3} />
        <Field label="Cosmology" value={form.cosmology} onChange={(v) => set("cosmology", v)} textarea rows={3} />
        <Field label="Technology / magic rules" value={form.technologyOrMagic} onChange={(v) => set("technologyOrMagic", v)} textarea rows={3} />
        <Field label="Social systems" value={form.socialSystems} onChange={(v) => set("socialSystems", v)} textarea rows={3} />
        <Field label="Narrative engine" value={form.narrativeEngine} onChange={(v) => set("narrativeEngine", v)} textarea rows={3} />
        <Field label="Key art generation prompt" value={form.keyArtPrompt} onChange={(v) => set("keyArtPrompt", v)} textarea rows={4} />
        <Field label="Canon and invariants" value={form.canon} onChange={(v) => set("canon", v)} textarea rows={4} />
        <Field label="Canon guardrails (one per line)" value={form.canonRules || ""} onChange={(v) => set("canonRules", v)} textarea rows={5} />
        <details className="advanced-world-data"><summary>Advanced structured world data · locations and factions</summary>
          <Field label="Locations JSON" value={form.locationsJson} onChange={(v) => set("locationsJson", v)} textarea rows={8} />
          <Field label="Factions JSON" value={form.factionsJson} onChange={(v) => set("factionsJson", v)} textarea rows={6} />
        </details>
        <Field label="Status" value={form.status} onChange={(v) => set("status", v)} select options={["Draft", "Active", "On hold", "Archived"]} />
      </>}
      {kind === "character" && <><Field label="Story estate" value={form.worldId} onChange={(v) => set("worldId", v)} select options={data.worlds.map((w) => ({ value: w.id, label: w.displayTitle || w.name }))} required />{form.avatarAssetId && urls?.[form.avatarAssetId] && <div className="character-avatar-editor"><img src={urls[form.avatarAssetId]} alt={form.name + " generated avatar"} /><span>Generated avatar · pending creator review</span></div>}<Field label="Character name" value={form.name} onChange={(v) => set("name", v)} required placeholder="Name" /><Field label="Avatar generation prompt" value={form.avatarPrompt} onChange={(v) => set("avatarPrompt", v)} textarea rows={4} /><button type="button" className="button-secondary" disabled={busy} onClick={async () => { setBusy(true); setError(""); try { const next = await onRegenerateAvatar(form); setForm(next); } catch (err) { setError(err.message || "Avatar regeneration failed."); } finally { setBusy(false); } }}>↻ Regenerate avatar</button><Field label="Role / story position" value={form.role} onChange={(v) => set("role", v)} placeholder="Occupation, rank, or narrative role" /><Field label="Invariant identity and traits" value={form.identity} onChange={(v) => set("identity", v)} textarea rows={4} placeholder="What remains true across the season?" /><Field label="Biography" value={form.biography} onChange={(v) => set("biography", v)} textarea rows={4} /><Field label="Motivation" value={form.motivation} onChange={(v) => set("motivation", v)} textarea rows={2} /><Field label="Core conflict" value={form.conflict} onChange={(v) => set("conflict", v)} textarea rows={3} /><Field label="Character arc" value={form.characterArc} onChange={(v) => set("characterArc", v)} textarea rows={3} /><Field label="Canonical appearance" value={form.canonicalAppearance} onChange={(v) => set("canonicalAppearance", v)} textarea rows={3} placeholder="Approved visual reference, immutable features, exclusions…" /><Field label="Voice / performance reference" value={form.voice} onChange={(v) => set("voice", v)} textarea rows={2} placeholder="Approved voice ID, delivery, accent, cadence, performance notes…" /><Field label="Abilities / capabilities" value={form.abilities} onChange={(v) => set("abilities", v)} textarea rows={3} placeholder="Established abilities and progression rules…" /><Field label="Relationships" value={form.relationships} onChange={(v) => set("relationships", v)} textarea rows={3} placeholder="Explicit relationships and their state…" /><MultiSelectField label="Canonical reference assets" value={form.referenceAssetIds || []} onChange={(v) => set("referenceAssetIds", v)} options={data.assets.filter((asset) => ["Image", "File"].includes(asset.kind)).map((asset) => ({ value: asset.id, label: asset.name }))} help="Select approved images or reference documents. Keep appearance unset until an approved source is attached." /><div className="form-grid"><Field label="Baseline wardrobe" value={form.baselineWardrobe} onChange={(v) => set("baselineWardrobe", v)} textarea rows={2} placeholder="Not established until approved" /><Field label="Baseline equipment" value={form.baselineEquipment} onChange={(v) => set("baselineEquipment", v)} textarea rows={2} placeholder="Not established until approved" /></div><Field label="Canon notes / reference IDs" value={form.notes} onChange={(v) => set("notes", v)} textarea rows={3} placeholder="Link approved image, voice, or source records by ID…" /><Field label="Status" value={form.status} onChange={(v) => set("status", v)} select options={["Draft", "Active", "On hold", "Archived"]} /></>}
      {kind === "characterState" && <><Field label="Character" value={form.characterId} onChange={(v) => set("characterId", v)} select options={data.characters.map((character) => ({ value: character.id, label: character.name }))} required /><Field label="Episode" value={form.episodeId} onChange={(v) => { set("episodeId", v); set("panelId", ""); }} select options={data.episodes.map((episode) => ({ value: episode.id, label: "E" + String(episode.number).padStart(2, "0") + " · " + episode.title }))} required /><Field label="Panel / scene" value={form.panelId || ""} onChange={(v) => set("panelId", v)} select options={[{ value: "", label: "Episode-level state" }, ...data.panels.filter((panel) => !form.episodeId || panel.episodeId === form.episodeId).map((panel) => ({ value: panel.id, label: "P" + String(panel.number).padStart(3, "0") + " · " + panel.title }))]} /><Field label="Wardrobe / visual state" value={form.wardrobe} onChange={(v) => set("wardrobe", v)} textarea rows={2} placeholder="Current clothing, condition, changes, continuity notes…" /><Field label="Body condition" value={form.bodyCondition} onChange={(v) => set("bodyCondition", v)} textarea rows={2} placeholder="Injuries, fatigue, physical condition, transformation…" /><Field label="Equipment" value={form.equipment} onChange={(v) => set("equipment", v)} textarea rows={2} placeholder="Weapons, tools, armor, worn equipment…" /><Field label="Carried items" value={form.carriedItems} onChange={(v) => set("carriedItems", v)} textarea rows={2} placeholder="Items currently held or carried…" /><Field label="State change / continuity notes" value={form.changeNotes} onChange={(v) => set("changeNotes", v)} textarea rows={3} placeholder="What changed from the prior logged state? Cite the story beat…" /><MultiSelectField label="Continuity evidence assets" value={form.assetIds || []} onChange={(v) => set("assetIds", v)} options={data.assets.map((asset) => ({ value: asset.id, label: asset.name }))} help="Attach image or document evidence supporting this exact state." /></>}

      {kind === "episode" && <><Field label="World" value={form.worldId} onChange={(v) => set("worldId", v)} select options={data.worlds.map((w) => ({ value: w.id, label: w.name }))} required /><div className="form-grid"><Field label="Episode number" value={form.number} onChange={(v) => set("number", v)} type="number" required /><Field label="Target runtime" value={form.targetRuntime} onChange={(v) => set("targetRuntime", v)} placeholder="6–8 min" /></div><Field label="Episode title" value={form.title} onChange={(v) => set("title", v)} required placeholder="Episode title" /><Field label="Logline" value={form.logline} onChange={(v) => set("logline", v)} textarea rows={2} /><Field label="Synopsis" value={form.synopsis} onChange={(v) => set("synopsis", v)} textarea rows={4} placeholder="Episode-level dramatic movement" /><Field label="Emotional arc" value={form.emotionalArc} onChange={(v) => set("emotionalArc", v)} textarea rows={3} /><Field label="Opening state" value={form.openingState} onChange={(v) => set("openingState", v)} textarea rows={2} /><Field label="Closing state" value={form.closingState} onChange={(v) => set("closingState", v)} textarea rows={2} /><Field label="Production status" value={form.status} onChange={(v) => set("status", v)} select options={["Generated · editable", "Seed", "Writing", "In production", "Review", "Approved", "On hold"]} /></>}
      {kind === "panel" && <><Field label="Episode" value={form.episodeId} onChange={(v) => set("episodeId", v)} select options={data.episodes.map((e) => ({ value: e.id, label: "E" + String(e.number).padStart(2, "0") + " · " + e.title }))} required /><div className="form-grid"><Field label="Panel number" value={form.number} onChange={(v) => set("number", v)} type="number" required /><Field label="Production status" value={form.status} onChange={(v) => set("status", v)} select options={["Generated · editable", "Planned", "In progress", "Ready for review", "Approved", "Blocked"]} /></div><Field label="Panel title" value={form.title} onChange={(v) => set("title", v)} required placeholder="A clear dramatic beat" /><Field label="Story beat" value={form.beat} onChange={(v) => set("beat", v)} textarea rows={3} placeholder="What changes in this panel?" /><Field label="Camera / staging direction" value={form.shot} onChange={(v) => set("shot", v)} textarea rows={4} placeholder="Framing, movement, blocking, performance…" /><Field label="Camera" value={form.camera} onChange={(v) => set("camera", v)} textarea rows={2} /><Field label="Composition / blocking" value={form.composition} onChange={(v) => set("composition", v)} textarea rows={2} /><Field label="Lighting" value={form.lighting} onChange={(v) => set("lighting", v)} textarea rows={2} /><Field label="Visual generation prompt" value={form.visualPrompt} onChange={(v) => set("visualPrompt", v)} textarea rows={4} /><Field label="Video generation prompt" value={form.videoPrompt} onChange={(v) => set("videoPrompt", v)} textarea rows={6} /><Field label="Negative prompt / continuity exclusions" value={form.negativePrompt} onChange={(v) => set("negativePrompt", v)} textarea rows={3} /><Field label="Dialogue" value={form.dialogue} onChange={(v) => set("dialogue", v)} textarea rows={4} /><Field label="Performance direction" value={form.performance} onChange={(v) => set("performance", v)} textarea rows={3} /><Field label="Continuity in / out" value={form.continuityNotes} onChange={(v) => set("continuityNotes", v)} textarea rows={3} /><Field label="Sound design" value={form.soundDesign} onChange={(v) => set("soundDesign", v)} textarea rows={3} /><Field label="Music direction" value={form.musicDirection} onChange={(v) => set("musicDirection", v)} textarea rows={3} /><Field label="Sound / music direction" value={form.audio} onChange={(v) => set("audio", v)} textarea rows={3} placeholder="Ambience, score, dialogue space, transitions…" /></>}
      {kind === "cue" && <><Field label="Cue title" value={form.title} onChange={(v) => set("title", v)} required placeholder="Harbor ambience / theme / dialogue…" /><Field label="Category" value={form.category} onChange={(v) => set("category", v)} select options={["Ambience", "Score", "Dialogue", "Foley", "Transition"]} /><Field label="Episode" value={form.episodeId} onChange={(v) => { set("episodeId", v); set("panelId", ""); }} select options={data.episodes.map((e) => ({ value: e.id, label: "E" + String(e.number).padStart(2, "0") + " · " + e.title }))} /><Field label="Panel" value={form.panelId} onChange={(v) => set("panelId", v)} select options={[{ value: "", label: "Not panel-specific" }, ...data.panels.filter((p) => !form.episodeId || p.episodeId === form.episodeId).map((p) => ({ value: p.id, label: "P" + String(p.number).padStart(3, "0") + " · " + p.title }))]} /><div className="form-divider"><span>TIMING / MIX INTENT</span></div><div className="form-grid three-fields"><Field label="Start (seconds)" value={form.startSeconds ?? 0} onChange={(v) => set("startSeconds", v)} type="number" min="0" step="1" /><Field label="Duration (seconds)" value={form.durationSeconds ?? 60} onChange={(v) => set("durationSeconds", v)} type="number" min="1" step="1" /><Field label="Gain (dB)" value={form.gainDb ?? -18} onChange={(v) => set("gainDb", v)} type="number" min="-60" max="12" step="0.5" /></div><div className="form-grid two-fields"><Field label="Fade in (seconds)" value={form.fadeInSeconds ?? 0} onChange={(v) => set("fadeInSeconds", v)} type="number" min="0" step="0.5" /><Field label="Fade out (seconds)" value={form.fadeOutSeconds ?? 0} onChange={(v) => set("fadeOutSeconds", v)} type="number" min="0" step="0.5" /></div><div className="form-toggle-row"><label><input type="checkbox" checked={Boolean(form.loop)} onChange={(e) => set("loop", e.target.checked)} /><span>Loop to fill the cue duration</span></label><label><input type="checkbox" checked={Boolean(form.duckUnderDialogue)} onChange={(e) => set("duckUnderDialogue", e.target.checked)} /><span>Duck under dialogue</span></label></div><Field label="Production notes" value={form.notes} onChange={(v) => set("notes", v)} textarea rows={4} placeholder="Describe tone, dynamics, entrances, ducking, and transitions…" /><Field label="Linked audio asset" value={form.assetId} onChange={(v) => set("assetId", v)} select options={[{ value: "", label: "No file linked" }, ...data.assets.filter((a) => a.kind === "Audio").map((a) => ({ value: a.id, label: a.name }))]} /><Field label="Cue status" value={form.status} onChange={(v) => set("status", v)} select options={["Briefed", "Asset linked", "In edit", "Ready for mix", "Approved"]} /></>}
      {error && <div className="form-error">{error}</div>}
      <div className="modal-actions"><button type="button" className="button-secondary" onClick={onClose}>Cancel</button><button type="submit" className="button-primary" disabled={busy}>{busy ? "Saving…" : "Save record"}</button></div>
    </form>
  </section></div>;
}

function getInitialForm(kind, record, data, activeWorldId = "") {
  if (record) {
    const initial = { ...record };
    if (kind === "world") return {
      ...initial, themesText: Array.isArray(record.themes) ? record.themes.join("\n") : "",
      locationsJson: JSON.stringify(record.locations || [], null, 2),
      factionsJson: JSON.stringify(record.factions || [], null, 2),
    };
    return initial;
  }
  if (kind === "world") return { name: "", genre: "", logline: "", premise: "", tone: "", visualStyle: "", themesText: "", historicalAndCulturalFrame: "", worldHistory: "", geography: "", cosmology: "", technologyOrMagic: "", socialSystems: "", narrativeEngine: "", keyArtPrompt: "", locationsJson: "[]", factionsJson: "[]", canon: "", canonRules: "", status: "Draft" };
  if (kind === "character") return { worldId: activeWorldId || data.worlds[0]?.id || "", name: "", role: "", identity: "", biography: "", motivation: "", conflict: "", characterArc: "", canonicalAppearance: "", voice: "", abilities: "", relationships: "", referenceAssetIds: [], baselineWardrobe: "", baselineEquipment: "", notes: "", status: "Draft" };
  if (kind === "characterState") return { characterId: data.characters.find((item) => item.worldId === activeWorldId)?.id || data.characters[0]?.id || "", episodeId: data.episodes.find((item) => item.worldId === activeWorldId)?.id || data.episodes[0]?.id || "", panelId: "", wardrobe: "", bodyCondition: "", equipment: "", carriedItems: "", changeNotes: "", assetIds: [] };
  if (kind === "episode") return { worldId: activeWorldId || data.worlds[0]?.id || "", number: String(data.episodes.filter((item) => item.worldId === (activeWorldId || data.worlds[0]?.id)).length + 1), title: "", synopsis: "", targetRuntime: "6–8 min", status: "Seed" };
  if (kind === "panel") {
    const episodeId = data.episodes.find((item) => item.worldId === activeWorldId)?.id || data.episodes[0]?.id || "";
    const used = data.panels.filter((p) => p.episodeId === episodeId).map((p) => p.number);
    return { episodeId, number: String(Math.max(0, ...used) + 1), title: "", beat: "", shot: "", audio: "", status: "Planned" };
  }
  return { title: "", category: "Ambience", episodeId: data.episodes.find((item) => item.worldId === activeWorldId)?.id || data.episodes[0]?.id || "", panelId: "", notes: "", assetId: "", startSeconds: "0", durationSeconds: "60", gainDb: "-18", fadeInSeconds: "2", fadeOutSeconds: "3", loop: false, duckUnderDialogue: true, status: "Briefed" };
}

function MultiSelectField({ label, value = [], onChange, options = [], help }) {
  return <label className="form-field multi-select-field"><span>{label}</span>
    <select multiple value={value} onChange={(event) => onChange(Array.from(event.target.selectedOptions, (option) => option.value))}>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
    {help && <small>{help}</small>}
  </label>;
}

function Field({ label, value, onChange, placeholder, required, textarea, rows, select, options = [], type = "text", min, max, step }) {
  return <label className="form-field"><span>{label}{required && <i> *</i>}</span>
    {textarea ? <textarea rows={rows || 3} value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder || ""} required={required} />
      : select ? <select value={value ?? ""} onChange={(e) => onChange(e.target.value)} required={required}>{options.map((option) => { const item = typeof option === "string" ? { value: option, label: option } : option; return <option key={item.value} value={item.value}>{item.label}</option>; })}</select>
        : <input type={type} value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder={placeholder || ""} required={required} min={min ?? (type === "number" ? "1" : undefined)} max={max} step={step} />}
  </label>;
}

function PanelPreview({ panel, episode, asset, preview }) {
  return <article className="panel-preview"><div className="panel-preview-art" style={preview ? { backgroundImage: "linear-gradient(0deg,#0a0b0e66,transparent 55%),url(" + preview + ")" } : undefined}>{!preview && <><span>{String(panel.number).padStart(3, "0")}</span><div className="preview-lines" /></>}{asset && <span className="panel-art-label">{asset.name}</span>}</div><div className="panel-preview-body"><div className="card-kicker">{episode?.title || "Unassigned episode"}</div><h3>{panel.title}</h3><p>{panel.beat}</p><span className={"status-label " + statusClass(panel.status)}>{panel.status}</span></div></article>;
}

function EmptyState({ title, body, action, onClick }) {
  return <div className="empty-state"><div className="empty-mark">＋</div><h3>{title}</h3><p>{body}</p>{action && <button className="button-secondary" onClick={onClick}>{action}</button>}</div>;
}

function statusClass(status = "") {
  return status.toLowerCase().replaceAll(" ", "-");
}
function runtimeCeilingSeconds(runtime = "") {
  const values = String(runtime).match(/\d+/g) || [];
  return values.length ? Number(values[values.length - 1]) * 60 : 480;
}
function formatClock(seconds = 0) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const minutes = Math.floor(total / 60);
  const remainder = total % 60;
  return String(minutes).padStart(2, "0") + ":" + String(remainder).padStart(2, "0");
}
function formatBytes(bytes = 0) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function downloadText(text, name, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = name;
  anchor.click();
  URL.revokeObjectURL(url);
}

window.addEventListener("cs:navigate", (event) => {
  const button = document.querySelector('[data-cs-page="' + event.detail + '"]');
  if (button) button.click();
  else {
    const nav = [...document.querySelectorAll(".nav-item")].find((item) => item.textContent.includes(event.detail));
    nav?.click();
  }
});

createRoot(document.getElementById("root")).render(<App />);
