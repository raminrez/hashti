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
      assert.equal(await save.getAttribute("aria-label"), null);
      assert.equal(await save.innerText(), "Save");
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
      assert.deepEqual(
        await pending.evaluate((node) => {
          const before = node.getBoundingClientRect();
          const indicator = getComputedStyle(node, "::after");
          return [
            indicator.inlineSize,
            indicator.blockSize,
            indicator.borderTopWidth,
            indicator.insetInlineEnd,
            before.height,
          ];
        }),
        ["14px", "14px", "2px", "6px", 40],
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
  const iconOnly = mobile.locator(
    '.hashti-button[data-icon-only][aria-label="Add item"]',
  );
  const box = await iconOnly.boundingBox();
  assert.ok(box);
  assert.equal(box.width, 44);
  assert.equal(box.height, 44);
  assert.ok(
    await mobile.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  );
  console.log("Icon-only Button meets the 44×44px touch target at 320px");

  const desktop = await browser.newPage({
    viewport: { width: 1280, height: 900 },
    hasTouch: false,
  });
  await desktop.goto(url, { waitUntil: "domcontentloaded" });
  const hovered = desktop.getByRole("button", { name: "Save", exact: true });
  await hovered.hover();
  assert.equal(
    await hovered.evaluate((node) => getComputedStyle(node).textDecorationLine),
    "none",
  );
  await desktop.close();

  const densityPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await densityPage.goto(url, { waitUntil: "domcontentloaded" });
  await densityPage.evaluate(() => {
    const root = document.documentElement;
    root.dataset.density = "balanced";
  });
  for (const [size, expected] of [["sm", 32], ["md", 40], ["lg", 48]]) {
    const button = densityPage.locator(
      `.hashti-button[data-icon-only][data-size="${size}"]`,
    );
    const boxForSize = await button.boundingBox();
    assert.ok(boxForSize, `missing ${size} icon-only Button`);
    assert.equal(boxForSize.width, expected);
    assert.equal(boxForSize.height, expected);
  }
  await densityPage.close();
  console.log("Desktop icon-only sizes stay square; Button hover has no underline");
} finally {
  await browser.close();
}
