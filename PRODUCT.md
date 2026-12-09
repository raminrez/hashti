# PRODUCT.md — Hashti

## What this is

Hashti is a personal component library built on [UI SDK](https://ui-sdk.dev).
`@hashti/react` composes UI SDK parts and keeps the Hashti API and `hashti-*`
class contract. `@hashti/styles` owns visual presentation in plain CSS; the
React package is the supported integration for the initial release. UI SDK
supplies primitive interaction, focus, state, and accessibility behavior.

## People

Ramin is Hashti’s current consumer and maintainer. His projects are the first
place to use and refine Sill. The Astro and Fumadocs site is the component
laboratory.

## Goals

- Keep the existing React catalog consistent across light and dark modes.
- Validate Sill in Ramin’s projects before preparing a public release.
- Complete and approve the Sill visual system in Figma before expanding the
  component rollout. Use the approved Sill Architecture 01 direction as its
  baseline.
- Keep React as the only supported package for the first public release,
  planned at `0.0.1-alpha`. Shared CSS and isolated framework specimens can
  inform future integrations; they do not imply support commitments.
- Test Persian RTL, English LTR, responsive layout, and keyboard and
  assistive-technology behavior in the rendered experience.

## Visual direction

[Sill](DESIGN.md) is Hashti’s visual language. The shared stylesheet
supplies it across the catalog, with light and dark modes and three
control densities. The [rollout plan](plans/sill-rollout.md) records
component scope and verification.

## Delivery

Hashti is a Bun monorepo. Feature work follows the
[repository instructions](AGENTS.md). Build the React integration on verified
upstream UI SDK parts and shared Hashti CSS. Push and deployment require
maintainer authorization.
