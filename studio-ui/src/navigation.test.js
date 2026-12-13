import test from "node:test";
import assert from "node:assert/strict";
import { NAV, NAV_GROUPS, PAGE_DESCRIPTIONS, ROUTES, SITEMAP_SECTIONS, pageFromPath, pathForPage } from "./navigation.js";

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
