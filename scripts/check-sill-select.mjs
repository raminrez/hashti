import assert from "node:assert/strict";
import { chromium } from "playwright";

const url = process.argv[2] ?? "http://127.0.0.1:4321/docs/select";
const specimens = [
  { framework: "react", density: "40px", rtl: true },
  { framework: "vue", density: "32px", rtl: false },
  { framework: "web", density: "48px", rtl: true },
];

async function checkSelect(page, { framework, density, rtl }) {
  const scope = page.locator(`[data-sill-framework="${framework}"]`);
  const trigger = scope.getByRole("combobox", {
    name: rtl ? "شهر" : "City",
    exact: true,
  });
  const popup = scope.getByRole("listbox");
  const form = scope.locator("form");
  const formValue = () =>
    form.evaluate((node) => new FormData(node).get("city"));
  const shiraz = rtl ? "شیراز" : "Shiraz";
  const isfahan = rtl ? "اصفهان" : "Isfahan";

  assert.equal(await formValue(), "tehran");
  assert.equal(
    await trigger.evaluate((node) => getComputedStyle(node).minBlockSize),
    density,
  );
  assert.equal(
    await trigger.evaluate((node) => getComputedStyle(node).borderTopWidth),
    "1px",
  );

  await scope.getByRole("button", { name: /Reset|بازنشانی/ }).focus();
  await page.keyboard.press("Shift+Tab");
  assert.ok(await trigger.evaluate((node) => node === document.activeElement));
  await page.keyboard.press("ArrowDown");
  await popup.waitFor();
  if (framework === "react") {
    assert.equal(
      await popup
        .locator('[aria-selected="true"] [data-slot="select-item-indicator"]')
        .count(),
      1,
    );
  }
  assert.ok(await popup.getByRole("option", { name: isfahan }).isDisabled());
  const highlighted = popup.locator("[data-highlighted]");
  await highlighted.waitFor();
  await page.keyboard.press("ArrowDown");
  await popup.getByRole("option", { name: shiraz }).and(highlighted).waitFor();
  await page.keyboard.press("ArrowDown");
  await popup
    .getByRole("option", { name: rtl ? "تبریز" : "Tabriz" })
    .and(highlighted)
    .waitFor();
  assert.equal(
    await popup.evaluate((node) => getComputedStyle(node).backgroundColor),
    framework === "vue" ? "rgb(255, 255, 255)" : "rgb(28, 28, 32)",
  );
  assert.equal(
    await popup.evaluate((node) => getComputedStyle(node).direction),
    rtl ? "rtl" : "ltr",
  );
  assert.equal(
    await popup.evaluate((node) => getComputedStyle(node).transitionProperty),
    "none",
  );
  const bounds = await popup.boundingBox();
  assert.ok(bounds && bounds.x >= 0);
  assert.ok(bounds.x + bounds.width <= (await page.evaluate(() => innerWidth)));
  await page.keyboard.press("Escape");
  await popup.waitFor({ state: "hidden" });
  assert.equal(await formValue(), "tehran");
  assert.ok(await trigger.evaluate((node) => node === document.activeElement));

  await trigger.press("ArrowDown");
  await popup.locator("[data-highlighted]").waitFor();
  // Browser automation cannot type a Persian physical key using key names.
  // Send the character the Persian keyboard layout would produce.
  await page.evaluate(
    (key) => {
      document.activeElement.dispatchEvent(
        new KeyboardEvent("keydown", { key, bubbles: true }),
      );
    },
    rtl ? "ش" : "s",
  );
  await popup
    .getByRole("option", { name: shiraz })
    .and(popup.locator("[data-highlighted]"))
    .waitFor();
  await page.keyboard.press("Enter");
  await popup.waitFor({ state: "hidden" });
  assert.match(await trigger.innerText(), new RegExp(shiraz));
  assert.equal(await formValue(), "shiraz");

  await scope.getByRole("button", { name: /Reset|بازنشانی/ }).click();
  await page.waitForFunction(
    (name) =>
      new FormData(
        document.querySelector(`[data-sill-framework="${name}"] form`),
      ).get("city") === "tehran",
    framework,
  );
  assert.match(await trigger.innerText(), rtl ? /تهران/ : /Tehran/);
}

const browser = await chromium.launch();
try {
  for (const width of [320, 1280]) {
    const page = await browser.newPage({
      viewport: { width, height: 640 },
      colorScheme: "light",
      reducedMotion: "reduce",
    });
    try {
      await page.goto(url);
      await page.waitForFunction(() => {
        const scope = document.querySelector('[data-sill-framework="react"]');
        return (
          scope?.closest("astro-island")?.hasAttribute("ssr") === false &&
          document.querySelectorAll("[data-sill-framework] [role=combobox]")
            .length === 3
        );
      });
      const defaultSelect = page.getByRole("combobox", {
        name: "Role",
        exact: true,
      });
      assert.deepEqual(
        await defaultSelect.evaluate((node) => {
          const style = getComputedStyle(node);
          return {
            color: style.color,
            minBlockSize: style.minBlockSize,
          };
        }),
        { color: "rgb(24, 24, 27)", minBlockSize: "40px" },
        "The ordinary Select uses the Sill light palette and balanced density",
      );

      await page.getByRole("checkbox", { name: "Persian (RTL)" }).check();
      await page.getByRole("checkbox", { name: "Dark" }).check();

      for (const specimen of specimens) {
        await checkSelect(page, specimen);
        console.log(`${specimen.framework} Select at ${width}px passed`);
      }
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}
