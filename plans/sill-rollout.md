# Hashti Sill rollout

**Status** Internal Sill rollout first. A public announcement is a future milestone.

[Sill Architecture 01](../design/sill/README.md) governs public Hashti.
[ADR 0002](../docs/adr/0002-public-sill-direction.md) records the current
product direction. Validate Sill in the maintainer’s projects. Frame is the
current implementation baseline. Preserve
existing public React APIs, Hashti part classes, and UI SDK behavior and
state attributes as the visual system moves to Sill.

## 1. Update UI SDK and keep the catalog working

Installed versions are Core, React, and Vue `0.1.0-beta.24` and Web
Components `0.1.0-beta.23`. Before changing a component, read the installed
binding’s entry points and component docs under `node_modules/@ui-sdk/<binding>/docs/`.
Use the locked package versions when reporting verification.

The [Select pilot ADR](../docs/adr/0001-sill-select-pilot.md) preserves the
earlier results. Its examples and browser script remain available for
regression checks. There is no separate Select acceptance gate before
Button or Field/Input. Review Hashti’s labeling, visible focus, contrast,
RTL, and responsive layout during normal component work.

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

`bun run contrast` checks Frame. Verify Sill’s rendered role combinations
in both palettes during component work.

## 2. Establish Button

Start from the [current Button contract](../design-system/components/button.md),
stylesheet, stories, and existing docs example. Map the Sill action roles where
they fit the current variants. Keep any added role scoped in the shared styles.

- [ ] Existing Frame variants, component API, and focus appearance still pass.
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
  both palettes. Preserve the existing Frame layout and public contracts.
- [ ] Update the component docs and run the relevant browser checks again
  with Select and Button in the same scope.

## Future React alpha

Prepare this stage when public release work begins.

- Target `0.0.1-alpha` for the public launch packages. Prepare `@hashti/react`
  and a self-contained `@hashti/styles` entry. Test the packed packages and
  any transitive workspace dependencies from a clean React consumer.
- Make Sill the default in the alpha and provide an explicit Frame
  compatibility option. Verify the default and compatibility paths against
  the same React component APIs.
- A package dry run includes `index.css` and component styles, while its
  imports of Frame and Sill tokens point outside the archive. Make those
  imports resolve from the installed package before claiming npm usability.
- Publish docs that state the verified alpha component coverage. Broader
  framework integrations are follow-on work, using the same styles package
  and upstream UI SDK parts.
- Package publication, push, and deployment require maintainer authorization.
