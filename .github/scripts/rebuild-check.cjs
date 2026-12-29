const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const route of [
      "developer/",
      "photography/",
      "developer/credentials/",
    ]) {
      for (const width of [320, 390, 768, 1440]) {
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
          assert.equal(await page.locator(".gallery-frame").count(), 37);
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
