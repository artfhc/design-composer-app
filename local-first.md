# Local-First Font Checklist (ComposerAlgo)

## Goal
- [ ] Make typography deterministic by self-hosting fonts and routing all surfaces through shared tokens.

## Setup
- [x] Create `assets/fonts/` if missing.
- [x] Add `Inter-Variable.woff2` (or static 400/500/600/700).
- [x] Add `JetBrainsMono-Regular.woff2`.
- [x] Add `JetBrainsMono-SemiBold.woff2`.
- [x] Add `JetBrainsMono-Bold.woff2`.

## Shared Token File
- [x] In `colors_and_type.css`, add `@font-face` for `Inter`.
- [x] In `colors_and_type.css`, add `@font-face` for `JetBrains Mono`.
- [x] Set `font-display: swap` on all local font-face entries.
- [x] Set `src: url('./assets/fonts/<file>.woff2') format('woff2')` correctly.

## Canonical Font Tokens
- [x] Ensure `--font-display` maps to `Inter` stack.
- [x] Ensure `--font-body` maps to `Inter` stack.
- [x] Ensure `--font-mono` maps to `JetBrains Mono` stack.

## Entry-Point Wiring
- [x] `preview/*.html` loads `../colors_and_type.css`.
- [x] `screens/*.html` loads `../colors_and_type.css`.
- [x] `ui_kits/app/index.html` loads `../../colors_and_type.css`.

## Drift Cleanup
- [x] Replace hardcoded `font-family` with `var(--font-display)` where appropriate.
- [x] Replace hardcoded `font-family` with `var(--font-body)` where appropriate.
- [x] Replace hardcoded `font-family` with `var(--font-mono)` for financial values.

## Policy
- [x] Choose fallback policy: local-only or temporary Google Fonts fallback.
- [x] If fallback is temporary, create a removal date/task.

- [x] Policy decision: local-only font policy is active for canonical artifacts (`preview/`, `screens/`, `ui_kits/`).
- [x] No Google Fonts CDN dependency in canonical entry points.
- [x] Temporary fallback removal task: N/A (fallback not adopted).

## Validation
- [x] Run: `rg -n "font-family" screens ui_kits preview`.
- [x] Run: `rg -n "Inter|JetBrains" screens ui_kits preview colors_and_type.css`.
- [ ] Verify no missing-font warning in Open Design.
- [ ] Verify dark mode typography in dashboard/strategy/holdings.
- [ ] Verify light mode typography in dashboard/strategy/holdings.
- [x] Verify tabular numeric alignment for all financial values.

## Done Criteria
- [ ] Fonts render consistently across `preview/`, `screens/`, and `ui_kits/`.
- [ ] `colors_and_type.css` is the single source of truth for typography.
- [ ] No unresolved missing-brand-font warning remains.
