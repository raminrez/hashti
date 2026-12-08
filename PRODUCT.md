# PRODUCT.md — Hashti

## What this is

Hashti is a personal component library built on [UI SDK](https://ui-sdk.dev).
`@hashti/react` composes UI SDK parts and keeps the Hashti API and `hashti-*`
class contract. `@hashti/styles` owns visual presentation across frameworks.
UI SDK supplies interaction, focus, state, and accessibility behavior.

## People

Ramin is Hashti’s current consumer and maintainer. His projects are the first
place to use and refine Sill. The Astro and Fumadocs site is the component
laboratory.

## Goals

- Keep the existing React catalog consistent across light and dark modes.
- Use Sill as the visual direction for Hashti in Ramin’s own projects.
- Aim for React, Vue, Svelte, Solid, Web Components, and Angular integrations
  using shared CSS. A future public release starts with React at
  `0.0.1-alpha`. Vue and Web Component specimens remain in the docs workspace.
- Test Persian RTL, English LTR, responsive layout, and keyboard and
  assistive-technology behavior in the rendered experience.

## Visual direction

[Sill](design/sill/README.md) is the intended public Hashti appearance.
[Frame](DESIGN.md) is the visual baseline for the existing catalog during
the transition and will remain available as an explicit alpha compatibility
option. The [rollout plan](plans/sill-rollout.md) records component
scope and current evidence.

## Delivery

Hashti is a Bun monorepo. Feature work starts from `dev` and follows the
[repository instructions](AGENTS.md). Build framework integrations on verified upstream UI SDK parts and shared
Hashti CSS. Push and deployment
require maintainer authorization.
