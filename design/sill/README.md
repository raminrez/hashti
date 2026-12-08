# Sill foundations

Sill is Hashti’s visual language. `@hashti/styles` applies it to Hashti
components through the shared `--hashti-*` roles and class contract. See
[the design system](../../DESIGN.md) for visual and interaction guidance.

## Consumer settings

- React `Theme` accepts `light`, `dark`, or `system`. Its default is
  `system`, which follows the OS and applies the resolved mode to
  `data-theme`. Other consumers can set `data-theme` on their root.
- Set `data-density="compact|balanced|comfortable"` for 32, 40, or 48 px.
  Balanced is the default. Coarse-pointer targets have a 44 px minimum.
  Wrapped content can grow.
- Set the document or local scope’s `lang` and `dir`, such as `fa` and
  `rtl` for Persian. Keep overlays in that scope or apply the same theme,
  density, language, and direction to their container.

## Token workflow

Edit [tokens.json](tokens.json) and regenerate the [packaged token stylesheet](../../packages/styles/src/tokens.generated.css).
The styles package imports the generated tokens and maps them to shared
roles. Additional catalog token values live in [../tokens.css](../tokens.css).

```sh
bun design/sill/generate.mjs
bun design/sill/generate.mjs --check
bun run contrast
```

Check rendered color pairs across affected states in both modes. Record
component coverage in [the rollout plan](../../plans/sill-rollout.md).
