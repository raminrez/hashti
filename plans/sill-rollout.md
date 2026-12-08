# Hashti Sill rollout

**Status** Select implemented. Release verification in progress.

Sill Architecture 01 is the approved baseline. [ADR 0001](../docs/adr/0001-sill-select-pilot.md) records how it applies to Hashti.
[Frame](../DESIGN.md) remains the default Hashti appearance. Apply
[Sill foundations](../design/sill/README.md) to verified specimens in the docs
laboratory. Preserve existing React APIs, UI SDK behavior and state attributes,
Hashti class names, and the scoped overlay contract. Vue and Web Component
specimens use the same stylesheet through their installed UI SDK parts.

## 1. Close the Select pilot

| Area | Evidence on the pilot |
| --- | --- |
| Build and static checks | Docs build, workspace typecheck, JS and CSS lint, unit tests, and generated Sill CSS freshness passed. |
| Chromium keyboard and form behavior | React, Vue, and Web Component specimens passed at 320 and 1280 px. Covered accessible naming, disabled options, keyboard selection, Escape and focus return, English and Persian typeahead, popup fit, density, dark and light specimens, reduced motion, and reset. |
| Chromium touch, accessibility, and fonts | Touch selection and outside dismissal passed with 44 px minimum targets. Scoped axe checks found no tagged violations in closed specimens. Chromium confirmed actual DanaVF glyph rendering. |
| Cross-browser and assistive technology | Safari and Firefox, native 200% zoom, and VoiceOver announcements remain open. |
| Remaining parity | Exercise both palettes and both directions for each binding. Check controlled updates and one change event per selection, disabled trigger behavior, collision and scroll in a short viewport, mixed-script labels, and actual Latin font resolution. Record where bindings differ. |

Use the [Select docs](../apps/docs/content/docs/select.mdx) and the existing
[component contract](../design-system/components/select.md). Run from the
repository root:

```sh
bun install --frozen-lockfile
bun design/sill/generate.mjs --check
bun run typecheck
bun run lint
bun run lint:css
bun test
bun run contrast
bun run build
```

With `bun run dev` running locally, use
`node scripts/check-sill-select.mjs` for the repeatable Chromium check.
`bun run contrast` checks Frame. For Sill, check the rendered combinations
used by the specimens, including text, focus indicators, control borders, and
error states in both palettes. Use WCAG 2.2 AA criteria from the baseline.
Treat automated accessibility checks as regression evidence.

### Manual acceptance

- In Safari and Firefox, work through Tab, opening, arrows, typeahead, disabled
  options, a single commit, Escape without a commit, and focus return. Verify
  outside dismissal, layout in a short viewport, and 200% browser zoom. Check
  that the popup remains within the viewport, scrolls when necessary, and
  retains its locale and theme.
- In Safari with VoiceOver, record the browser and OS versions and the spoken
  label, current value, expanded state, active option, and committed selection
  for each specimen. Verify that focus can continue through the surrounding
  form. Note the VoiceOver language used for Persian.
- Compare React, Vue, and Web event payloads, form values, and UI SDK state
  attributes. Record the Vue controlled reset as a binding-specific workaround.
  Keep all existing React exports, props and class hooks. Capture a Frame
  before-and-after check with no Sill scope applied.

Record each result with the binding, browser, platform, theme, direction,
viewport and relevant evidence. Close this stage when the open scenarios pass
or the maintainer accepts a documented upstream limitation with a bounded
impact on the pilot.

## 2. Extend the laboratory to Button

Start from the [current Button contract](../design-system/components/button.md),
stylesheet, stories, and existing docs example. Map the Sill action roles where
they fit the current variants. Keep any added role scoped in the shared styles.

- [ ] Existing Frame variants, component API, and focus appearance still pass.
- [ ] Sill specimens cover neutral and danger actions, focus, hover and pressed
  states, disabled and pending states, icon-only accessible names, and the
  supported densities with usable touch targets.
- [ ] Verify keyboard use and rendered contrast in both palettes. Exercise
  English and Persian labels at narrow widths and test directional icons in RTL.
- [ ] Record additional bindings only where their installed UI SDK parts
  support the same contract. Update the Button docs and coverage record.

## 3. Extend the laboratory to Field and Input

Start from the [Field](../design-system/components/field.md) and
[Input](../design-system/components/input.md) contracts. Verify the pair
together with existing label, guidance, and recovery anatomy.

- [ ] Validate associations for the label, description, required state and
  error. Check keyboard focus, read-only and disabled behavior, and form data.
- [ ] Check the three densities, touch targets, wrapping translations,
  mixed-script values, and bidirectional alignment at narrow widths and zoom.
- [ ] Verify readable error text and distinct focus and invalid states in
  both palettes. Preserve the existing Frame layout and public contracts.
- [ ] Update the component docs and run the relevant browser checks again
  with Select and Button in the same scope.

## Release boundary

This plan covers Hashti’s opt-in laboratory. It leaves product-site migrations
and a default theme change for separate decisions. The working branch can hold
local commits. Publishing packages, pushing, merging to main, or deploying
requires the maintainer’s authorization.
