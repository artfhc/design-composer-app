---
name: composeralgods
description: ComposerAlgo Design System — dark luxury Android finance app (Composer.Trade portfolio tracker). Use when generating UI for ComposerAlgo screens, components, or any Composer.Trade-related interface.
user-invocable: false
---

# ComposerAlgo Design System Skill

## What's inside

A complete design system package extracted from the ComposerAlgo Android app source code (Jetpack Compose) and 7 app screenshots. Contains:

- `DESIGN.md` — canonical visual spec with 9 source-backed sections, explicit source file references
- `colors_and_type.css` — all CSS custom properties (color, type, spacing, radius, component tokens) extracted verbatim from Kotlin sources
- `preview/colors-primary.html` — full midnight/gold/ivory/semantic palette swatches labeled with hex and token names
- `preview/typography-specimens.html` — complete type scale from displayLarge (48sp/3rem) to labelSmall (11sp), with real portfolio copy
- `preview/spacing-tokens.html` — 4px-base spacing scale, border-radius scale, density demo with real holding rows
- `preview/components-buttons.html` — TimeRangeChip (active/inactive), BottomNav (all 3 tabs), P&L indicators, account drawer cards, sort chips
- `preview/glassmorphism.html` — GlassmorphismCard specimens: PortfolioValueHeader, StrategyCard, HoldingRow, area chart
- `preview/brand-assets.html` — all 7 app screenshots in a dark gallery with color chip reference
- `ui_kits/app/index.html` — runnable React app (Dashboard screen) with privacy mode toggle
- `ui_kits/app/components/` — 11 React JSX component files
- `source_examples/` — 6 original Kotlin source files (Color.kt, Type.kt, Theme.kt, Shape.kt, Dimens.kt, GlassmorphismCard.kt)
- `context/local-code/android.md` + `context/local-code/android/files/` — evidence note and snapshot files
- `assets/` — 7 full-resolution app screenshots

## Source context

- **Product:** ComposerAlgo — native Android companion for Composer.Trade algorithmic investing
- **Platform:** Android (Jetpack Compose), dark-mode only, MVVM / Clean Architecture
- **Source:** `/Users/arthurfung/source/composer-dashboard/apps/android`
- **Evidence intake:** `context/local-code/android.md` + `context/local-code/android/files/`
- **Screens captured:** Dashboard, Account Drawer, Strategy List, Strategy Detail ×2, Holdings List, Holding Detail

## When to use this skill

- Generating new screens for ComposerAlgo (Android prototype, web preview, design mock)
- Building components that match the ComposerAlgo visual identity
- Creating marketing or pitch materials for ComposerAlgo / Composer.Trade
- Any Composer.Trade financial portfolio UI where the dark-luxury aesthetic applies

## How to use

1. Read `DESIGN.md` — especially `## Source Context`, §2 Color, §3 Typography, §6 Components, §9 Anti-patterns.
2. Paste `colors_and_type.css` verbatim into the `<link rel="stylesheet">` of any HTML artifact — provides all `:root` tokens.
3. Check `preview/colors-primary.html` and `preview/glassmorphism.html` for the visual direction.
4. Reference `preview/components-buttons.html` for component shapes and states.
5. Open `ui_kits/app/index.html` in a browser for the running React kit (no build step needed).
6. Read `source_examples/` Kotlin files for source-authoritative values.
7. Check `assets/` screenshots for exact visual reference of all 7 app screens.

## Design system highlights

### Palette — source: `source_examples/Color.kt`, `source_examples/Theme.kt`
- Background: `#03050A` (Midnight950) — deepest layer
- Surface: `#0A0F1C` (Midnight900) — bottom nav, elevated panels
- Card: `rgba(13,19,33,0.60)` with `rgba(255,255,255,0.10)` border (glassmorphism)
- Primary accent: `#D4AF37` (Gold500) — the only saturated accent
- Primary text: `#FAF9F6` (Ivory50)
- Positive P&L: `#22C55E` · Negative P&L: `#EF4444`

### Typography — source: `source_examples/Type.kt`
- Display/headings: Playfair Display (serif) — portfolio values, screen titles
- Body/labels: system sans-serif — UI chrome, descriptions
- Financial data: JetBrains Mono — all currency, percentage, quantity values; `font-variant-numeric: tabular-nums`

### Key components — source: `source_examples/GlassmorphismCard.kt`, Dimens.kt
- **GlassmorphismCard:** Midnight800 @60% + White10 border + 12px blur + 12dp radius
- **TimeRangeChip:** Gold fill when active, transparent+Ivory400 when inactive, pill radius (20dp)
- **BottomNav:** Midnight900 background, Gold500 selected, Ivory400 unselected, 96dp phone
- **PrivacyMask:** Midnight700 pill rectangle replaces masked values

### Rules for agents
- Dark backgrounds only — never white, cream, or warm surfaces
- Gold (`#D4AF37`) is the sole accent — no blue, purple, teal, or other saturated colors except P&L green/red
- Monospace + tabular-nums for every financial value
- No CSS shadows — glassmorphism `backdrop-filter: blur(12px)` is the depth cue
- No emoji icons — text labels or Material icons only
