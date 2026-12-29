const assert = require("node:assert/strict");
const { chromium } = require("playwright");
const AxeBuilder = require("@axe-core/playwright").default;

// Run against a static server, just like accessibility-audit.cjs.
const base = process.env.PORTFOLIO_BASE_URL || "http://127.0.0.1:4173";
const widths = [320, 390, 768, 1440, 1920];

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const route of ["developer", "photography"]) {
      for (const width of widths) {
        const context = await browser.newContext({
          viewport: { width, height: 900 },
        });
        const page = await context.newPage();
        const errors = [];
        page.on("pageerror", (error) => errors.push(error.message));
        await page.goto(`${base}/${route}/`, { waitUntil: "networkidle" });
        assert.deepEqual(errors, [], `${route}/${width}: script errors`);
        const scrollWidth = await page.evaluate(
          () => document.documentElement.scrollWidth,
        );
        assert.ok(
          scrollWidth <= width + 1,
          `${route}/${width}: horizontal overflow`,
        );

        if (width === 320 || width === 1440) {
          const result = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
            .analyze();
          assert.deepEqual(
            result.violations.map((v) => ({
              id: v.id,
              nodes: v.nodes.map((n) => n.target),
            })),
            [],
            `${route}/${width}: accessibility violations`,
          );
        }

        if (route === "developer" && width === 390) {
          const menu = page.getByRole("button", { name: "Menu" });
          await menu.click();
          assert.equal(await menu.getAttribute("aria-expanded"), "true");
          await page.keyboard.press("Escape");
          assert.equal(await menu.getAttribute("aria-expanded"), "false");
          await menu.click();
          await page.locator('#nav-links a[href="#work"]').click();
          assert.equal(await menu.getAttribute("aria-expanded"), "false");
        }

        if (route === "photography" && width === 390) {
          assert.equal(await page.locator("[data-frame]:visible").count(), 12);
          await page
            .getByRole("button", { name: "Contact sheet", exact: true })
            .click();
          assert.equal(
            await page
              .locator("#gallery")
              .evaluate((el) => el.classList.contains("contact-sheet")),
            true,
          );
          await page.locator("#show-all").click();
          assert.equal(await page.locator("[data-frame]:visible").count(), 37);
          await page.locator('[data-photo="36"]').click();
          assert.equal(
            await page.locator("#lightbox").evaluate((el) => el.open),
            true,
          );
          await page.keyboard.press("ArrowRight");
          assert.equal(
            await page.locator("#lightbox-count").innerText(),
            "01 / 37",
          );
          await page.keyboard.press("ArrowLeft");
          assert.equal(
            await page.locator("#lightbox-count").innerText(),
            "37 / 37",
          );
          await page.keyboard.press("Tab");
          assert.equal(
            await page.evaluate(() =>
              Boolean(document.activeElement.closest("#lightbox")),
            ),
            true,
          );
          await page.keyboard.press("Escape");
          assert.equal(
            await page.locator("#lightbox").evaluate((el) => el.open),
            false,
          );
          assert.equal(
            await page.evaluate(() => document.activeElement.dataset.photo),
            "36",
          );
          await page.locator("#show-all").click();
          assert.equal(await page.locator("[data-frame]:visible").count(), 12);
        }

        // Check native behavior when optional JavaScript and animations are unavailable.
        if (width === 320) {
          await page.emulateMedia({ reducedMotion: "reduce" });
          assert.equal(
            await page.evaluate(
              () => getComputedStyle(document.documentElement).scrollBehavior,
            ),
            "auto",
          );
        }
        console.log(`PASS ${route} / ${width}px`);
        await context.close();
      }
      const context = await browser.newContext({
        javaScriptEnabled: false,
        viewport: { width: 390, height: 844 },
      });
      const page = await context.newPage();
      await page.goto(`${base}/${route}/`);
      if (route === "developer") {
        assert.equal(
          await page.locator('#nav-links a[href="#work"]').isVisible(),
          true,
        );
        assert.equal(await page.locator(".menu-toggle").isVisible(), false);
      } else {
        assert.equal(await page.locator("[data-frame]:visible").count(), 37);
        assert.match(
          await page.locator('[data-photo="0"]').getAttribute("href"),
          /^images\/frames\//,
        );
      }
      console.log(`PASS ${route} / JavaScript disabled`);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
