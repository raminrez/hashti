# ADR 0002 · Hashti uses Sill

**Status** Accepted.

**Date** 2026-12-08

## Decision

Sill is Hashti’s visual language. Importing `@hashti/styles` supplies the
shared tokens and component CSS. Consumers choose the color mode, control
density, language, and direction. Preserve the React component exports and
props, the Hashti part classes, and UI SDK state attributes. Component
variants continue to express semantic intent and hierarchy.

Implement and verify Sill in the maintainer’s projects first. The first
public release is planned as React `0.0.1-alpha`, with `@hashti/react` and a
self-contained `@hashti/styles` entry. Public documentation will describe
verified component coverage.

## Consequences

UI SDK owns primitive interaction and accessibility behavior. Hashti owns
composition, styles, localized names and messages, focus visibility,
contrast, responsive layout, and RTL. Vue and Web Component examples
exercise the same CSS in the docs workspace as research specimens; React is
the only supported package for the first release.

Before expanding component implementation, complete the Sill visual
specification in Figma using the approved Sill Architecture 01 direction.
Figma will hold the reviewed visual comps. The repository token source and
CSS define the implementation, and the component contracts document the
public React API. UI SDK continues to own primitive behavior.

This decision supersedes the [Select pilot](0001-sill-select-pilot.md).
[The rollout plan](../../plans/sill-rollout.md) tracks internal coverage and
future release work.
