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

      for (const [name, pendingLabel] of [
        ["Save", "Saving"],
        ["Export", "Exporting"],
      ]) {
        const button = page.getByRole("button", { name, exact: true });
        const busy = button.and(page.locator("[data-pending]"));
        const idleVisual = button.locator('[data-show="idle"]');
        const pendingVisual = button.locator('[data-show="pending"]');
        await idleVisual.waitFor();
        await pendingVisual.waitFor({ state: "hidden" });
        await button.scrollIntoViewIfNeeded();
        const size = await button.boundingBox();
        await button.press("Enter");
        await busy.waitFor();
        await pendingVisual.waitFor();
        await idleVisual.waitFor({ state: "hidden" });
        assert.ok(
          await busy.evaluate((node) => node === document.activeElement),
        );
        assert.deepEqual(await busy.boundingBox(), size);
        assert.equal(await pendingVisual.innerText(), pendingLabel);
        assert.deepEqual(
          await pendingVisual
            .locator('[data-slot="spinner"]')
            .evaluate((node) => {
              const css = getComputedStyle(node);
              return [css.inlineSize, css.blockSize, css.animationName];
            }),
          ["14px", "14px", "none"],
        );
        assert.equal(
          await busy.evaluate(
            (node) => getComputedStyle(node, "::after").content,
          ),
          "none",
        );
        await busy.waitFor({ state: "hidden" });
      }

      // Check the library fallback while the demo uses labelled pending content.
      const fallback = await save.evaluate((node) => {
        const button = node.cloneNode(false);
        button.removeAttribute("aria-label");
        button.textContent = "Save draft";
        node.after(button);
        const before = button.getBoundingClientRect();
        button.setAttribute("data-pending", "");
        const after = button.getBoundingClientRect();
        const text = getComputedStyle(button);
        const ring = getComputedStyle(button, "::after");
        const result = [
          before.width === after.width,
          before.height === after.height,
          text.color,
          ring.inlineSize,
          ring.insetInlineStart,
          ring.insetInlineEnd,
        ];
        button.remove();
        return result;
      });
      assert.deepEqual(fallback, [
        true,
        true,
        "rgba(0, 0, 0, 0)",
        "14px",
        "0px",
        "0px",
      ]);

      const persian = page.getByRole("button", { name: "ذخیره", exact: true });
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
      await persian.press("Enter");
      const persianPending = persian.and(page.locator("[data-pending]"));
      await persianPending.waitFor();
      assert.equal(
        await persianPending.evaluate(
          (node) => getComputedStyle(node, "::after").inlineSize,
        ),
        "14px",
      );
      await page
        .getByRole("status")
        .filter({ hasText: "تغییرات ذخیره شد." })
        .waitFor();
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

  const densityPage = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  await densityPage.goto(url, { waitUntil: "domcontentloaded" });
  await densityPage.evaluate(() => {
    const root = document.documentElement;
    root.dataset.density = "balanced";
  });
  for (const [size, expected] of [
    ["sm", 32],
    ["md", 40],
    ["lg", 48],
  ]) {
    const button = densityPage.locator(
      '.hashti-button[data-icon-only][aria-label="Add item"]',
    );
    await button.evaluate((node, buttonSize) => {
      node.setAttribute("data-size", buttonSize);
    }, size);
    const boxForSize = await button.boundingBox();
    assert.ok(boxForSize);
    assert.equal(boxForSize.width, expected);
    assert.equal(boxForSize.height, expected);
  }
  await densityPage.close();
  console.log(
    "Desktop icon-only sizes stay square; Button hover has no underline",
  );
} finally {
  await browser.close();
}
