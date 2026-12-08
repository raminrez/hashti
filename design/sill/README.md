# Sill foundations in Hashti

Sill Architecture 01 is the approved baseline for the Hashti pilot. Its
Select contract, accessibility criteria, and repository audit informed the
[pilot decision](../../docs/adr/0001-sill-select-pilot.md). The source values
used by Hashti are retained in [tokens.json](tokens.json).

## Appearance

- Use the Signal / Pixel direction for the laboratory. Reserve Sill orange
  for identity. Use neutral primary actions and semantic focus and status
  colors with independently defined light and dark palettes.
- Use the 4 px spacing grid and 8 px control radius. Compact, balanced, and
  comfortable densities are 32, 40, and 48 px. On coarse pointers, the pilot
  uses a 44 px minimum for Select targets. Let wrapped text increase height.
- The Latin candidate stack starts with Inter. The Persian pilot uses local
  Dana Variable with fallbacks. Keep Persian tracking normal, retain the
  script’s shaping, and isolate mixed-direction values with `bdi` where
  needed. Verify the actual rendered font. Font files stay local.
- Use logical spacing and alignment. Mirror directional icons when their
  meaning depends on direction. Pixel artwork is decorative unless paired with
  an accessible equivalent. Honor reduced motion.

## Token workflow

Frame is the current default in code. For scoped Sill specimens, apply `data-hashti-sill`,
`data-theme="light|dark"`, and
`data-density="compact|balanced|comfortable"` to the ancestor that also
contains the overlay portal. Set `lang` and `dir` on that scope.

Edit the JSON source and regenerate its CSS. The [bridge](../../packages/styles/src/sill.css)
maps the scoped `--sill-*` variables onto existing Hashti roles. Components
consume `--hashti-*` properties and UI SDK state attributes.

```sh
bun design/sill/generate.mjs
bun design/sill/generate.mjs --check
```

Check rendered color pairs for the affected states in both palettes.
`bun run contrast` audits the Frame palette. The
[rollout plan](../../plans/sill-rollout.md) lists the Sill checks and records
which checks have run.
