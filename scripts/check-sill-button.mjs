import assert from "node:assert/strict";
import { chromium } from "playwright";

const url = process.argv[2] ?? "http://127.0.0.1:4321/docs/button";
const browser = await chromium.launch();

try {
  for (const mode of ["light", "dark"]) {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 900 },
      colorScheme: mode,
      reducedMotion: "reduce",
    });
    try {
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await page.waitForFunction(
        (theme) => document.documentElement.dataset.theme === theme,
        mode,
      );
      const save = page.getByRole("button", { name: "Save", exact: true });
      const exportButton = page.getByRole("button", {
        name: "Export",
        exact: true,
      });
      const pending = save.and(page.locator("[data-pending]"));
      const exporting = exportButton.and(page.locator("[data-pending]"));
      await page
        .locator("astro-island:not([ssr])")
        .getByRole("button", {
          name: "Save",
          exact: true,
        })
        .waitFor();

      assert.deepEqual(
        await save.evaluate((node) => {
          const css = getComputedStyle(node);
          return [
            css.backgroundColor,
            css.borderTopLeftRadius,
            css.minBlockSize,
          ];
        }),
        [
          mode === "light" ? "rgb(24, 24, 27)" : "rgb(250, 250, 250)",
          "8px",
          "40px",
        ],
      );
      assert.ok(
        await page
          .getByRole("button", { name: "Disabled", exact: true })
          .isDisabled(),
      );

      await save.press("Enter");
      await pending.waitFor();
      assert.ok(
        await pending.evaluate((node) => node === document.activeElement),
      );
      assert.deepEqual(
        await pending.evaluate((node) => {
          const indicator = getComputedStyle(node, "::after");
          return [
            indicator.content,
            indicator.inlineSize,
            indicator.animationName,
          ];
        }),
        ['""', "8px", "none"],
      );
      await pending.waitFor({ state: "hidden" });

      const idleVisual = exportButton.locator('[data-show="idle"]');
      const pendingVisual = exportButton.locator('[data-show="pending"]');
      await idleVisual.waitFor();
      await pendingVisual.waitFor({ state: "hidden" });
      await exportButton.press("Space");
      await exporting.waitFor();
      await pendingVisual.waitFor();
      await idleVisual.waitFor({ state: "hidden" });
      assert.equal(
        await exporting.evaluate(
          (node) => getComputedStyle(node, "::after").content,
        ),
        "none",
      );
      await exporting.waitFor({ state: "hidden" });

      const persian = page.getByRole("button", { name: "ادامه", exact: true });
      assert.match(
        await persian.evaluate((node) => getComputedStyle(node).fontFamily),
        /^SillDana/,
      );
      assert.equal(
        await persian
          .locator("[data-mirror]")
          .evaluate((node) => getComputedStyle(node).scale),
        "-1 1",
      );
      console.log(
        `Sill Button pending, keyboard, and Persian checks passed in ${mode}`,
      );
    } finally {
      await page.close();
    }
  }

  const mobile = await browser.newPage({
    viewport: { width: 320, height: 680 },
    hasTouch: true,
    isMobile: true,
  });
  await mobile.goto(url, { waitUntil: "domcontentloaded" });
  const iconOnly = mobile.locator('.hashti-button[aria-label="Add item"]');
  const box = await iconOnly.boundingBox();
  assert.ok(box && box.width >= 44 && box.height >= 44);
  assert.ok(
    await mobile.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  console.log("Icon-only Button meets the 44×44px touch target at 320px");
} finally {
  await browser.close();
}
