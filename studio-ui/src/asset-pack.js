import { strFromU8, unzipSync } from "fflate";

const FORMAT = "cinemaswarm-studio-asset-pack";
const VERSION = 1;
const MAX_ARCHIVE_BYTES = 256 * 1024 * 1024;

function safeArchivePath(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  if (value.startsWith("/") || value.includes("\\") || value.includes("\0")) return false;
  const parts = value.split("/");
  return parts.every((part) => part && part !== "." && part !== "..");
}

async function sha256Hex(bytes) {
  if (!globalThis.crypto?.subtle) return null;
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (value) => value.toString(16).padStart(2, "0")).join("");
}

export async function unpackStudioAssetPack(file) {
  if (!(file instanceof Blob)) throw new Error("Choose a valid CinemaSwarm image-pack ZIP.");
  if (file.size > MAX_ARCHIVE_BYTES) throw new Error("The image pack exceeds the 256 MB import limit.");

  let archive;
  try {
    archive = unzipSync(new Uint8Array(await file.arrayBuffer()));
  } catch {
    throw new Error("This file is not a readable ZIP archive.");
  }

  const manifestBytes = archive["cinemaswarm-jelani-asset-pack.json"];
  if (!manifestBytes) throw new Error("CinemaSwarm asset-pack manifest is missing.");
  let manifest;
  try {
    manifest = JSON.parse(strFromU8(manifestBytes));
  } catch {
    throw new Error("CinemaSwarm asset-pack manifest is not valid JSON.");
  }
  if (manifest.format !== FORMAT || manifest.version !== VERSION) {
    throw new Error("Unsupported CinemaSwarm asset-pack format or version.");
  }
  if (!Array.isArray(manifest.assets) || manifest.assets.length === 0) {
    throw new Error("The asset pack does not contain an asset list.");
  }
  if (manifest.assets.length > 100) throw new Error("The asset pack contains more than 100 assets.");

  const seenPaths = new Set();
  const unpacked = [];
  for (const metadata of manifest.assets) {
    if (!safeArchivePath(metadata.file) || seenPaths.has(metadata.file)) {
      throw new Error("The asset pack contains an unsafe or duplicate file path.");
    }
    seenPaths.add(metadata.file);
    const bytes = archive[metadata.file];
    if (!bytes) throw new Error("The asset pack is missing " + metadata.file + ".");
    const mime = typeof metadata.mime === "string" ? metadata.mime : "";
    if (!mime.startsWith("image/")) throw new Error("Only image assets are accepted in this pack.");
    const name = typeof metadata.name === "string" && metadata.name.trim()
      ? metadata.name.trim()
      : metadata.file.split("/").pop();
    if (name.length > 240) throw new Error("An asset filename is too long.");
    if (metadata.sha256) {
      const actual = await sha256Hex(bytes);
      if (actual && actual.toLowerCase() !== String(metadata.sha256).toLowerCase()) {
        throw new Error("Image integrity check failed for " + name + ".");
      }
    }
    const assetFile = new File([bytes], name, { type: mime, lastModified: Date.now() });
    unpacked.push({ file: assetFile, metadata });
  }
  return {
    source: typeof manifest.source === "string" ? manifest.source : "CinemaSwarm asset pack",
    version: manifest.version,
    assets: unpacked
  };
}
