# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Type

This is a **static design system package** for ComposerAlgo (a dark-luxury Android finance app). It has no build step, no package manager, and no test runner. All artifacts are plain HTML, CSS, and JSX loaded directly in the browser.

## Running Things

- **Preview pages:** Open any `preview/*.html` directly in a browser.
- **Screens:** Open `screens/*.html` directly. Some load `screens/theme.js` which uses `localStorage`, so a simple HTTP server is useful for cross-tab theme sync:
  ```bash
  python3 -m http.server 8000
  ```
- **UI kit:** Open `ui_kits/app/index.html` in a browser. It loads React 18 and Babel from CDN — no build step.
- **Fonts:** Self-hosted under `assets/fonts/`. References in `colors_and_type.css` expect the font files to exist at the paths declared there.

## Architecture

The repo is organized in four layers, from canonical source outward:

1. **`source_examples/`** — Canonical Kotlin source snapshots (`Color.kt`, `Type.kt`, `Theme.kt`, `Shape.kt`, `Dimens.kt`, `GlassmorphismCard.kt`). These are the ground-truth for tokens. Do not edit them.
2. **`colors_and_type.css`** — The shared token layer. All color, typography, spacing, radius, and component tokens extracted from the Kotlin sources. Imported by `preview/`, `screens/`, and `ui_kits/app/index.html`.
3. **`preview/`** — Visual reference cards (colors, typography, spacing, components, glassmorphism, brand assets). These are read-only design proofs.
4. **`screens/`** — Production-facing HTML screens (Dashboard, Strategy, Holdings). These import `../colors_and_type.css` and `theme.js` for dual-theme support.
5. **`ui_kits/app/`** — Runnable React UI kit (Dashboard with privacy mode). Loads React/Babel from CDN. Components live in `ui_kits/app/components/*.jsx`.

## Key Design Rules

These rules are derived from `DESIGN.md` §9 and `misalignments.md`. They are strict and non-negotiable for any canonical artifact:

- **Dark-primary, light-supported.** The brand expression is dark (`#03050A`). Light mode exists but is secondary.
- **Gold is the only interactive/system accent.** `#D4AF37` (`--color-gold-500`) for CTAs, selected states, and navigation. Non-gold colors are allowed *only* for strategy data-series identity (`--series-*`), never for UI accents.
- **No CSS box-shadows.** Depth is conveyed via glassmorphism (`backdrop-filter: blur(12px)` + `Midnight800 @ 60% alpha` + `White10` border).
- **Monospace + tabular-nums for all financial data.** Every currency, percentage, and quantity value must use `var(--font-mono)` with `font-variant-numeric: tabular-nums`.
- **No emoji in UI controls.** Use text labels or consistent iconography.
- **Never use white, cream, or warm beige as a surface color.** Background is always `Midnight950` in dark mode.
- **Use real financial copy.** Never use placeholder names like "Strategy 1" or "Holding A" — use real tickers and strategy names from `assets/` screenshots.

## Pre-Merge Alignment Checklist

Before merging any visual or system update, verify parity across the three layers (`preview/`, `screens/`, `ui_kits/`):

1. **Theme contract parity** — all layers implement the same dual-theme contract (dark-primary, light-supported).
2. **Token import parity** — canonical screens and UI kit import `colors_and_type.css` directly.
3. **Font token parity** — no hardcoded family stacks; use `var(--font-display)`, `var(--font-body)`, `var(--font-mono)`.
4. **Financial data typography** — currency/percent/quantity values use `--font-mono` + `font-variant-numeric: tabular-nums`.
5. **Accent policy parity** — interactive/system accents are gold-only; non-gold accents appear only as approved `--series-*` data-series identity colors.
6. **Component voice parity** — no emoji controls/icons in canonical surfaces.
7. **Layer consistency spot-check** — compare one feature module across all three layers for matching shape, spacing, border, and state behavior.

## Source Context

- **Android source:** `/Users/arthurfung/source/composer-dashboard/apps/android`
  - Theme files: `app/src/main/java/com/trade/composer/dashboard/ui/theme/`
  - Components: `app/src/main/java/com/trade/composer/dashboard/ui/components/`
- **Evidence notes:** `context/local-code/android.md` and `context/local-code/android/files/`
- **Screenshots:** `assets/` — 7 full-resolution app screenshots used as visual reference.
