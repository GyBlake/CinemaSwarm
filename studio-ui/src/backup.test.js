import test from "node:test";
import assert from "node:assert/strict";
import { strFromU8, unzipSync } from "fflate";
import { createWorkspaceBackup, restoreWorkspaceBackup } from "./backup.js";

const emptyWorkspace = {
  worlds: [], episodes: [], panels: [], assets: [], cues: [], reviews: []
};

test("backup archive contains every workspace registry and original media bytes", async () => {
  const original = new Blob(["cinemaswarm-media-payload"], { type: "image/png" });
  const workspace = {
    ...emptyWorkspace,
    worlds: [{ id: "world-1", name: "Test world" }],
    assets: [{ id: "asset-1", name: "seed.png", mime: "image/png", size: original.size, blob: original }]
  };
  const bytes = await createWorkspaceBackup(workspace);
  const archive = unzipSync(bytes);
  assert.ok(archive["manifest.json"]);
  const manifest = JSON.parse(strFromU8(archive["manifest.json"]));
  assert.equal(manifest.format, "cinemaswarm-studio-backup");
  assert.equal(manifest.version, 1);
  assert.equal(manifest.workspace.worlds[0].name, "Test world");
  assert.equal(manifest.mediaCount, 1);
  const mediaPath = manifest.workspace.assets[0].blobPath;
  assert.ok(mediaPath.startsWith("media/"));
  assert.equal(new TextDecoder().decode(archive[mediaPath]), "cinemaswarm-media-payload");
  assert.equal("blob" in manifest.workspace.assets[0], false);
});

test("restore rejects a non-ZIP file with a clear error", async () => {
  await assert.rejects(
    restoreWorkspaceBackup(new Blob(["not a zip"])),
    /readable ZIP archive/
  );
});

test("restore rejects a ZIP without the workspace manifest", async () => {
  const { zipSync, strToU8 } = await import("fflate");
  const bytes = zipSync({ "readme.txt": strToU8("not a CinemaSwarm backup") });
  await assert.rejects(
    restoreWorkspaceBackup(new Blob([bytes])),
    /manifest is missing/
  );
});

test("restore rejects an unsupported backup format before touching storage", async () => {
  const { zipSync, strToU8 } = await import("fflate");
  const bytes = zipSync({ "manifest.json": strToU8(JSON.stringify({ format: "unknown", version: 1, workspace: {} })) });
  await assert.rejects(
    restoreWorkspaceBackup(new Blob([bytes])),
    /Unsupported backup format/
  );
});
