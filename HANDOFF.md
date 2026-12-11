# START HERE — Hashti handoff (Sill release work)

*Last updated: 2026-12-11 17:1x (+0330). Written by Hermes at Ramin's request.
Standing rules live in [AGENTS.md](AGENTS.md) — read that first. This file is only
"where we are and what to do next".*

## Where this work actually is

- **Live branch:** `codex/sill-architecture-01`, in the Codex worktree
  `~/.codex/worktrees/sill-architecture-01/hashti`. 611 commits, working tree clean.
- **Not pushed:** 26 commits have no upstream. Nothing on this branch exists outside this
  laptop. Push requires the maintainer's authorization (AGENTS.md).
- **Stale:** `~/Documents/Projects/Personal/hashti` on `main` (102 commits). Its `DESIGN.md`
  still says "Cinder — Frame"; it has no `docs/adr/`, no `plans/sill-rollout.md`. Do not
  conclude the Sill work is missing because you opened that checkout.
- **Ignore:** `hashti-new` (older clone) and `hashti-next` (7-commit throwaway, no remote).
- Local backup: `~/backups/wip-snapshots/2026-12-11-hashti-sill-all.bundle` (verified, 38 refs).

## Read in this order

1. `AGENTS.md` — standing program rules, naming rule, component recipe, branching.
2. `plans/sill-rollout.md` — authoritative rollout status, stage by stage. It ends with the
   **December 11 component review**.
3. `DESIGN.md` — a compact index (design map) → `.impeccable/design-full.md` for detail.
4. `PRODUCT.md` — what Hashti is for: a personal component library applying Sill, validated
   in Ramin's own projects before any public release.
5. The Sill docs repo `~/Documents/Projects/Personal/sill` — intent, decisions, the 60-component
   catalog, and the release procedure. Figma wins on visuals, this repo wins on behaviour.

## State at handoff

Verified 2026-12-11: Dialog, Menu, Select, Field/Input and Button — fixes recorded with Figma
node links and Chromium evidence at 320 px, light and dark, Persian RTL.

- Dialog: viewport-safe scrolling, two compositions, 44 px dismissal target, Escape restores
  focus. Recorded recommendation: **body-only scrolling for long form/review dialogs** so the
  title and Close stay visible.
- Menu: mirrored RTL submenu cue, Left Arrow opens, Escape dismisses one level.
- Select: persistent check separated from keyboard highlight in Persian.
- Field/Input: invalid submission keeps the draft, shows guidance and error; 40 px fine-pointer,
  44 px coarse minimum.
- Button: width and focus held while pending; failure → recovery → successful retry.
- New gate: `scripts/check-sill-overlays.mjs` (117 lines), with the button and select checks
  extended to match. Docs grouped by task. Impeccable doctor: zero findings on `apps/docs`.

## Next action

From `plans/sill-rollout.md` and the Sill docs `status.md`:

1. **Keyboard-only traversal and screen-reader checks** through representative complete forms
   and overlays. Confirm focus order, focus restoration, and announcements for pending work,
   selection, and validation. ← **start here**
   Suggested shape: `scripts/check-sill-keyboard.mjs` beside `check-sill-overlays.mjs`,
   asserting tab order, focus return, and the announcement text for pending/selection/validation.
2. Maintainer visual sign-off on the updated Figma specimens (use the Dialog comparison for the
   body-scroll recommendation).
3. Cut React `0.0.1-alpha`, install in a clean app, verify dependency closure, tokens, CSS imports.
4. Roll out to Ramin first; announce only after maintainer authorization.

## How to verify before claiming anything works

```bash
bun run dev                                  # docs site on the dev server
node scripts/check-sill-button.mjs
node scripts/check-sill-select.mjs
node scripts/check-sill-overlays.mjs         # requires the dev server
bun design/sill/generate.mjs --check
bun run contrast
bun run lint:css
bun run test
bun run typecheck
```

**Trap:** run `typecheck` raw — `bun run typecheck` or `nx ... typecheck`. Never through `rtk`,
which has reported false-clean results on this machine. Check computed styles and viewport
bounds, not just class presence.

## Traps learned the hard way

- Tokens only in styles: `var(--hashti-*)`. Palette and density changes go in
  `design/sill/tokens.json`, then `bun design/sill/generate.mjs`.
- Preserve the public React API, `hashti-*` classes, and UI SDK state attributes. UI SDK owns
  interaction and accessibility semantics; read the installed binding's `docs/llms.txt` before
  changing its integration.
- Commit identity drift: `7926f5d` and `8fbf4d2` were authored with
  `ramin.rezaei@snapp.cab` instead of the mandated `ramin12207@gmail.com`. Every earlier commit
  is correct. Fix by amending before the branch is ever pushed, or leave it knowingly.
