# ADR 0001 · Select integration pilot

**Status** Superseded by [ADR 0002](0002-public-sill-direction.md).

**Date** 2026-12-08

Select was the first Sill integration. Hashti reused UI SDK state, keyboard
interaction, typeahead, focus, events, and accessibility behavior. Its React,
Vue, and Web Component examples used shared CSS, Hashti part classes, and
upstream attributes. Each example followed the framework’s native binding and
event conventions.

The pilot used UI SDK `0.1.0-beta.13`. Chromium checks covered keyboard
navigation, disabled options, Escape and focus restoration, Latin and Persian
typeahead, light and dark modes, density, reduced motion, popup sizing, and
form reset at 320 and 1280 px. A separate smoke check covered touch selection
and dismissal, 44 px coarse-pointer targets, the rendered Dana font, and axe
checks for closed specimens. These results describe the pilot’s installed
versions.

The Select examples and their browser check remain available for regressions.
See [the rollout plan](../../plans/sill-rollout.md) for current work.
