---
sourcesHash: 4ab4e67712b8f09a39e9942dc2162529dfe52595e679a09c592e6566c702da0c
id: button
description: >-
  Invoke one immediate action or navigate to one destination through a
  Hashti-styled native button, with pending and disabled states handled by
  ui-sdk.
status: discoverable
sources:
  - packages/react/src/button/button.tsx
  - packages/styles/src/button.css
examples:
  - apps/docs/content/docs/button.mdx
---

# Button

## Purpose

Runs one immediate action — submit, save, open — through a native `button`, or
navigates when it renders as a link via ui-sdk's `render`. The Hashti wrapper
adds the `hashti-button` class and `data-variant`/`data-size` so appearance
lives entirely in `@hashti/styles`.

## When to use

- The user performs one action with one press: submit a form, confirm, open a
  panel. ui-sdk docs: "Run an action, show that it's working, and keep it
  reachable when disabled."
- The action may take time: return a Promise from `onClick` and the button
  stays pending, so a form can't submit twice.
- For navigation, render a link through ui-sdk's `render` prop rather than
  nesting a link inside a button.

## When not to use

- The control toggles a setting on/off — use [switch](switch.md).
- The control chooses from a list — use [select](select.md) or
  [menu](menu.md).
- A plain click handler with no pending/disabled needs: per ui-sdk docs, "For
  a plain click handler, a native `button` is enough."

## Public API

- `variant`: `"primary"` (default) | `"secondary"` | `"tertiary"` | `"ghost"` |
  `"danger"` | `"danger-tertiary"` | `"danger-ghost"`. Hashti-added, emitted as
  `data-variant`. Choose primary for the page's main action, secondary/
  tertiary/ghost for descending emphasis, `danger*` for destructive actions.
- `size` accepts `"sm"`, `"md"` (default), or `"lg"` and is emitted as
  `data-size`. The default size follows inherited density. At balanced density,
  the minimum heights are 32, 40, and 48 px respectively. Explicitly mark an
  icon-only Button with `data-icon-only`; its dimensions are square at each
  size, and at least 44 × 44 px on coarse pointers (48 × 48 px when large).
  `aria-label` alone does not
  imply icon-only layout.
- All other props forward to ui-sdk `Button`: `disabled`,
  `focusableWhenDisabled`, `type` (`"button"` default), `pendingAnnouncement`,
  `render`, native button attributes. See
  `node_modules/@ui-sdk/react/docs/components/button.md`.
- Children provide the visible label. Give an icon-only Button its accessible
  name through `aria-label` and explicitly set `data-icon-only`.

## Behaviour and states

ui-sdk emits `data-slot="button"`, `data-disabled` when disabled, and
`data-pending` while the Promise returned by `onClick` is running.

Hashti styles the variants with Sill action roles, an 8 px radius, and a
visible blue keyboard focus outline. Hover changes the fill, and the button
scales briefly when pressed. Reduced motion removes the press scale and the
default spinner animation.

Pending Button shows a 14 px spinner in place of its visible label while
preserving the accessible name and focus. To swap visuals, mark descendants
`data-show="idle"` and `data-show="pending"`.
Hashti shows the marked content in the corresponding state. Providing custom
pending content replaces the spinner. A stable label keeps the action
identifiable while the visual changes. For icon-only Buttons, the fallback
spinner replaces the visible icon while pending; the accessible name remains.

Set `lang="fa"` on the Button or its scope to use the Persian font stack and
normal tracking. Direction follows `dir`. Mark directional icons with
`data-mirror` so Hashti mirrors them in RTL.

## Observable promises

- Per ui-sdk docs: "Return a Promise from `onClick` to keep the button pending
  until it settles. The button keeps focus and ignores further presses while it
  waits."
- Per ui-sdk docs: after one second pending, screen readers hear the
  `pendingAnnouncement` message ("Loading" by default; empty string silences).
- Per ui-sdk docs: `focusableWhenDisabled` "keeps a disabled button in the tab
  order with `aria-disabled` instead of the native attribute", so it can host a
  tooltip explaining why.

## Accessibility

The native `button` or link role comes from ui-sdk. Use a meaningful label and
set `pendingAnnouncement` in the label's language for slow actions. Use
`focusableWhenDisabled` when keyboard users need to reach a disabled Button
and find an explanation.
