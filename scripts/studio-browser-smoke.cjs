// Run after npm run build. Requires Playwright with a local Chromium installation.
// All test edits occur in a throwaway browser profile and local-only HTTP server.
const assert = require("node:assert/strict");
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");
const { chromium } = require("playwright");

const root = path.resolve(__dirname, "../studio-ui/dist");
const mime = { ".js": "text/javascript", ".css": "text/css", ".html": "text/html", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".jpg": "image/jpeg", ".json": "application/json" };
const server = http.createServer((request, response) => {
  let file = path.resolve(root, "." + new URL(request.url, "http://localhost").pathname);
  if (file !== root && !file.startsWith(root + path.sep)) return response.writeHead(403).end();
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(root, "index.html");
  response.setHeader("content-type", mime[path.extname(file)] || "application/octet-stream");
  response.end(fs.readFileSync(file));
});

const worlds = [
  ["world-jelani", "Jelani: The Abyssal Sovereign", 2, 8],
  ["world-nexus-genesis", "Nexus Genesis: The World That Remembers Its Origins", 5, 0],
  ["world-through-the-dust-duat", "Through the Dust: The Pharaoh's Passage", 150, 6],
  ["world-transmigration-phantom-kernel", "The Transmigration of the Phantom Kernel", 5, 0]
];

async function run() {
  assert.ok(fs.existsSync(path.join(root, "index.html")), "Run npm run build first");
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const executablePath = process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  const args = process.env.PLAYWRIGHT_CHROMIUM_ARGS ? JSON.parse(process.env.PLAYWRIGHT_CHROMIUM_ARGS) : [];
  const browser = await chromium.launch({ executablePath, args, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("http://127.0.0.1:" + server.address().port + "/", { waitUntil: "networkidle" });
    await page.getByText("LOCAL WORKSPACE READY", { exact: false }).waitFor();
    const go = (name) => page.getByRole("button", { name, exact: true }).click();
    await go("Worlds");
    const cards = page.locator(".world-card-accordion");
    await cards.first().waitFor();
    const boxes = await cards.evaluateAll(rows => rows.map(r => ({ top: r.getBoundingClientRect().top, width: r.getBoundingClientRect().width })));
    assert.equal(boxes.length, 4);
    assert.ok(boxes.every(b => Math.abs(b.top - boxes[0].top) < 2), "Four worlds in one desktop row");
    await page.locator(".world-cover-art img").first().waitFor();
    await page.waitForFunction(() => [...document.querySelectorAll(".world-cover-art img")].length === 4 &&
      [...document.querySelectorAll(".world-cover-art img")].every(i => i.complete && i.naturalWidth > 0));
    const results = [];
    for (const [worldId, title, count, expectedPanels] of worlds) {
      await go("Worlds");
      const card = cards.filter({ has: page.getByRole("heading", { name: title, exact: true }) });
      await card.getByRole("button", { name: /Open (active )?estate/ }).click();
      await page.waitForURL(url => url.searchParams.get("world") === worldId);
      await go("Episodes");
      await page.locator(".episode-row").first().waitFor();
      assert.equal(await page.locator(".episode-row").count(), count);
      await go("Script");
      const selector = page.locator("#screenplay-episode");
      await selector.waitFor();
      assert.equal(await selector.locator("option").count(), count);
      let script;
      if (worldId === "world-through-the-dust-duat") {
        const textarea = page.getByRole("textbox", { name: "Working screenplay draft" });
        const original = await textarea.inputValue();
        assert.match(original, /THE LAST BREATH/);
        await selector.selectOption("duat-s3-e150");
        assert.ok((await textarea.inputValue()).trim());
        assert.notEqual(await textarea.inputValue(), original);
        await selector.selectOption("duat-s1-e001");
        await textarea.fill(original + "\n\nTEST ONLY: disposable draft edit.");
        await page.getByRole("button", { name: "Save working draft" }).click();
        await page.getByText("Draft saved · canon and storyboard review required", { exact: true }).waitFor();
        const stored = await page.evaluate(async () => {
          const db = await new Promise((resolve, reject) => {
            const request = indexedDB.open("cinemaswarm-studio");
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
          });
          const item = await new Promise((resolve, reject) => {
            const request = db.transaction("episodes","readonly").objectStore("episodes").get("duat-s1-e001");
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
          });
          db.close();
          return { canonical: item.canonicalScriptDraft, working: item.scriptDraft, review: item.scriptDraftReviewStatus };
        });
        assert.equal(stored.canonical, original);
        assert.ok(stored.working.endsWith("TEST ONLY: disposable draft edit."));
        assert.equal(stored.review, "edited-pending-review");
        script = "EP001/EP150 source drafts; canonical source unchanged by edit";
      } else if (worldId === "world-jelani") {
        assert.equal(await page.locator(".script-scene-card").count(), 8);
        script = "Eight structured scenes";
      } else {
        await page.getByText("SCREENPLAY NOT YET AUTHORED", { exact: true }).waitFor();
        script = "No source screenplay; explicit working draft editor";
      }
      await go("Panel Board");
      await page.locator(".board-toolbar select").waitFor();
      assert.equal(await page.locator(".board-toolbar select option").count(), count);
      assert.equal(await page.locator(".panel-row").count(), expectedPanels);
      await go("Production Run");
      const estate = page.locator(".production-run-toolbar select");
      await estate.waitFor();
      assert.equal(await estate.inputValue(), worldId);
      assert.equal(await estate.locator("option").count(), 1);
      assert.equal(await page.locator(".production-stage").count(), 12);
      results.push({ worldId, episodes: count, firstEpisodePanels: expectedPanels, script, stages: 12 });
    }
    await page.setViewportSize({width: 390, height: 844});
    await go("Worlds");
    await cards.first().waitFor();
    const mobile = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth, cards: document.querySelectorAll(".world-card-accordion").length }));
    assert.equal(mobile.cards, 4);
    assert.ok(mobile.scroll <= mobile.width + 1);
    assert.deepEqual(errors, []);
    console.log(JSON.stringify({ results, desktopCards: boxes, mobile, pageErrors: errors }, null, 2));
  } finally {
    await browser.close();
    server.close();
  }
}
run().catch(error => { console.error(error); server.close(); process.exitCode = 1; });
