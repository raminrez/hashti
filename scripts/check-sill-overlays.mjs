import assert from "node:assert/strict";
import { chromium } from "playwright";

const origin = process.argv[2] ?? "http://127.0.0.1:4321";
const browser = await chromium.launch();

async function checkDialog(page, name, scrollBody, theme) {
  const trigger = page.getByRole("button", { name });
  await trigger.press("Enter");
  const dialog = page.getByRole("dialog");
  const close = dialog.getByRole("button", { name: "بستن پنجره" });
  await close.waitFor();

  const geometry = await dialog.evaluate((panel) => {
    const bounds = panel.getBoundingClientRect();
    return {
      withinViewport: bounds.top >= 0 && bounds.bottom <= innerHeight,
      focus: document.activeElement === panel,
      scrolls: panel.scrollHeight > panel.clientHeight,
      theme: panel.closest("[data-theme]")?.dataset.theme,
      lang: panel.closest("[lang]")?.lang,
      direction: getComputedStyle(panel).direction,
    };
  });
  assert.deepEqual(geometry, {
    withinViewport: true,
    focus: true,
    scrolls: !scrollBody,
    theme,
    lang: "fa",
    direction: "rtl",
  });

  const closeBounds = await close.boundingBox();
  assert.ok(closeBounds.height >= 44 && closeBounds.width >= 44);
  if (scrollBody) {
    assert.ok(closeBounds.y + closeBounds.height <= page.viewportSize().height);
    await page.keyboard.press("Tab");
    assert.ok(
      await dialog
        .getByRole("region")
        .evaluate(
          (body) =>
            body === document.activeElement &&
            body.scrollHeight > body.clientHeight,
        ),
    );
  }
  await page.keyboard.press("Tab");
  assert.ok(
    await close.evaluate((button) => {
      const bounds = button.getBoundingClientRect();
      return (
        document.activeElement === button &&
        bounds.top >= 0 &&
        bounds.bottom <= innerHeight
      );
    }),
  );
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert.ok(
    await trigger.evaluate((button) => button === document.activeElement),
  );
}

try {
  for (const theme of ["light", "dark"]) {
    const page = await browser.newPage({
      viewport: { width: 320, height: 400 },
      colorScheme: theme,
      reducedMotion: "reduce",
      isMobile: true,
      hasTouch: true,
    });
    await page.goto(new URL("/docs/dialog/", origin).href);
    await page.waitForFunction(
      () => !document.querySelector("astro-island[ssr]"),
    );
    for (const height of [400, 568]) {
      await page.setViewportSize({ width: 320, height });
      await checkDialog(page, "پیمایش کل پنجره", false, theme);
      await checkDialog(page, "پیمایش متن پنجره", true, theme);
    }

    await page.goto(new URL("/docs/menu/", origin).href);
    await page.waitForFunction(
      () => !document.querySelector("astro-island[ssr]"),
    );
    await page.evaluate(() => {
      document.documentElement.lang = "fa";
      document.documentElement.dir = "rtl";
    });
    const menuTrigger = page.getByRole("button", { name: "Actions" });
    await menuTrigger.press("Enter");
    await page.keyboard.press("s");
    await page.keyboard.press("ArrowLeft");
    const submenu = page.getByRole("menuitem", { name: "Share" });
    assert.equal(await submenu.getAttribute("aria-expanded"), "true");
    assert.equal(
      await submenu
        .locator("[data-mirror]")
        .evaluate((chevron) => getComputedStyle(chevron).scale),
      "-1 1",
    );
    await page.keyboard.press("Escape");
    assert.equal(await submenu.getAttribute("aria-expanded"), "false");
    await page.keyboard.press("Escape");
    assert.ok(
      await menuTrigger.evaluate((button) => button === document.activeElement),
    );
    await page.close();
    console.log(`Sill Dialog scrolling and Menu RTL passed in ${theme}`);
  }
} finally {
  await browser.close();
}
