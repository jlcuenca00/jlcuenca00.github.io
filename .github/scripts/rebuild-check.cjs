const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
(async () => {
  const browser = await chromium.launch({ headless: true });
  const headersByWidth = new Map();
  try {
    for (const route of [
      "developer/",
      "photography/",
      "developer/credentials/",
    ]) {
      for (const width of [320, 390, 768, 1440, 1848]) {
        const context = await browser.newContext({
          viewport: { width, height: 900 },
        });
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (e) => errors.push(e.message));
        await page.goto("http://127.0.0.1:4173/" + route, {
          waitUntil: "networkidle",
        });
        assert.deepEqual(errors, []);
        if(route!=='developer/credentials/'){
          assert.equal(await page.locator('.portfolio-header').count(),1);
          assert.equal(await page.locator('.portfolio-footer').count(),1);
          assert.deepEqual(await page.locator('.portfolio-nav a').allTextContents(), route === 'developer/'
            ? ['Work', 'Profile', 'Tools', 'History', 'Certs ↗', 'Contact', 'Photography']
            : ['Work', 'About', 'Contact', 'Developer']);
          const header = await page.locator('.portfolio-header').evaluate(el => {
            const r = el.getBoundingClientRect(), style = getComputedStyle(el);
            const nav = el.querySelector('.portfolio-nav').getBoundingClientRect();
            if (nav.right > r.right || nav.bottom > r.bottom) throw new Error('Navigation must fit inside header');
            return [r.x, r.y, r.width, style.padding];
          });
          assert.equal(header[0], 0, 'Header starts at the viewport edge');
          assert.equal(header[2], width, 'Header fills the viewport');
          if (headersByWidth.has(width)) {
            assert.deepEqual(header, headersByWidth.get(width), 'Destination headers share viewport width and padding');
          } else headersByWidth.set(width, header);
        }
        assert.ok(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          `${route} overflow at ${width}`,
        );
        if (route === "developer/credentials/") {
          const results = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
            .analyze();
          assert.deepEqual(
            results.violations.map((v) => ({
              id: v.id,
              nodes: v.nodes.map((n) => n.target),
            })),
            [],
          );
          await page.locator("#search").fill("google");
          assert.equal(await page.locator(".record:visible").count(), 1);
          await page.locator("#search").fill("no-match-credential");
          assert.equal(await page.locator("#empty").isVisible(), true);
          await page.locator("#search").fill("");
          await page
            .locator("#issuer")
            .selectOption("CISCO NETWORKING ACADEMY");
          assert.equal(await page.locator(".record:visible").count(), 3);
        }
        if (route === "developer/") {
          assert.equal(
            await page.locator(".credential-door>a").getAttribute("target"),
            "_blank",
          );
          assert.equal(await page.locator(".certificate-card").count(), 0);
        }
        if (route === "photography/") {
          assert.equal(await page.locator(".gallery-frame").count(), 30);
          const assertUniformTiles = async () => {
            const sizes = await page.locator('.gallery-frame').evaluateAll(nodes => nodes.map(el => {
              const r = el.getBoundingClientRect();
              return [Math.round(r.width), Math.round(r.height)];
            }));
            assert.equal(new Set(sizes.map(JSON.stringify)).size, 1, 'All loaded tiles share dimensions');
            for (const [w, h] of sizes) assert.ok(Math.abs(w / h - 1.5) < .02, 'Every tile uses 3:2');
          };
          await assertUniformTiles();
          await page.evaluate(() => document.querySelectorAll('.gallery-frame img').forEach(img => img.loading = 'eager'));
          await page.waitForFunction(() => [...document.querySelectorAll('.gallery-frame img')].every(img => img.complete && img.naturalWidth > img.naturalHeight));
          await page.waitForFunction(() => [...document.querySelectorAll('.gallery-frame')].every(el => el.dataset.orientation === 'landscape'));
          await assertUniformTiles();
          assert.ok(await page.locator('.gallery-frame img').evaluateAll(images=>images.every(img=>Number(img.getAttribute('width'))>Number(img.getAttribute('height')))), 'Only landscape photos are published');
          assert.ok(await page.locator('.gallery-frame').first().evaluate(el => el.getBoundingClientRect().width < innerWidth * .8), 'Editorial thumbnails must leave room for adjacent work');
          assert.ok(await page.locator('.creator-hero').evaluate(el => el.getBoundingClientRect().height < innerHeight * .8), 'Photography opening must not force a full-screen section');
          assert.equal(await page.locator('.gallery-frame').first().evaluate(el=>getComputedStyle(el).opacity), '1');
          await page.locator('[data-gallery-mode="index"]').click();
          assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('creator-index-mode')),true);
          await assertUniformTiles();
          await page.locator('[data-gallery-mode="exhibition"]').click();
          assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('creator-index-mode')),false);
          await assertUniformTiles();
          await page.locator(".gallery-frame").first().click();
          assert.equal(
            await page.locator("#lightbox").getAttribute("aria-hidden"),
            "false",
          );
          await page.keyboard.press("Escape");
          assert.equal(
            await page.locator("#lightbox").getAttribute("aria-hidden"),
            "true",
          );
        }
        console.log(`PASS ${route} ${width}`);
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
