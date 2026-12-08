import { readFileSync, writeFileSync } from "node:fs";

const source = new URL("./tokens.json", import.meta.url);
const destination = new URL("./tokens.css", import.meta.url);
const tokens = JSON.parse(readFileSync(source, "utf8"));

function rule(selector, values) {
  const declarations = Object.entries(values)
    .map(([name, value]) => `  --sill-${name}: ${value};`)
    .join("\n");
  return `${selector} {\n${declarations}\n}\n`;
}

const output = [
  "/* Generated from tokens.json. Run bun design/sill/generate.mjs. */\n",
  rule("[data-hashti-sill]", { ...tokens.base, ...tokens.themes.light }),
  rule('[data-hashti-sill][data-theme="dark"]', tokens.themes.dark),
  ...Object.entries(tokens.density).map(([name, density]) =>
    rule(`[data-hashti-sill][data-density="${name}"]`, { density }),
  ),
].join("\n");

if (process.argv.includes("--check")) {
  if (readFileSync(destination, "utf8") !== output) {
    throw new Error("Sill CSS is stale. Run bun design/sill/generate.mjs.");
  }
} else {
  writeFileSync(destination, output);
}
