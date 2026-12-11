# PRODUCT.md — Hashti

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Ramin is Hashti’s current consumer and maintainer. He uses it to build and
validate interfaces in his own projects. The Astro and Fumadocs site is
the component laboratory.

## Product Purpose

Hashti provides reusable React components for applying Sill across Ramin’s
projects. Validate the library in those projects before preparing a public
release.

## Positioning

Hashti is a personal component library built on [UI SDK](https://ui-sdk.dev).
`@hashti/react` composes UI SDK primitives while preserving the Hashti API
and `hashti-*` class contract. `@hashti/styles` supplies Sill in shared plain
CSS. UI SDK supplies primitive interaction, focus, state, and accessibility
behavior.

## Operating Context

Hashti is a Bun monorepo. Feature work follows the
[repository instructions](AGENTS.md). The [Sill design index](DESIGN.md)
points to the approved Architecture 01 reference and the implementation
guidance. Figma holds the visual specification. The [rollout plan](plans/sill-rollout.md)
records scope, verification, and remaining release work. Push and deployment
require maintainer authorization.

## Capabilities and Constraints

- The React catalog uses shared styles across light and dark modes and three
  control densities.
- React is the only supported integration for the first public release,
  planned at `0.0.1-alpha`. Shared CSS and isolated framework specimens
  inform future integrations.
- Preserve public React exports and props, Hashti part classes, and UI SDK
  state attributes.

## Evidence on Hand

- [Public scope and Architecture 01 decision](docs/adr/0002-public-sill-direction.md)
- [Component verification and release coverage](plans/sill-rollout.md)
- [Docs workspace](apps/docs/README.md)
- [Dalan settings consumer example](examples/dalan-settings/README.md)

## Product Principles

- Validate components in Ramin’s projects before public release.
- Approve the Figma visual specification before expanding the component
  rollout.
- Keep the React integration grounded in verified UI SDK behavior and
  shared Sill styles.

## Accessibility & Inclusion

Verify Persian RTL and English LTR, responsive layout, keyboard operation,
and assistive-technology behavior in the rendered experience.
