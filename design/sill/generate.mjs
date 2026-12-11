import { readFileSync, writeFileSync } from "node:fs";

const source = new URL("./tokens.json", import.meta.url);
const catalog = new URL("../tokens.css", import.meta.url);
const destination = new URL(
  "../../packages/styles/src/tokens.generated.css",
  import.meta.url,
);
const tokens = JSON.parse(readFileSync(source, "utf8"));

function rule(selector, values) {
  const declarations = Object.entries(values)
    .map(([name, value]) => `  --sill-${name}: ${value};`)
    .join("\n");
  return `${selector} {\n${declarations}\n}\n`;
}

const dark = rule('[data-theme="dark"]', tokens.themes.dark);
const system = rule(
  ':root:not([data-theme]),\n[data-theme="system"]',
  tokens.themes.dark,
);
const systemDark = system
  .trimEnd()
  .split("\n")
  .map((line) => `  ${line}`)
  .join("\n");
const output = [
  "/* Generated from design/tokens.css and design/sill/tokens.json. Run bun design/sill/generate.mjs. */\n",
  readFileSync(catalog, "utf8").trimEnd() + "\n",
  rule(":root", tokens.base),
  rule(
    ':root,\n[data-theme="light"],\n[data-theme="system"]',
    tokens.themes.light,
  ),
  dark,
  `@media (prefers-color-scheme: dark) {\n${systemDark}\n}\n`,
  ...Object.entries(tokens.density).map(([name, density]) =>
    rule(`[data-density="${name}"]`, { density }),
  ),
].join("\n");

if (process.argv.includes("--check")) {
  if (readFileSync(destination, "utf8") !== output) {
    throw new Error("Sill CSS is stale. Run bun design/sill/generate.mjs.");
  }
} else {
  writeFileSync(destination, output);
}
