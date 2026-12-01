import test from "node:test";
import assert from "node:assert/strict";
import { getCloudConfig } from "./cloud.js";

test("cloud configuration accepts the current Supabase publishable key", () => {
  const config = getCloudConfig({
    VITE_SUPABASE_URL: "https://example-project.supabase.co/",
    VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_example",
    VITE_SUPABASE_STORAGE_BUCKET: "cinemaswarm-media"
  });
  assert.equal(config.url, "https://example-project.supabase.co");
  assert.equal(config.anonKey, "sb_publishable_example");
  assert.equal(config.bucket, "cinemaswarm-media");
  assert.equal(config.configured, true);
});

test("cloud configuration accepts a legacy anon key and applies the private bucket default", () => {
  const config = getCloudConfig({
    VITE_SUPABASE_URL: "https://example-project.supabase.co",
    VITE_SUPABASE_ANON_KEY: "legacy-anon-example"
  });
  assert.equal(config.anonKey, "legacy-anon-example");
  assert.equal(config.bucket, "cinemaswarm-media");
  assert.equal(config.configured, true);
});

test("cloud configuration remains disabled until both public values are present", () => {
  assert.equal(getCloudConfig({}).configured, false);
  assert.equal(getCloudConfig({ VITE_SUPABASE_URL: "https://example.supabase.co" }).configured, false);
  assert.equal(getCloudConfig({ VITE_SUPABASE_PUBLISHABLE_KEY: "sb_publishable_example" }).configured, false);
});
