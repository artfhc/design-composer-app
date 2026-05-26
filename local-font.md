# Local Font Setup Checklist (ComposerAlgo)

## Goal
Make typography deterministic by self-hosting brand fonts and routing all surfaces through design tokens.

## 1) Add font files
- Create `assets/fonts/` if missing.
- Add Inter and JetBrains Mono `.woff2` files (recommended weights):
  - `Inter-Variable.woff2` (or static: 400, 500, 600, 700)
  - `JetBrainsMono-Regular.woff2`
  - `JetBrainsMono-SemiBold.woff2`
  - `JetBrainsMono-Bold.woff2`

## 2) Define `@font-face` in shared token file
- File: `colors_and_type.css`
- Add `@font-face` entries at the top:
  - `font-family: 'Inter';`
  - `font-family: 'JetBrains Mono';`
  - `font-display: swap;`
  - `src: url('./assets/fonts/<file>.woff2') format('woff2');`

## 3) Keep token mapping canonical
- In `colors_and_type.css`, ensure:
  - `--font-display: 'Inter', ...;`
  - `--font-body: 'Inter', ...;`
  - `--font-mono: 'JetBrains Mono', ...;`

## 4) Ensure all entry points load shared tokens
- Verify these files include `colors_and_type.css`:
  - `preview/*.html`
  - `screens/*.html`
  - `ui_kits/app/index.html`

## 5) Remove hardcoded font-family drift
- Replace hardcoded stacks in components/screens with token vars:
  - `var(--font-display)`
  - `var(--font-body)`
  - `var(--font-mono)`

## 6) Decide CDN fallback policy
- Option A: Local-only (recommended for deterministic rendering).
- Option B: Keep Google Fonts as fallback during migration, then remove.

## 7) Verify in both themes
- Check dark and light mode in:
  - `screens/dashboard-v2.html`
  - `screens/strategy.html`
  - `screens/holdings.html`
  - key `preview/` specimen pages
- Confirm visual parity for numerics (tabular mono) and headings/body hierarchy.

## 8) Quick validation commands
- Find hardcoded font-family usage:
  - `rg -n "font-family" screens ui_kits preview`
- Find direct Inter/JetBrains references (should mostly be in token file):
  - `rg -n "Inter|JetBrains" screens ui_kits preview colors_and_type.css`

## 9) Done criteria
- No missing-font warning in Open Design.
- Typography renders consistently across `preview/`, `screens/`, and `ui_kits/`.
- Font changes are made in one place (`colors_and_type.css`) and propagate everywhere.
