# Hashti Sill rollout

**Status** Figma visual specification pending. Ramin is the first React
consumer. The public announcement follows internal validation.

[Sill](../design/sill/README.md) is Hashti’s visual language. The
[design decision](../docs/adr/0002-public-sill-direction.md) sets internal
use first. Verify Sill in the maintainer’s projects and preserve the React
API, Hashti part classes, and UI SDK behavior and state attributes.

## 0. Complete the Sill visual specification in Figma

The [Sill Design System file](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System)
contains the foundations and a dedicated design page for each of the 60
React docs entries, including all 55 components documented by the installed
UI SDK React binding. The family links below are indexes. Review the state
and variant drafts against the upstream parts and behaviors before approving
interaction, responsive layout, and localization coverage.

The [Lists and menus showcase](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=10-3)
covers group labels, separators, selection and highlight, search, multi-select,
menu shortcuts and submenus, validation, and Persian RTL. The [item-state table](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=17-922)
compares pointer hover, keyboard highlight, committed selection, combined
states, and disabled items with spacing notes for Select, Listbox, and Menu.

The [Switch](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=13-103),
[Calendar](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=14-56),
and [Label](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=14-1588)
show their anatomy in context. The revised
[Input](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=11-77),
[Textarea](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=11-324),
and [Number Input](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=11-569)
show full-width controls and six states in both palettes.

- [Forms and entry](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=6-3)
- [Selection and date](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=6-389)
- [Navigation and disclosure](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=6-904)
- [Overlays and feedback](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=6-1286)
- [Display and layout](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=6-1666)

Use the approved Sill Architecture 01 direction as the baseline. Complete and
review the foundations and the React component catalog, including variants,
interaction states, light and dark modes, all three densities, responsive
behavior, English LTR, and Persian RTL. Record reviewed visual decisions in
Figma and map approved tokens and styles into the repository sources. Resume
component styling after the visual specification is reviewed.

### Component documentation in Figma

All 60 component pages follow the [Button worked example](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=38-147).
Each guide includes usage, supported behaviors, visual specifications,
implementation and accessibility, and references. The family indexes open
these guides directly. The Figma audit confirmed all six sections per page,
373 linked component instances, and no clipped documentation text. The
implementation excerpts are references and the browser checklists track
verification separately.

### Responsive and interaction review

All 60 component pages have editable English LTR and Persian RTL specimens
at 320 and 768 px, plus numbered anatomy. The [grid and spacing guide](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=25-3)
also documents the 1280 px review layout. The Figma audit found all 240
preview frames and no specimen wider than its preview content area. Persian
examples use Vazirmatn where Dana is unavailable. Some technical strings and
untranslated copy remain in the specimens.

Chromium sampled all 60 local docs routes at 320 and 768 px under Persian RTL
and at 1280 px under English LTR. It found no page-level horizontal overflow.
Keyboard focus was sampled where the probe found a matching control. The
Preferences route did not expose a matching Hashti specimen, and the wide
Slider hover probe timed out.

Focused interaction checks confirmed Select and Menu pointer highlight,
arrow movement, and Escape focus return in both directions. Tabs and Calendar
responded to arrow keys in both directions. Switch responded to Space, and
Dialog Escape restored trigger focus. Listbox had no separate pointer-only
highlight, and its keyboard probe was inconsistent across runs. The existing
Select check passed. Full per-component keyboard traversal and screen reader
testing remain pending.


A focused 320 px Chromium check used long Persian labels and a mixed-direction
email in light and dark. Select and Menu now wrap long content and keep their
popups inside the viewport. Select's trigger has a pointer hover fill. Both
popups retained keyboard highlight and returned focus on Escape. Button's
documented async label composition held its size during activation.


The follow-up reviewed the remaining 57 React specimens in Chromium at 320 px
in both themes. It used long Persian content, mixed-direction identifiers and
file names, and component-specific keyboard and pointer checks. Static
components were checked for layout and readability. Narrow overlays and
option lists now wrap within the available width. Disclosure triggers show
hover feedback, and directional controls and range edges follow RTL. The
review checked representative states. Full keyboard traversal and screen
reader testing are still pending.

### December 11 component review

The December 11 review added a short-viewport Dialog comparison, a mirrored
RTL Menu submenu cue, a persistent check in the Persian React Select, and
component guidance in the docs. The Dialog comparison holds the content and
initial focus constant. Prefer a scrolling body with the title and dismissal
visible for longer review and form flows. The shared viewport cap also makes
the whole-panel composition scrollable.

Chromium verified both Dialog compositions at 320 × 400 and 320 × 568 in
light and dark, with 44 px dismissal targets, visible keyboard stops, and
Escape focus return. It also verified the Menu submenu key and cue, a
selected Select option beside a different keyboard highlight, retained field
input on invalid submission, and Button pending, failure, and retry.
Figma comparisons are linked from the standalone Sill release guide.
Screen reader announcements and end-to-end keyboard traversal remain
release checks.

## 1. Update UI SDK and keep the catalog working

Installed versions are Core, React, and Vue `0.1.0-beta.24` and Web
Components `0.1.0-beta.23`. Before changing a component, read the installed
binding’s entry points and component docs under `node_modules/@ui-sdk/<binding>/docs/`.
Use the locked package versions when reporting verification.

The [Select pilot ADR](../docs/adr/0001-sill-select-pilot.md) preserves the
earlier results. Its examples and browser script remain available for
regression checks. Review Hashti’s labeling, visible focus, contrast, RTL, and
responsive layout during normal component work.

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

`bun run contrast` checks the Sill palette. Verify rendered role combinations
in both palettes during component work.

Current verification covers the default Select at 320 and 1280 px in
Chromium, the existing React, Vue, and Web Component Select examples, and
light, dark, and system colors on Button and Input at a narrow touch
viewport. Both controls retained a 44 px minimum there. The contrast audit
now reads the active role aliases. Dark muted text uses `#b4b4bd` to meet
the existing content contrast target.

### Packed React consumer

The [Dalan settings example](../examples/dalan-settings/README.md) builds
from local Hashti tarballs installed outside the workspace. All 61 CSS
imports resolve within the installed styles package. Chromium at 320 and
1280 px verified required-title validation and focus, keyboard selection,
saved settings after reload, and Persian RTL with dark Sill styles.

Dalan’s existing conversion screen still uses earlier Hashti APIs, including
its original theme values and vendored CSS. The isolated example provides a
tested form before the actual converter integration.

## 2. Button

Button uses the Sill action and danger roles, hover fill, 8 px
corners, and the 120/200 ms interaction timings. The existing seven
semantic variants and UI SDK interaction contract remain available.

- The committed baseline has a Chromium check for all seven variants at rest,
  on hover, and while pressed in both palettes. Its lowest measured text
  contrast was 5.00:1.
- The current refinement adds explicit Saving and Exporting labels with
  separate 14 px spinners, a centered fallback spinner, and stronger primary
  and danger feedback. Review the rendered appearance and geometry against
  the Figma specification, including the danger-tertiary border during the
  default pending state. The [Button draft](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=4-45)
  covers rest, hover, pressed, and labeled pending for primary, secondary,
  and danger at balanced density in both themes.
- The [Button coverage draft](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=5-64)
  compares rest, keyboard focus, and disabled states for all seven variants
  in both themes. It also shows all three control heights and a Persian RTL
  example using Vazirmatn while Dana is unavailable in Figma.
- The [Button size matrix](https://www.figma.com/design/njHEz2jTXpjyjsPXt46msn/Sill-Design-System?node-id=10-3860)
  compares the seven variants at 32, 40, and 48 px in both themes.
- The [Button docs](../apps/docs/content/docs/button.mdx) cover Persian RTL and
  a named icon-only action. Icon-only Button uses an explicit marker and is
  square at each size; at 320 px on a coarse pointer it measures at least
  44 × 44 px and the page fits. Balanced sizes measure 32/40/48 px.

With `bun run dev` running, use `node scripts/check-sill-button.mjs` to
repeat the pending, keyboard, Persian typography, and touch checks after the
Figma review and any resulting adjustments.
See the [Button contract](../design-system/components/button.md) for
composition and accessibility guidance.

## 3. Establish Field and Input

Start from the [Field](../design-system/components/field.md) and
[Input](../design-system/components/input.md) contracts. Verify the pair
together with existing label, guidance, and recovery anatomy.

- [ ] Validate associations for the label, description, required state and
  error. Check keyboard focus, read-only and disabled behavior, and form data.
- [ ] Check the three densities, touch targets, wrapping translations,
  mixed-script values, and bidirectional alignment at narrow widths and zoom.
- [ ] Verify readable error text and distinct focus and invalid states in
  both palettes. Preserve existing layout and public contracts.
- [ ] Update the component docs and run the relevant browser checks again
  with Select and Button together.

## Future React alpha

Prepare this stage when public release work begins.

- Target `0.0.1-alpha` with React as the only supported integration. Prepare
  `@hashti/react` and a self-contained `@hashti/styles` entry. Test both
  packages and their transitive workspace dependencies from a clean React
  consumer.
- Verify that the packed stylesheet includes its generated tokens and that
  every stylesheet import resolves within the installed package.
- Publish docs that state the verified alpha component coverage. Broader
  framework integrations are future work and depend on verified upstream
  bindings.
- Package publication, push, and deployment require maintainer authorization.
