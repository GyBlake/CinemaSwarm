import { strFromU8, strToU8, unzipSync, zipSync } from "fflate";
import { STORE_NAMES, replaceWorkspace } from "./db.js";

const FORMAT = "cinemaswarm-studio-backup";
const VERSION = 2;
const MAX_ARCHIVE_BYTES = 512 * 1024 * 1024;

export async function createWorkspaceBackup(workspace) {
  const files = {};
  const snapshot = {};
  let mediaCount = 0;
  for (const store of STORE_NAMES) {
    const records = Array.isArray(workspace[store]) ? workspace[store] : [];
    snapshot[store] = [];
    for (const record of records) {
      const copy = { ...record };
      if (store === "assets" && copy.blob instanceof Blob) {
        const path = "media/" + String(mediaCount++).padStart(6, "0") + ".bin";
        files[path] = new Uint8Array(await copy.blob.arrayBuffer());
        copy.blobPath = path;
      }
      delete copy.blob;
      snapshot[store].push(copy);
    }
  }
  const manifest = {
    format: FORMAT,
    version: VERSION,
    exportedAt: new Date().toISOString(),
    mediaCount,
    workspace: snapshot
  };
  files["manifest.json"] = strToU8(JSON.stringify(manifest, null, 2));
  return zipSync(files, { level: 6 });
}

export async function restoreWorkspaceBackup(file) {
  if (!(file instanceof Blob)) throw new Error("Choose a valid CinemaSwarm backup file.");
  if (file.size > MAX_ARCHIVE_BYTES) throw new Error("Backup exceeds the 512 MB import limit.");
  const archiveBytes = new Uint8Array(await file.arrayBuffer());
  let archive;
  try {
    archive = unzipSync(archiveBytes);
  } catch {
    throw new Error("This file is not a readable ZIP archive.");
  }
  if (!archive["manifest.json"]) throw new Error("Backup manifest is missing.");
  let manifest;
  try {
    manifest = JSON.parse(strFromU8(archive["manifest.json"]));
  } catch {
    throw new Error("Backup manifest is not valid JSON.");
  }
  if (manifest.format !== FORMAT || ![1, VERSION].includes(manifest.version)) {
    throw new Error("Unsupported backup format or version.");
  }
  if (!manifest.workspace || typeof manifest.workspace !== "object") {
    throw new Error("Backup does not contain a workspace.");
  }
  const restored = {};
  const sourceWorkspace = { ...manifest.workspace };
  if (manifest.version === 1) {
    if (!Array.isArray(sourceWorkspace.characters)) sourceWorkspace.characters = [];
    if (!Array.isArray(sourceWorkspace.characterStates)) sourceWorkspace.characterStates = [];
  }
  if (!Array.isArray(sourceWorkspace.agents)) sourceWorkspace.agents = [];
  if (!Array.isArray(sourceWorkspace.productionRuns)) sourceWorkspace.productionRuns = [];
  for (const store of STORE_NAMES) {
    const records = sourceWorkspace[store];
    if (!Array.isArray(records)) throw new Error("Backup is missing the " + store + " registry.");
    restored[store] = records.map((record) => ({ ...record }));
  }
  for (const asset of restored.assets) {
    if (asset.blobPath) {
      const media = archive[asset.blobPath];
      if (!media) throw new Error("Missing media payload for asset " + (asset.name || asset.id) + ".");
      asset.blob = new Blob([media], { type: asset.mime || "application/octet-stream" });
      delete asset.blobPath;
    }
  }
  await replaceWorkspace(restored);
  return {
    worlds: restored.worlds.length,
    characters: restored.characters.length,
    episodes: restored.episodes.length,
    panels: restored.panels.length,
    characterStates: restored.characterStates.length,
    assets: restored.assets.length,
    cues: restored.cues.length,
    reviews: restored.reviews.length,
    agents: restored.agents.length,
    productionRuns: restored.productionRuns.length
  };
}
