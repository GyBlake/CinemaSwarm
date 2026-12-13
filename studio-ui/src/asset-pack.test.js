import test from "node:test";
import assert from "node:assert/strict";
import { createHash, webcrypto } from "node:crypto";
import { strToU8, zipSync } from "fflate";
import { unpackStudioAssetPack } from "./asset-pack.js";

globalThis.crypto ??= webcrypto;

function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}

function pack(files, manifest) {
  return new Blob([zipSync({
    "cinemaswarm-jelani-asset-pack.json": strToU8(JSON.stringify(manifest)),
    ...Object.fromEntries(Object.entries(files).map(([name, bytes]) => [name, bytes]))
  })], { type: "application/zip" });
}

const validManifest = (fileBytes) => ({
  format: "cinemaswarm-studio-asset-pack",
  version: 1,
  source: "Test source",
  assets: [{
    file: "images/jelani.png",
    name: "Jelani.png",
    mime: "image/png",
    assetRole: "Storyboard frame",
    imageApprovalStatus: "Approved",
    sha256: sha256(fileBytes)
  }]
});

test("unpacks a valid image pack and verifies image bytes", async () => {
  const bytes = new Uint8Array([137, 80, 78, 71, 1, 2, 3]);
  const result = await unpackStudioAssetPack(pack(
    { "images/jelani.png": bytes },
    validManifest(bytes)
  ));
  assert.equal(result.source, "Test source");
  assert.equal(result.assets.length, 1);
  assert.equal(result.assets[0].file.name, "Jelani.png");
  assert.equal(result.assets[0].file.type, "image/png");
  assert.equal(result.assets[0].metadata.imageApprovalStatus, "Approved");
  assert.deepEqual(new Uint8Array(await result.assets[0].file.arrayBuffer()), bytes);
});

test("rejects a ZIP without the CinemaSwarm asset manifest", async () => {
  const archive = new Blob([zipSync({ "readme.txt": strToU8("not an asset pack") })]);
  await assert.rejects(unpackStudioAssetPack(archive), /manifest is missing/);
});

test("rejects a wrong manifest format", async () => {
  const archive = pack({ "images/a.png": new Uint8Array([1]) }, {
    format: "wrong-format", version: 1, assets: [{ file: "images/a.png", mime: "image/png" }]
  });
  await assert.rejects(unpackStudioAssetPack(archive), /Unsupported CinemaSwarm/);
});

test("rejects missing images and unsafe paths", async () => {
  const missing = pack({}, {
    format: "cinemaswarm-studio-asset-pack", version: 1,
    assets: [{ file: "images/missing.png", mime: "image/png" }]
  });
  await assert.rejects(unpackStudioAssetPack(missing), /missing/);

  const unsafe = pack({ "../escape.png": new Uint8Array([1]) }, {
    format: "cinemaswarm-studio-asset-pack", version: 1,
    assets: [{ file: "../escape.png", mime: "image/png" }]
  });
  await assert.rejects(unpackStudioAssetPack(unsafe), /unsafe or duplicate/);
});

test("rejects image data that fails its SHA-256 integrity check", async () => {
  const archive = pack({ "images/a.png": new Uint8Array([1, 2, 3]) }, {
    format: "cinemaswarm-studio-asset-pack", version: 1,
    assets: [{ file: "images/a.png", name: "a.png", mime: "image/png", sha256: "0".repeat(64) }]
  });
  await assert.rejects(unpackStudioAssetPack(archive), /integrity check failed/);
});
