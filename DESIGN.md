# Hashti design system

Sill is Hashti’s visual language. Import `@hashti/styles` to apply it to
Hashti components. The same component classes and semantic variants work in
light and dark modes.

## Design authority

The approved Sill Architecture 01 direction is the baseline. Complete and
review the visual system in Figma before expanding component implementation:
foundations, the React component catalog, variants and states, both color
modes, density, responsive behavior, and English LTR and Persian RTL. Figma
comps record the approved visual decisions. The repository token source,
component CSS, and component contracts remain the implementation sources for
tokens, styles, and APIs respectively. The [Sill Design System file](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System)
contains the foundations and Button review drafts.

## Color and surfaces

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

## Implementation and verification

[The token source](design/sill/tokens.json) defines the Sill foundations.
[CSS conventions](design/css-conventions.md) cover the component style
contract and [the interaction spec](design/design-system.md) covers
composition and accessibility. Run `bun run contrast` for the palette and
check rendered states in light and dark, English LTR and Persian RTL, with
keyboard and touch. Record coverage in [the rollout plan](plans/sill-rollout.md).
