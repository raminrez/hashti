# ADR 0002 · Public Hashti follows Sill

**Status** Accepted

**Date** 2026-12-08

## Context

The [Select pilot](0001-sill-select-pilot.md) introduced scoped Sill styling
while preserving the existing Frame catalog. The product goal is now a
public component library with a coherent Sill identity and broad web
framework coverage. UI SDK provides the shared behavior across its bindings.

## Decision

Sill Architecture 01 governs Hashti’s intended public appearance. Frame
remains the current implementation baseline while the catalog transitions.
This decision supersedes the pilot-only product scope in ADR 0001. Its
technical decisions about shared CSS, upstream behavior, and existing
React contracts still apply.

The maintainer is Hashti’s only current consumer. Roll out Sill in his
projects first. A future public release starts with React at `0.0.1-alpha`. It ships
`@hashti/react` and a self-contained `@hashti/styles` entry. Sill is the default
appearance for the alpha, with an explicit Frame compatibility option.
Whether every existing React export is advertised as alpha-ready depends on
the agreed component coverage and verification.

The longer-term goal is documented integrations for Vue, Svelte, Solid,
Web Components, and Angular using shared Hashti CSS with upstream UI SDK
parts. Public claims describe only verified Hashti coverage. The Vue and
Web Component specimens continue to provide development evidence.

Use UI SDK for interaction and accessibility behavior. Hashti is responsible
for how it composes and styles those parts, including names and messages,
focus visibility, contrast, responsive layout, and RTL. Check those as part
of normal component work. Standalone Select acceptance is no longer a
prerequisite for expanding the catalog.

## Consequences

The [rollout plan](../../plans/sill-rollout.md) shifts from closing a Select
pilot to preparing a Sill catalog for public use. Shared CSS and existing UI
SDK contracts let the first components exercise several frameworks without
duplicating interaction code. Any framework-specific workarounds and
limitations belong with the affected integration.
