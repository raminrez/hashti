# Hashti

A React component library built on [ui-sdk](https://ui-sdk.dev): it wraps ui-sdk's headless primitives instead of re-implementing them, and ships every style as plain CSS you can reuse from Vue, Svelte, or anything else.

- **Thin wrappers.** Hashti composes `@ui-sdk/react` and applies Hashti part classes.
- **Framework-agnostic styles.** `@hashti/styles` is plain CSS keyed off `hashti-*` classes and ui-sdk `data-*` attributes, with design tokens only (`var(--hashti-*)`).
- **Local gates.** Lefthook checks staged changes before commit and runs the workspace gates before push.

```tsx
import { Button } from "@hashti/react";
import "@hashti/styles";

<Button data-size="lg" onClick={save}>
  Save
</Button>;
```

## Packages

| Package          | Purpose                                                                        |
| ---------------- | ------------------------------------------------------------------------------ |
| `@hashti/react`  | React wrappers composing `@ui-sdk/react` (parts, classes, re-exports)          |
| `@hashti/styles` | Design tokens + one CSS file per component, keyed off `hashti-*` / `data-*`    |
| `@hashti/utils`  | Framework-free TS helpers (`join`, the className joiner used by every wrapper) |
| `apps/docs`      | Documentation site ([Fumadocs](https://fumadocs.dev) on Astro + React islands) |

## Develop

```bash
bun install
bun run dev          # docs site at http://localhost:4321/docs
bun run typecheck    # workspace TypeScript checks
bun run lint         # oxlint
bun run lint:css     # stylelint
bun run format:check # formatter check
```

Commits go through [lefthook](https://lefthook.dev): pre-commit formats and lints staged files, pre-push runs the full gate suite.

## Design and rollout

[Frame](DESIGN.md) is the current catalog’s appearance. The
[Sill foundations](design/sill/README.md) define the intended public appearance. The
[rollout plan](plans/sill-rollout.md) tracks the catalog transition and public release decisions. Vue and Web Component examples are available in the Select docs.

## Adding a component

1. Wrap the ui-sdk part in `packages/react/src/<name>/<name>.tsx` — compose, add the `hashti-<name>` class, export from the barrel.
2. Style it in `packages/styles/src/<name>.css` (tokens only, no hex), and add the import to `packages/styles/index.css`.
3. Update the docs page and catalog in `apps/docs/content/docs/`, the colocated
   Storybook story, and the component contract in `design-system/components/`.

Naming follows ui-sdk: if ui-sdk ships it, Hashti uses its name and file layout.
