# ComposerAlgo Design System

A production design system package for **ComposerAlgo** — the native Android companion app for [Composer.Trade](https://composer.trade), an algorithmic investing platform. Extracted from Jetpack Compose source code and 7 app screenshots.

---

## Product Overview

ComposerAlgo is a dark-luxury Android app for monitoring automated Composer.Trade portfolios in real time.

**Primary UI surfaces:**
- **Dashboard screen** — portfolio value header, daily P&L, interactive area chart (Account P&L / Strategies toggle), time-range selectors (1W/1M/3M/6M/1Y/ALL), stats row, strategy cards stack
- **Strategy screen** — symphony list with live P&L, net deposit, current value; detail bottom sheet with cumulative-return chart and allocation breakdown
- **Holdings screen** — position list with ticker, full name, allocation %, market value, day change; search bar, sort chips, holding detail screen with price chart

**Core capabilities:**
- Real-time portfolio and strategy performance monitoring
- Privacy Mode: one-tap toggle masks all currency/quantity values throughout the app
- Multi-account support via slide-out account drawer
- Time-range chart interaction (crosshair + live header update)
- Dual-theme support (dark + light), with dark as the primary brand expression

**Visual identity:** `#03050A` midnight background · `#FAF9F6` ivory text · `#D4AF37` gold accent · glassmorphism cards · JetBrains Mono financial data · dual-theme runtime (dark-primary).

**Source repository:** `/Users/arthurfung/source/composer-dashboard/apps/android`  
**Key source files:** `app/src/main/java/com/trade/composer/dashboard/ui/theme/`  
**Evidence intake:** `context/local-code/android.md` · `context/local-code/android/files/` (6 Kotlin snapshots)  
**Screenshots:** `assets/` (7 full-resolution app screenshots)  
**Preserved assets:** `assets/assets_Screenshot_20260524_231922.png` and 6 other full-resolution screenshots · `source_examples/Color.kt`, `source_examples/Type.kt`, `source_examples/GlassmorphismCard.kt` and 3 more Kotlin source files · local web fonts self-hosted under `assets/fonts/`

---

## Package Contents

```
ComposerAlgo Design System/
├── DESIGN.md                             ← Canonical visual spec (9 sections, source-backed)
├── README.md                             ← This file — reuse guide
├── SKILL.md                              ← Agent reuse instructions
├── colors_and_type.css                   ← All CSS custom properties (tokens)
│
├── preview/
│   ├── colors-primary.html               ← Midnight/gold/ivory/semantic palette swatches
│   ├── typography-specimens.html         ← Full type scale with real portfolio copy
│   ├── spacing-tokens.html               ← Spacing scale + radii + density demo
│   ├── components-buttons.html           ← TimeRangeChip, BottomNav, P&L, chips, cards
│   ├── glassmorphism.html                ← GlassmorphismCard, PortfolioHeader, StrategyCard, chart
│   └── brand-assets.html                 ← All 7 app screenshots + brand color chips
│
├── ui_kits/app/                          ← Runnable React UI kit (no build step)
│   ├── index.html                        ← Runnable React app (Dashboard + privacy mode)
│   ├── README.md                         ← UI kit structure, component reference, usage
│   └── components/
│       ├── App.jsx                       ← Composed Dashboard screen
│       ├── GlassmorphismCard.jsx         ← Card container (source: GlassmorphismCard.kt)
│       ├── BottomNav.jsx                 ← 3-tab nav (source: Dimens.kt)
│       ├── PortfolioHeader.jsx           ← Portfolio value + P&L header
│       ├── StrategyCard.jsx              ← Symphony card
│       ├── HoldingRow.jsx                ← Holding list row
│       ├── MessageBubble.jsx             ← Detailed data card (message bubble role)
│       ├── Sidebar.jsx                   ← Account drawer (sidebar role)
│       ├── AssistantsList.jsx            ← Strategy list rail
│       ├── ChatArea.jsx                  ← Dashboard main area (chat area role)
│       └── InputBar.jsx                  ← Holdings search + sort chips (input bar role)
│
├── source_examples/
│   ├── Color.kt                          ← ComposerColors — all hex values
│   ├── Type.kt                           ← ComposerTypography + ComposerTypographySet
│   ├── Theme.kt                          ← DarkColorScheme + ComposerDashboardTheme
│   ├── Shape.kt                          ← ComposerShapes (corner radii)
│   ├── Dimens.kt                         ← Layout dimensions + spacing
│   └── GlassmorphismCard.kt             ← Glassmorphism card component
│
├── assets/
│   ├── assets_Screenshot_20260524_231922.png  ← Dashboard screen
│   ├── assets_Screenshot_20260524_231945.png  ← Account drawer / privacy mode
│   ├── assets_Screenshot_20260524_232000.png  ← Strategy list
│   ├── assets_Screenshot_20260524_232011.png  ← Strategy detail (chart)
│   ├── assets_Screenshot_20260524_232022.png  ← Strategy detail (allocation)
│   ├── assets_Screenshot_20260524_232035.png  ← Holdings list
│   └── assets_Screenshot_20260524_232044.png  ← Holding detail (TLT)
│
└── context/
    ├── source-context.md                 ← Setup evidence note
    └── local-code/
        ├── android.md                    ← Design context evidence note
        └── android/files/               ← Source snapshot files (same 6 Kotlin files)
```

---

## Preview Manifest

| Card | Path | What to inspect |
|---|---|---|
| Colors | `preview/colors-primary.html` | Full midnight palette (7 steps), gold scale (5), ivory text (5), semantic colors, overlay tokens — all labeled with hex and CSS token name |
| Typography | `preview/typography-specimens.html` | Complete type scale displayLarge→labelSmall; serif display, sans body, mono data roles with real portfolio values ($418,610.89, +$12,958.55) |
| Spacing | `preview/spacing-tokens.html` | 4px-base spacing bars, border-radius scale from 4px to pill, density demo with real TLT/QQQ/UUP holding rows |
| Components | `preview/components-buttons.html` | TimeRangeChip (1W/1M active), BottomNav (Dashboard/Strategy/Holdings), P&L positive/negative/masked, account cards (selected/unselected), Disconnect button, sort chips |
| Glassmorphism | `preview/glassmorphism.html` | GlassmorphismCard specimens: PortfolioValueHeader, 2 StrategyCards, 3 HoldingRows, area chart with gold gradient fill |
| Brand Assets | `preview/brand-assets.html` | All 7 original app screenshots in dark gallery; brand color swatches (Midnight950, Gold500, Ivory50, Success, Error) |

---

## Reuse Workflow

How to use this package in a new project:

1. **Read** `DESIGN.md` — start with `## Source Context` and §9 Anti-patterns.
2. **Paste** `colors_and_type.css` verbatim into `<link rel="stylesheet">` of any HTML artifact — all `:root` tokens ready to use.
3. **Check** `preview/` cards for visual direction before building any new screen.
4. **Run** `ui_kits/app/index.html` in a browser to see the interactive Dashboard with privacy mode toggle.
5. **Copy** component patterns from `ui_kits/app/components/` — each `.jsx` file is self-contained and browser-runnable with React 18 + Babel.
6. **Verify** against anti-patterns in `DESIGN.md §9` — dark backgrounds only, gold accent only, mono tabular-nums for all financial data, no CSS box-shadow.
7. **Check** `assets/` screenshots for visual reference — 7 full-resolution app screens cover all primary UI surfaces.
8. **Read** `source_examples/` Kotlin source files for authoritative token values when adding new components.

## Alignment Verification

Before merging visual/system updates, run the 5-minute checklist in `misalignments.md` under:
- `Task 6: Add Alignment Verification Checklist`

This is the canonical parity check for `preview/`, `screens/`, and `ui_kits/`.

---

## Source Repository

Local: `/Users/arthurfung/source/composer-dashboard/apps/android`  
Theme files: `app/src/main/java/com/trade/composer/dashboard/ui/theme/`  
Components: `app/src/main/java/com/trade/composer/dashboard/ui/components/`
