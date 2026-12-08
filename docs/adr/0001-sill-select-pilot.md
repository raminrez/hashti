# ADR 0001 · Pilot Sill with Select

**Status** Accepted for pilot. Public scope updated by [ADR 0002](0002-public-sill-direction.md).

**Date** 2026-12-08

## Context

Sill adds a visual language for the Hashti product family. Hashti already has a Frame design system, shared CSS in `@hashti/styles`, and React components composed from UI SDK. The pilot starts at `origin/dev` commit `b4d970d`. Its Git tree matches `origin/main` at `ec5f5a8` and includes the visual refinements merged there. The branch lockfile resolves React and core UI SDK to `0.1.0-beta.13`.

Select exercises a themed trigger and popup, controlled and uncontrolled values, keyboard navigation, and logical layout. Its React implementation already passes through UI SDK props and attaches Hashti classes, with the Hashti theme provider supplying an overlay container when available.

## Decision

Add an opt-in Sill token bridge inside `@hashti/styles`. Map Sill surface, text, control border, focus, action, error, and density roles to the existing `--hashti-*` tokens wherever those roles align. Frame remains the default in light and dark modes. Preserve React exports and props, class names, UI SDK state attributes and slots, and the scoped overlay styling contract. Keep any Select-specific visual rules in the existing component stylesheet and use logical spacing in both directions. The pilot targets 32, 40, and 48 px Sill control densities.

`@hashti/react` continues to compose and style the installed UI SDK Select. UI SDK owns state, keyboard interaction, typeahead, focus, events, and accessibility behavior. Vue and Web Component pilots should compose their available UI SDK primitives directly and use the same styles through Hashti classes and upstream state attributes. Each adapter follows its framework's native bindings and events. Confirm the installed upstream parts and their parity before defining package or public API commitments for either target.

## Implementation

Use `data-hashti-sill` with `data-theme="light|dark"` on the ancestor that also contains the popup. Use `data-density="compact|balanced|comfortable"` to select 32, 40 or 48 px. Coarse pointers get a 44 px minimum. The approved token export lives in [tokens.json](../../design/sill/tokens.json). Regenerate its scoped CSS with `bun design/sill/generate.mjs` and check freshness with `bun design/sill/generate.mjs --check`.

The [Select docs](../../apps/docs/content/docs/select.mdx) host all three fixtures. Vue and Web UI SDK are pinned to beta.13 in the docs workspace. The Vue fixture uses `onUpdate:value` and handles the reset event because the beta.13 hidden Vue form control loses its submitted value on native reset. The Web fixture uses the form-associated custom element and native reset. Its Hashti trigger class belongs on the inner button that receives UI SDK state attributes. React keeps its existing `onValueChange` contract. The fixtures use UI SDK items as the option source, including disabled state.

Persian specimens resolve Dana through a local font face and include a fallback stack. Latin uses the baseline’s Inter-first candidate stack. Local font files are neither copied nor bundled.

## Verification

Run the docs server with `bun run dev`, then use `node scripts/check-sill-select.mjs`. The browser check covers keyboard navigation, disabled options, Escape and focus restoration, Latin and Persian typeahead, theme and portal scope, density, reduced motion, popup width and form reset at 320 and 1280 px in Chromium. A separate Chromium smoke check verified touch selection and dismissal with coarse-pointer targets at least 44 px, found no tagged axe violations in the closed specimens, and confirmed the local DanaVF face was used for Persian glyphs.

These results were recorded on UI SDK beta.13. The [active rollout plan](../../plans/sill-rollout.md) tracks current work.

## Pilot gates

- Record the baseline Bun checks and capture the public exports, Select props, class names, state attributes, and resolved UI SDK versions. Compare against the pilot and document intentional framework differences in events and rendered attributes.
- In real browsers, check Frame and Sill in light and dark modes, including computed trigger and popup styles, density, viewport collision and scrolling, zoom, reduced motion, and RTL and LTR. Verify that a scoped popup inherits its theme through the overlay container.
- For React, Vue, and Web Components, check Tab focus, accessible name and current value, keyboard opening and navigation, disabled triggers and options, single commit on Enter, Escape without a commit, and focus restoration. Exercise Latin and Persian typeahead, controlled updates, reset and upstream-supported form behavior, as well as pointer and touch selection and outside dismissal. Run a screen reader smoke test for the name, value, and selection announcements.
- Keep existing checks passing and record actual results with the resolved versions and any upstream limitations before wider adoption, package publication, or deployment.

## Consequences

The token bridge lets consumers try Sill while keeping existing Frame behavior and styling as the default. Hashti maintains one style contract across targets and depends on UI SDK support for interaction parity. The pilot gates document the original acceptance criteria. [ADR 0002](0002-public-sill-direction.md) sets the current rollout scope.

## Repository references

- [Frame design system](../../DESIGN.md)
- [React Select wrapper](../../packages/react/src/select/select.tsx)
- [Styles entry point](../../packages/styles/index.css)
- [Repository conventions](../../AGENTS.md)
