# Misalignment Tasks

## [x] Task 1: Unify Light Mode Contract Across Layers
- Problem: `preview/` defines canonical dark-only + non-canonical light explorations, while `screens/` exposes production light mode toggles and `ui_kits/` has no explicit theme contract.
- Files:
  - `preview/*.html`
  - `screens/theme.js`
  - `screens/dashboard-v2.html`
  - `screens/strategy.html`
  - `screens/holdings.html`
  - `ui_kits/app/index.html`
- Action:
  - Decide one contract and encode it consistently:
    - Option A: Dark-only canonical system (keep light as clearly experimental only), or
    - Option B: Official dual-theme support (dark + light) across all layers.
  - Update labels, toggles, and docs to match the chosen contract.
- Acceptance criteria:
  - No file implies a different theme policy than the others.
  - Theme behavior and labels are consistent in `preview/`, `screens/`, and `ui_kits/`.

## [x] Task 2: Tokenize Fonts and Remove Hardcoded Font Drift
- Problem: `preview/` primarily uses font tokens, while `screens/` and `ui_kits/` include hardcoded family stacks (`Inter`, `JetBrains Mono`, `system-ui`).
- Files:
  - `colors_and_type.css`
  - `screens/dashboard-v2.html`
  - `screens/strategy.html`
  - `screens/holdings.html`
  - `ui_kits/app/components/*.jsx`
- Action:
  - Replace hardcoded font-family values with `var(--font-display)`, `var(--font-body)`, and `var(--font-mono)`.
  - Keep tabular numeric rules for financial values wherever data is rendered.
- Acceptance criteria:
  - Font families are sourced from token variables in all 3 layers.
  - Financial values consistently use mono + tabular numerics.

## [x] Task 3: Centralize Token Source Instead of Per-File Style Drift
- Problem: `preview/` consumes shared `colors_and_type.css`, while `screens/` duplicate local token blocks and `ui_kits/` still has hardcoded color values.
- Files:
  - `colors_and_type.css`
  - `screens/dashboard-v2.html`
  - `screens/strategy.html`
  - `screens/holdings.html`
  - `ui_kits/app/components/*.jsx`
- Action:
  - Refactor `screens/` to import and use shared token definitions.
  - Replace hardcoded hex/rgba values in `ui_kits/` with token variables where applicable.
- Acceptance criteria:
  - Shared tokens are the single source of truth.
  - Color or spacing updates in `colors_and_type.css` propagate without per-file patching.

## [x] Task 4: Enforce Accent Policy Consistency
- Problem: Canonical system specifies gold as primary accent, but `screens/` strategy visualizations include additional saturated accent colors.
- Files:
  - `screens/strategy.html`
  - `screens/dashboard-v2.html`
  - `DESIGN.md`
- Action:
  - Implement Option A:
    - Gold-only for interactive/system accents.
    - Constrained non-gold palette allowed only for strategy data-series identity.
  - Implement the chosen rule in both spec and UI.
- Acceptance criteria:
  - Accent usage in product screens matches documented policy.
  - No undocumented accent color appears in production-facing screens.

## [x] Task 5: Align Component Semantics with Design-System Voice
- Problem: Some UI surfaces use emoji-based controls/icons and non-token micro-styles that conflict with system voice and anti-pattern rules.
- Files:
  - `ui_kits/app/components/App.jsx`
  - `screens/dashboard-v2.html`
  - `screens/strategy.html`
  - `screens/holdings.html`
  - `DESIGN.md`
- Action:
  - Replace emoji controls/icons with text labels or consistent iconography.
  - Remove decorative/non-system styling patterns and bind remaining styles to DS tokens.
- Acceptance criteria:
  - No emoji UI controls in canonical app surfaces.
  - Component language and styling are consistent with design-system rules.

## [x] Task 6: Add Alignment Verification Checklist
- Problem: Regressions can reappear without a shared review checklist.
- Files:
  - `misalignments.md` (this file)
  - `README.md` or `SKILL.md` (choose one as the canonical process location)
- Action:
  - Add a short pre-merge checklist for theme contract, token usage, font token usage, accent policy, and component voice.
  - Include explicit checks for `preview/`, `screens/`, and `ui_kits/` parity.
- Acceptance criteria:
  - A reviewer can validate alignment in under 5 minutes using one checklist.
  - Checklist is referenced in team-facing docs.

### Alignment Verification Checklist (5-minute pass)
- [x] **Theme contract parity:** `preview/`, `screens/`, and `ui_kits/` all describe and implement the same dual-theme contract (dark-primary, light-supported).
- [x] **Token import parity:** canonical `screens/*.html` and `ui_kits/app/index.html` import `colors_and_type.css` directly.
- [x] **Font token parity:** no hardcoded family stacks in canonical surfaces; use `var(--font-display|--font-body|--font-mono)`.
- [x] **Financial data typography:** currency/percent/quantity values render with `--font-mono` + `font-variant-numeric: tabular-nums`.
- [x] **Accent policy parity:** interactive/system accents use gold tokens; non-gold accents appear only as approved `--series-*` data-series identity colors.
- [x] **Component voice parity:** no emoji controls/icons in canonical `screens/` + `ui_kits/`; controls use text or consistent SVG icons.
- [x] **Layer consistency spot-check:** compare one feature module across all layers (`preview/components*`, `screens/*`, `ui_kits/app/components/*`) for matching shape, spacing, border, and state behavior.
