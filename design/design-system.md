# Hashti interaction and component specification

[DESIGN.md](../DESIGN.md) defines Sill’s appearance. The
[Sill foundations](sill/README.md) define mode, density, and token generation.
[CSS conventions](css-conventions.md) cover the package entry point and style
contract. The rendered catalog and installed UI SDK contracts are the sources
for each component’s API and behavior.

## Ownership and composition

- UI SDK and native elements own primitive interaction and state. Hashti
  supplies composition, styling, names and messages, and the `hashti-*` class
  contract. Applications own domain rules, persistence, authorization, and
  request lifecycle.
- Use the existing controlled and uncontrolled conventions and the
  primitive’s typed values and callbacks. Keep the existing React exports,
  prop names, and slot semantics. Document which element receives classes,
  refs, attributes, and styles.
- Keep ordinary labeled fields short to compose. Expose meaningful parts
  while preserving IDs, handlers, refs, and behavior when callers customize
  the rendering. Keep upstream `data-slot` names intact.
- Use `data-variant` for component emphasis or intent, `data-size` for
  component sizing, and UI SDK state attributes where emitted. Refer to
  [UI SDK patterns](ui-sdk-patterns.md) for the applicable states and parts.

## Shared interaction states

| State | Requirement |
| --- | --- |
| Default | The purpose, value, and available action are clear without hovering. |
| Hover and pressed | Give immediate feedback on enabled controls and preserve layout and hit targets. |
| Focus-visible | Mark the active control distinctly even when it is also selected or invalid. |
| Selected, mixed, or current | Convey checked, selected, or current semantics and use a visible indicator. |
| Invalid | Associate recovery text with the control and keep applicable guidance visible. |
| Read-only | Keep the value legible and, where supported, copyable. |
| Disabled | Use the correct native or ARIA semantics and explain prerequisites nearby when needed. |
| Pending | Prevent duplicate activation, retain useful focus, and keep the operation identifiable. |
| Empty, failed, or unavailable | Explain the state and provide a relevant next action. Preserve drafts where recovery is possible. |

## Forms and recovery

- Present label, guidance, control, and recovery in reading order. Give
  descriptions and errors distinct associations. Label pending, required,
  invalid, and read-only states so their meaning remains clear.
- Keep errors local to the field. Focus the first invalid control on a
  failed submit, then clear or update individual errors according to the
  form’s validation policy.
- Place service errors beside the form action with a retry path. Preserve
  the draft and make the result of the attempt clear. Announce progress,
  completion, or consequential failure without repeating the same message
  in competing live regions.
- Reserve space for expected recovery where form stability matters. Let
  longer errors grow. Check that long labels, descriptions, and values
  remain readable as the form stacks.
- Choose a checkbox for a preference committed with Save. Use a switch
  for a setting that takes effect immediately.

## Overlays and language

Name modal tasks, choose an intentional initial focus, close the innermost
surface first, and verify focus return. Check scrolling and collision at
narrow widths. Preserve access to actions and visible focus inside scrollable
surfaces.

`Theme` applies the resolved mode and supplies a container for React
overlays. Preserve theme, density, `lang`, and `dir` wherever the overlay
renders. Check an open overlay during a mode change and verify keyboard
operation when an overlay contains another popup.

Use logical properties and show translated messages as complete strings.
Verify real English LTR and Persian RTL content, including mixed-direction
identifiers. Allow text to wrap and retain meaningful Unicode joiners, input
composition, clipboard behavior, and autofill. Use locale-aware formatting
and isolate mixed-direction values with native bidi elements where needed.

## Accessibility and verification

- Target WCAG 2.2 AA. Assess names, roles, state, descriptions, error
  relationships, landmarks, and headings. Test keyboard operation and
  relevant tasks with assistive technology alongside automated scans.
- Use 4.5:1 for normal text, 3:1 for qualifying large text, and 3:1 for
  required non-text control and state indicators. Verify the actual rendered
  pairs in the applicable states in both modes.
- Verify hit targets at compact, balanced, and comfortable densities. Check
  that coarse-pointer targets have a 44 px minimum and that controls grow
  with text where needed.
- Check keyboard focus, reflow around 320 CSS px, text resizing to 200%,
  browser zoom, text spacing, forced colors, and reduced motion. Provide
  keyboard alternatives for drag tasks and verify focus restoration for
  virtualized collections and remove actions.
- Record the component, installed binding, rendered states, modes, locales,
  and outstanding manual checks in the
  [rollout plan](../plans/sill-rollout.md). Match support claims to verified
  coverage.
