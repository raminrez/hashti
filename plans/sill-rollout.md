# Hashti Sill rollout

**Status** Internal Sill rollout first. A public announcement is a future milestone.

[Sill](../design/sill/README.md) is Hashti’s visual language. The
[design decision](../docs/adr/0002-public-sill-direction.md) sets internal
use first. Verify Sill in the maintainer’s projects and preserve the React
API, Hashti part classes, and UI SDK behavior and state attributes.

## 1. Update UI SDK and keep the catalog working

Installed versions are Core, React, and Vue `0.1.0-beta.24` and Web
Components `0.1.0-beta.23`. Before changing a component, read the installed
binding’s entry points and component docs under `node_modules/@ui-sdk/<binding>/docs/`.
Use the locked package versions when reporting verification.

The [Select pilot ADR](../docs/adr/0001-sill-select-pilot.md) preserves the
earlier results. Its examples and browser script remain available for
regression checks. Review Hashti’s labeling, visible focus, contrast, RTL, and responsive
layout during normal component work.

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

## 2. Establish Button

Start from the [current Button contract](../design-system/components/button.md),
stylesheet, stories, and existing docs example. Use the Sill action roles
with the existing semantic variants.

- [ ] Existing semantic variants and component API work with visible focus.
- [ ] Sill specimens cover neutral and danger actions, focus, hover and pressed
  states, disabled and pending states, icon-only accessible names, and the
  supported densities with usable touch targets.
- [ ] Verify keyboard use and rendered contrast in both palettes. Exercise
  English and Persian labels at narrow widths and test directional icons in RTL.
- [ ] Update the Button docs and internal coverage record.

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

- Target `0.0.1-alpha` for the public launch packages. Prepare `@hashti/react`
  and a self-contained `@hashti/styles` entry. Test the packed packages and
  any transitive workspace dependencies from a clean React consumer.
- Verify that the packed stylesheet includes its generated tokens and that
  every stylesheet import resolves within the installed package.
- Publish docs that state the verified alpha component coverage. Broader
  framework integrations are follow-on work, using the same styles package
  and upstream UI SDK parts.
- Package publication, push, and deployment require maintainer authorization.
