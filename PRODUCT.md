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
- Build a public Hashti catalog with Sill as its visual direction.
- Aim for React, Vue, Svelte, Solid, Web Components, and Angular integrations
  using shared CSS. React is the existing Hashti adapter. Vue and Web
  Component specimens are in the docs workspace. The first public release’s
  package lineup and coverage are open.
- Test Persian RTL, English LTR, responsive layout, and keyboard and
  assistive-technology behavior in the rendered experience.

## Visual direction

[Sill](design/sill/README.md) is the intended public Hashti appearance.
[Frame](DESIGN.md) is the visual baseline for the existing catalog during
the transition. The [rollout plan](plans/sill-rollout.md) records component
scope and current evidence.

## Delivery

Hashti is a Bun monorepo. Feature work starts from `dev` and follows the
[repository instructions](AGENTS.md). Build framework integrations on verified upstream UI SDK parts and shared
Hashti CSS. Push and deployment
require maintainer authorization.
