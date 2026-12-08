# PRODUCT.md — Hashti

## What this is

Hashti is a personal component library built on [UI SDK](https://ui-sdk.dev).
`@hashti/react` composes UI SDK parts and keeps the Hashti API and `hashti-*`
class contract. `@hashti/styles` owns visual presentation across frameworks.
UI SDK supplies interaction, focus, state, and accessibility behavior.

## People

Ramin maintains Hashti and reviews each component cycle. The Astro and Fumadocs
site is where contributors inspect the components and try the rollout.

## Goals

- Keep the existing React catalog consistent across light and dark modes.
- Apply Sill to the Hashti component laboratory in small, verified stages.
- Reuse the same CSS and state conventions in Vue and Web Component specimens.
  The React package is the shipped adapter. The other specimens live in the
  docs workspace while cross-framework behavior is evaluated.
- Test Persian RTL, English LTR, responsive layout, and keyboard and
  assistive-technology behavior in the rendered experience.

## Visual direction

[Frame](DESIGN.md) is the default Hashti appearance. It uses cool neutral
surfaces, neutral actions, blue focus and selection, and comfortable controls.
[Sill](design/sill/README.md) is the opt-in Signal / Pixel direction for the
laboratory. The [rollout plan](plans/sill-rollout.md) records component scope,
current evidence, and release gates.

## Delivery

Hashti is a Bun monorepo. Feature work starts from `dev` and follows the
[repository instructions](AGENTS.md). Keep Vue and Web Component work scoped
to verified upstream UI SDK parts and shared Hashti CSS. Push and deployment
require maintainer authorization.
