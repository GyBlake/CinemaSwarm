import test from "node:test";
import assert from "node:assert/strict";
import { NAV, NAV_GROUPS, PAGE_DESCRIPTIONS, ROUTES, SITEMAP_SECTIONS, PRODUCTION_MAP_STAGES, PRODUCTION_MAP_NODES, PRODUCTION_MAP_DEPENDENCIES, pageFromPath, pathForPage } from "./navigation.js";

test("every workspace destination has one unique canonical route", () => {
  const labels = NAV.map(([label]) => label);
  const paths = Object.values(ROUTES);
  assert.equal(new Set(labels).size, labels.length);
  assert.equal(new Set(paths).size, paths.length);
  for (const label of labels) {
    assert.ok(PAGE_DESCRIPTIONS[label], "Missing description for " + label);
    assert.equal(pageFromPath(pathForPage(label)), label);
  }
});

test("route parsing tolerates trailing slashes and safely falls back", () => {
  assert.equal(pageFromPath("/studio/generation-desk/"), "Generation Desk");
  assert.equal(pageFromPath("/studio/review-governance"), "Review & Governance");
  assert.equal(pageFromPath("/not-a-studio-route"), "Overview");
  assert.equal(pageFromPath("/"), "Overview");
});

test("sitemap covers every navigation destination exactly once", () => {
  const sitemapPages = SITEMAP_SECTIONS.flatMap((section) => section.pages);
  assert.deepEqual([...sitemapPages].sort(), NAV.map(([label]) => label).sort());
  assert.equal(new Set(sitemapPages).size, sitemapPages.length);
  assert.equal(NAV_GROUPS.length, SITEMAP_SECTIONS.length);
});

test("interactive production map covers all routes exactly once", () => {
  const mapPages = PRODUCTION_MAP_STAGES.flatMap((stage) => stage.pages);
  assert.deepEqual([...mapPages].sort(), NAV.map(([label]) => label).sort());
  assert.equal(new Set(mapPages).size, mapPages.length);
  for (const label of mapPages) {
    assert.ok(PRODUCTION_MAP_NODES[label], "Missing production-map metadata for " + label);
    assert.ok(PRODUCTION_MAP_NODES[label].input);
    assert.ok(PRODUCTION_MAP_NODES[label].output);
  }
});

test("production map dependency graph references only valid destinations", () => {
  const labels = new Set(NAV.map(([label]) => label));
  for (const [from, to] of PRODUCTION_MAP_DEPENDENCIES) {
    assert.ok(labels.has(from), "Unknown dependency source: " + from);
    assert.ok(labels.has(to), "Unknown dependency target: " + to);
    assert.notEqual(from, to, "A module cannot depend on itself");
  }
  assert.ok(PRODUCTION_MAP_DEPENDENCIES.some(([from, to]) => from === "Worlds" && to === "Episodes"));
  assert.ok(PRODUCTION_MAP_DEPENDENCIES.some(([from, to]) => from === "Panel Board" && to === "Sound Studio"));
  assert.ok(PRODUCTION_MAP_DEPENDENCIES.some(([from, to]) => from === "Review & Governance" && to === "Cloud & Sync"));
});

test("production map stages define only supported reading directions", () => {
  assert.equal(PRODUCTION_MAP_STAGES.length, 4);
  for (const stage of PRODUCTION_MAP_STAGES) {
    assert.ok(["forward", "reverse"].includes(stage.direction));
    assert.ok(["PLAN", "CREATE", "MANAGE"].includes(stage.phase));
  }
});
