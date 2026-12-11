# Hashti design system

Sill is Hashti’s visual language. Apply it to Hashti components by importing
the @hashti/styles package. Its [stylesheet entry](../packages/styles/index.css)
loads the shared styles. The same component classes and semantic variants
work in light and dark modes.

## Design authority

The approved Sill Architecture 01 direction is the baseline. Complete and
review the visual system in Figma before expanding component implementation:
foundations, the React component catalog, variants and states, both color
modes, density, responsive behavior, and English LTR and Persian RTL. Figma
comps record the approved visual decisions. The repository token source,
component CSS, and component contracts remain the implementation sources for
tokens, styles, and APIs respectively. The [Sill Design System file](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System)
contains the foundations, component showcases, and composition reviews.

## Colors

Use quiet, opaque surfaces and reserve Sill orange for identity. Neutral
primary actions have paired foreground and background colors in each mode.
Use blue for visible focus. Keep focus, selection, and current location
readable when they coincide with validation or destructive intent.

Canvas sits behind the component surface. Use spacing and subtle dividers
to group content. Give editable boundaries a stronger border than a divider.
Use the semantic error, warning, and success colors with explicit messages
and, where helpful, an icon. Verify the actual rendered color pair in each
state and mode.

## Typography and density

Sill uses a 4 px spacing grid and an 8 px control radius. Compact, balanced,
and comfortable control densities are 32, 40, and 48 px. Balanced is the
default. Target a 44 px minimum for interactive controls on coarse pointers.
Allow labels, values, and errors to wrap or grow.

The Latin font stack starts with Inter. The Persian stack uses Dana Variable
when available. Keep Persian tracking normal, retain joining and shaping,
and verify the font actually used. Use logical spacing and alignment. Isolate
mixed-direction values with `bdi` or `dir="auto"` and mirror icons that convey
direction.

## Components and states

- Use the neutral primary action for the main task. Use secondary and ghost
  treatments for lesser emphasis and danger treatments for destructive
  actions. Keep the existing semantic variants and size props.
- Place the label, guidance, control, and recovery in reading order. Keep
  guidance visible alongside associated error text. Reserve space for expected
  recovery in stable form layouts and let longer messages increase the height.
- Preserve the draft during pending and failed saves. Keep keyboard focus
  usable and give each failure an explicit next step near its cause.
- Give selected and current states explicit semantics and a visible signal.
  Verify selection together with keyboard focus.
- Name temporary surfaces, place initial focus deliberately, and return focus
  when they close. Carry mode, density, and language through overlay placement.
- Give enabled controls immediate hover and pressed feedback where applicable.
  Respect reduced motion and verify focus visibility in forced colors.

## Grid and spacing references

Use the 4 px Sill base unit for relationships inside components and between
related groups. The [Figma grid and spacing guide](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=25-3)
shows actual-size spacing swatches, layout margins, gutters, fluid columns,
and the difference between control height and the touch target.

| Review width | Columns | Outer margin | Gutter |
| --- | ---: | ---: | ---: |
| 320 px | 4 | 16 px | 8 px |
| 768 px | 8 | 24 px | 16 px |
| 1280 px | 12 | 32 px | 24 px |

These are Figma review layouts. Product layouts reflow according to their
available space and component CSS. Each component page pairs a numbered
anatomy diagram with English and Persian examples at 320 and 768 px. Keep
Latin identifiers, filenames, and URLs readable in the Persian layout.

## List and menu anatomy

Group related options under short labels. Use separators between groups
where spacing alone leaves the boundary unclear. Group labels and separators
stay outside the arrow-key sequence. Keep option labels aligned and reserve
space for indicators, icons, shortcuts, or submenu chevrons where they apply.

| Part | Select | Listbox | Menu |
| --- | --- | --- | --- |
| Trigger height | 32, 40, or 48 px by density, with a 44 px coarse-pointer minimum | Inline list | 44 px minimum |
| Item minimum height | Follows the trigger’s density and touch minimum | 40 px | 40 px |
| Item horizontal padding and gap | 12 px and 8 px | 12 px and 8 px | 12 px and 8 px |
| Group label padding, top / side / bottom | 4 / 12 / 4 px | 6 / 12 / 4 px | 6 / 12 / 4 px |

- **Highlight.** Pointer movement or arrow-key navigation can move the SDK’s
  item highlight where the SDK emits it. Select and Menu use pointer and
  keyboard highlight. Listbox uses focus for its item highlight. Keep the
  focused trigger distinct from the active item in the open list.
- **Selection.** Keep a check or equivalent indicator visible after the
  highlight moves to another item. Document both cues in the same example.
- **Disabled.** Use muted ink and a clear disabled state. A disabled item
  keeps its layout without gaining the highlight fill.
- **Commands.** Use menus for actions. Provide shortcut hints where they
  exist, and keep destructive actions visually distinct. Use Select or
  Listbox for choosing values.

## Showcase checklist

Use the [Button documentation](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=38-147)
as the worked example for a component page. Start with usage guidance, then
show supported behaviors and link to the editable anatomy, sizing and
responsive specimens. Include an implementation excerpt and a browser
checklist. Keep pending verification visible in the documentation.

- Show the actual component parts at supported sizes in both palettes. Use
  a single state comparison for states that share the same anatomy.
- Show a composed example when the component depends on nearby context.
  Include a label and recovery text for a field, grouped options for a list,
  or the trigger alongside a popup.
- Include measurements that explain alignment and interaction targets.
  Document the default and the exceptions. Keep touch target size distinct
  from the visible shape, especially for switches and checkboxes.
- Demonstrate keyboard focus with selection or validation when those cues
  can coincide. Review long text, dense content, and Persian RTL.
- Keep component geometry stable through loading and validation. Avoid
  using decoration or color alone to communicate status.

## Implementation and verification

[The token source](../design/sill/tokens.json) defines the Sill foundations.
[CSS conventions](../design/css-conventions.md) cover the component style
contract and [the interaction spec](../design/design-system.md) covers
composition and accessibility. Run `bun run contrast` for the palette and
check rendered states in light and dark, English LTR and Persian RTL, with
keyboard and touch. Record coverage in [the rollout plan](../plans/sill-rollout.md).
