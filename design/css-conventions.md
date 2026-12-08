# CSS conventions

Hashti styles the shared class contract and UI SDK state attributes.
See [DESIGN.md](../DESIGN.md) for Sill’s visual specification.

## Two layers

`packages/styles/index.css` orders the `hashti.tokens` and
`hashti.components` layers. The tokens layer supplies color mode, density,
and shared component values. Add any additional layer to the ordered layer
statement before assigning styles to it.

Sill foundations are authored in [`sill/tokens.json`](sill/tokens.json) and
packaged with the catalog extensions in `packages/styles/src/tokens.generated.css`.
The extensions are authored in `design/tokens.css`. The styles package applies the Sill role mappings
globally. Component selectors consume the `--hashti-*` roles. See the
[Sill foundations](sill/README.md) for settings and regeneration commands.

## One file per component

Component styling lives in `packages/styles/src/<name>.css` and must be imported from
`packages/styles/index.css` under `hashti.components`. A stylesheet that nothing imports is
invisible.

## Class contract

`hashti-<block>` for the component root and simple parts, `hashti-<block>__<element>` for the
elements of a compound part. Every part also carries ui-sdk's `data-slot`, which is additive and
never renamed.

Modifiers are attributes, never class suffixes. There is no `hashti-button--primary`:

```
data-variant="primary|secondary|tertiary|ghost|danger"   data-size="sm|md|lg"   data-kind="info|success|warning|error"
```

## Styling state

State comes in two kinds, and the stylesheet keys on both where both exist:

- **UI SDK data attributes** include `data-pressed`, `data-selected`,
  `data-disabled`, `data-open`, `data-invalid`, and `data-pending`.
  Use the attributes the relevant primitive emits.
- **CSS pseudo-classes** cover browser states such as `:hover` and
  `:focus-visible`.

The shipped pattern for hover on interactive controls guards the pseudo-class so touch devices
never get sticky hover paint, with the attribute additive:

```css
@media (hover: hover) {
  .hashti-button[data-variant="primary"]:hover:not([data-disabled]) { … }
}
```

`link.css` ships both forms unguarded (`:is(:hover, :active)` plus `[data-hovered]`/
`[data-pressed]`) because a link's hover feedback is text decoration, not a fill.

Keyboard focus is the only thing that paints a ring, always on `:focus-visible` /
`[data-focus-visible]`, `2px` at `2px` offset (action controls `3px`), and never as a `box-shadow`
glow.

Composite group controls — a wrapper whose whole surface answers while an inner control holds
keyboard focus — use `:has(:focus-visible)`. `password-input`, `number-input`, `otp-input`,
`combobox`, and `slider` are the reference (`password-input` scopes its `:has` to the control's
class, the others use the bare pseudo-class).

## Values come from tokens

- Colours, spacing, radii, durations and type roles are `var(--hashti-*)`. A raw non-color value in
  a component stylesheet is a bug; a hex value is a bug unless it is a documented legacy fallback.
- Component CSS may target only `hashti-*` class names and ui-sdk's data attributes (`data-open`,
  `data-selected`, `data-highlighted`, `data-invalid`, …) and `data-slot`. No React DOM specifics,
  no inline-style contracts, no JS-in-CSS coupling — `@hashti/styles` must stay usable verbatim by
  future Vue/Svelte packages.
- Durations come from the ladder: `--hashti-duration-fast-01` (130ms), `fast-02` (175),
  `moderate-01` (230), `moderate-02` (310), `slow-01` (410), `slow-02` (730).

## Consumers styling our parts

Consumers style `[data-slot="…"]` when they need anatomy without depending on our class names.
`data-slot` is additive: it never replaces a class.

## Known proposal: invalid state keys on `data-invalid` only

CSS should key invalid state on `[data-invalid]` only. Wrappers own the mapping from
`aria-invalid` to `data-invalid`, so a plain HTML consumer sets one attribute and both the
a11y tree and the stylesheet agree. Deferred: the React wrappers don't do this mapping yet, and
adding it is React work, not CSS work. Until then component CSS keys on whatever ui-sdk emits.

Every component stylesheet must be imported from the package entry.
