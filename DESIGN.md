# ComposerAlgo Design System

> Category: Custom · Surface: Android (Jetpack Compose) · Web reference

## Source Context

- **Local source:** `/Users/arthurfung/source/composer-dashboard/apps/android`
- **Evidence note:** `context/local-code/android.md`
- **Snapshot files:** `context/local-code/android/files/` (Color.kt, Type.kt, Theme.kt, Shape.kt, Dimens.kt, GlassmorphismCard.kt)
- **Source examples:** `source_examples/` (same 6 Kotlin files preserved verbatim)
- **Screenshots:** `assets/` (7 full-resolution app screenshots — Dashboard, Account Drawer, Strategy List, Strategy Detail ×2, Holdings List, Holding Detail)
- **CSS tokens:** `colors_and_type.css` (all design tokens extracted from source)

All color tokens are extracted verbatim from `source_examples/Color.kt` and `source_examples/Theme.kt`.  
Typography scale is extracted verbatim from `source_examples/Type.kt`.  
Spacing and radii are extracted verbatim from `source_examples/Dimens.kt` and `source_examples/Shape.kt`.  
GlassmorphismCard spec is extracted verbatim from `source_examples/GlassmorphismCard.kt`.

---

ComposerAlgo is the native Android companion for Composer.Trade, an algorithmic investing platform. Traders monitor automated portfolios in real time — total portfolio value, daily P&L, strategy performance, and holdings — through a dark-luxury interface built with Jetpack Compose.

---

## 1. Visual Theme & Atmosphere

**Mood:** Dark luxury trading terminal. Deep midnight backgrounds. Ivory typography. Gold on every interactive element. Glassmorphism cards float over near-black surfaces. The product intentionally avoids light mode — the visual identity requires darkness.

**References:** Bloomberg Terminal, Robinhood dark mode, premium fintech apps (Revolut Metal, Wise dark).

**Key atmosphere rules:**
- Background is always `#03050A` (Midnight950). Never use white or warm beige surfaces.
- Gold (`#D4AF37`) is the only interactive/system accent color. Use it for primary actions, chart line emphasis, selected states, and interactive highlights.
- Green (`#22C55E`) for positive P&L. Red (`#EF4444`) for negative P&L.
- Additional non-gold colors are allowed only for strategy data-series identity (dots/legend/series differentiation), never for CTA or navigation accents.
- All card surfaces use glassmorphism: `Midnight800` at 60% alpha + `White10` border + `blur(12px)`.
- Typography mixes display serif (Playfair Display intent) for large numbers/headings and monospace for all financial data values.

---

## 2. Color

Source: `source_examples/Color.kt` (`ComposerColors`), `source_examples/Theme.kt` (`DarkColorScheme`), `context/local-code/android.md`

### Midnight Backgrounds

| Token | Hex | Role |
|---|---|---|
| `--color-midnight-950` | `#03050A` | App background (`background`) |
| `--color-midnight-900` | `#0A0F1C` | Surface, bottom nav (`surface`) |
| `--color-midnight-800` | `#0D1321` | Card base, surfaceVariant |
| `--color-midnight-700` | `#141C30` | Elevated surface |
| `--color-midnight-600` | `#1A2332` | Secondary surface |
| `--color-midnight-500` | `#252D3D` | Muted surface |
| `--color-midnight-400` | `#374151` | Border / divider |

### Gold Accents

| Token | Hex | Role |
|---|---|---|
| `--color-gold-500` | `#D4AF37` | Primary action, chart line, selected chip |
| `--color-gold-400` | `#E4C158` | Hover / lighter accent |
| `--color-gold-300` | `#EDD77F` | onPrimaryContainer highlights |
| `--color-gold-600` | `#B8942F` | primaryContainer |
| `--color-gold-700` | `#967D12` | Pressed / deep accent |

### Ivory Text

| Token | Hex | Role |
|---|---|---|
| `--color-ivory-50`  | `#FAF9F6` | Primary text (onBackground) |
| `--color-ivory-100` | `#F5F3EF` | onSurface |
| `--color-ivory-200` | `#E8E4DC` | Secondary text |
| `--color-ivory-300` | `#D4CFC3` | Tertiary text |
| `--color-ivory-400` | `#A8A194` | Muted / onSurfaceVariant |

### Semantic

| Token | Hex | Role |
|---|---|---|
| `--color-success` | `#22C55E` | Positive P&L, connected status dot |
| `--color-error`   | `#EF4444` | Negative P&L, errors |
| `--color-warning` | `#F59E0B` | Warnings |

### Overlays

| Token | Value | Role |
|---|---|---|
| `--color-white-10` | `rgba(255,255,255,0.10)` | Card borders (outline) |
| `--color-white-5`  | `rgba(255,255,255,0.05)` | Subtle dividers (outlineVariant) |
| `--color-gold-glow` | `rgba(212,175,55,0.15)` | Chart area fill top |

---

## 3. Typography

Source: `source_examples/Type.kt` (`ComposerTypography`, `ComposerTypographySet`), `context/local-code/android.md`

**Canonical fonts (adopted 2026-05-25):** Inter for all display and body UI; JetBrains Mono for all financial data values.

- **Android**: Add Inter and JetBrains Mono via `downloadable fonts` in `res/font/` or bundle as assets.
- **iOS**: Add `.ttf` files to the Xcode project bundle.
- **Web**: Load local self-hosted `.woff2` files via `colors_and_type.css` `@font-face` definitions (no CDN dependency in canonical artifacts).

```css
--font-display: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
--font-body:    'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
--font-mono:    'JetBrains Mono', 'IBM Plex Mono', ui-monospace, Menlo, monospace;
```

**Web font source policy:** Local-first only for canonical artifacts (`preview/`, `screens/`, `ui_kits/`). Use CDN links only in temporary experiments.

### Type Scale

| Role | Size | Line Height | Weight | Family | Letter-Spacing |
|---|---|---|---|---|---|
| displayLarge | 48sp / 3rem | 56sp | Bold (700) | display (Inter) | −0.03em |
| displayMedium | 40sp / 2.5rem | 48sp | Bold (700) | display (Inter) | −0.03em |
| headlineLarge | 28sp / 1.75rem | 36sp | Bold (700) | display (Inter) | −0.03em |
| headlineMedium | 24sp / 1.5rem | 32sp | Bold (700) | display (Inter) | −0.03em |
| titleLarge | 22sp / 1.375rem | 28sp | Bold (700) | display (Inter) | −0.03em |
| titleMedium | 16sp / 1rem | 24sp | SemiBold (600) | display (Inter) | −0.02em |
| bodyLarge | 16sp / 1rem | 20sp | Normal (400) | body (Inter) | 0 |
| bodyMedium | 14sp / 0.875rem | 16sp | Normal (400) | body (Inter) | 0 |
| bodySmall | 13sp / 0.8125rem | — | Normal (400) | body (Inter) | 0 |
| labelLarge | 12sp / 0.75rem | 14sp | Medium (500) | body (Inter) | +0.0625em |
| labelSmall | 11sp / 0.6875rem | 14sp | Medium (500) | body (Inter) | +0.0625em |
| Data | 16sp / 1rem | 24sp | SemiBold (600) | **mono (JetBrains Mono)** | 0 |

**Rules:**
- All financial values ($, %, quantities) use `--font-mono` (JetBrains Mono) with `font-variant-numeric: tabular-nums`.
- Headings, portfolio values, and UI hierarchy use `--font-display` (Inter, weight 600–700).
- Body copy and labels use `--font-body` (Inter, weight 400–500).
- Labels are uppercase with `1sp` letter-spacing (`+0.0625em`).
- Inter's weight axis (100–900) enables expressive hierarchy without mixing families.

---

## 4. Spacing

Source: `source_examples/Dimens.kt` (`Dimens` object), component padding observations from `assets/` screenshots, `context/local-code/android.md`

### Base Scale

| Token | Value | Use |
|---|---|---|
| `--space-1` | 4px | Icon gap, tight inline |
| `--space-2` | 8px | Label gap, chip padding |
| `--space-3` | 12px | Card inner gap |
| `--space-4` | 16px | Standard padding, list row padding |
| `--space-5` | 20px | — |
| `--space-6` | 24px | Section gap |
| `--space-8` | 32px | Section margin |
| `--space-10` | 40px | Large section gap |
| `--space-12` | 48px | — |
| `--space-16` | 64px | Page vertical padding |

### Layout Dimensions

| Token | Value | Source |
|---|---|---|
| `--nav-height` | 96px | `Dimens.BottomNavHeight` compact (phone) |
| `--nav-height-lg` | 112px | `Dimens.BottomNavHeight` medium/expanded (tablet) |
| `--radius-sm` | 4px | `CornerRadiusSmall` |
| `--radius-md` | 8px | `CornerRadiusMedium` |
| `--radius-lg` | 12px | `CornerRadiusLarge` — glassmorphism cards |
| `--radius-xl` | 16px | `CornerRadiusExtraLarge` |
| `--radius-pill` | 20px | `CornerRadiusPill` — time-range chips |

---

## 5. Layout & Composition

- **Three-tab navigation:** Dashboard · Strategy · Holdings — persistent bottom nav, 96dp phone / 112dp tablet.
- **Screen padding:** 16dp horizontal on phone. Bottom content padding = nav height + 32dp (`Dimens.BottomSheetContentPadding`).
- **Card grid:** Full-width glassmorphism cards stacked vertically with `--space-3` (12px) gap between them.
- **Header pattern:** Account number in monospace top-left + hamburger menu (account drawer). Portfolio value in large display serif below with P&L in smaller monospace green/red.
- **Chart area:** Full-width, ~45% of screen height. Area fill with gold gradient. Axis labels in ivory-400 monospace small.
- **Time-range chips:** Horizontal scroll row. Pill shape (`--radius-pill`). Active = gold fill + midnight text. Inactive = transparent + ivory-400.
- **Holdings list:** Dense rows with ticker + full name, allocation %, price, day change. Sort chips row above list.
- **Detail views:** Bottom sheet for strategy detail. Separate screen for holding detail.
- **Account drawer:** Slide-out from left. Shows account cards with gold border on selected, Privacy Mode toggle, Connect/Disconnect button with gold outline.
- **Density:** High — financial data is the feature. No decorative padding.

---

## 6. Components

### GlassmorphismCard
Source: `source_examples/GlassmorphismCard.kt`
```
background: Midnight800 @ 60% alpha
border: 1dp White10
border-radius: CornerRadiusLarge (12dp)
elevation: 0dp (no shadow — blur is the depth cue)
backdrop-filter: blur(12px)
```

### TimeRangeChip
```
selected:   background=Gold500, text=Midnight950, fontWeight=SemiBold
unselected: background=transparent, text=Ivory400
border-radius: CornerRadiusPill (20dp)
padding: 8dp vertical, 16dp horizontal
```

### BottomNavigationBar
```
background: Midnight900
height: 96dp phone / 112dp tablet
selected icon/label: Gold500
unselected icon/label: Ivory400
tabs: Dashboard, Strategy, Holdings
```

### P&L Indicator
```
positive value: color=Success (#22C55E)
negative value: color=Error (#EF4444)
format: monospace, always show sign (+/-)
privacy masked: replaced with "••••••"
```

### PortfolioValueHeader
```
account number: labelSmall, Ivory400, monospace
account type: labelSmall, Ivory400, uppercase
portfolio value: displayLarge (or headlineLarge), Ivory50, serif
daily P&L: bodyMedium, Success/Error, monospace
```

### StrategyCard (GlassmorphismCard wrapper)
```
strategy name: titleMedium, Ivory100
colored dot: strategy color (varies per strategy)
net deposit: bodySmall, Ivory400 — "Net Deposit"
today's P&L: monospace, Success/Error
current value: monospace, Ivory50
```

### HoldingRow
```
ticker: titleMedium, Ivory50, monospace — bold
full name: bodySmall, Ivory400
allocation: bodyMedium, Ivory300
market value: data (mono), Ivory50
day change: mono, Success/Error
```

### PrivacyMask
```
masked values replaced with pill-shaped dark rectangle
background: Midnight700, radius: md (8dp)
width: matches approximate content width
```

### AccountDrawerCard
```
account number: titleMedium, Ivory50
account type: labelSmall, Ivory400, uppercase
selected: Gold600 border 1.5dp
unselected: White10 border 1dp
background: Midnight800
```

### Disconnect Button
```
style: outlined — Gold500 border 1dp, Gold500 text, transparent background
border-radius: CornerRadiusPill
```

---

## 7. Motion & Interaction

- **Chart interaction:** Touch/drag reveals crosshair with gold dot at data point. Portfolio value header updates to reflect hovered date.
- **Privacy toggle:** Immediate — values swap to masked rectangles on tap, haptic feedback. Toggle is standard Material Switch with Gold500 thumb when active.
- **Tab transitions:** Standard Material NavigationBar transitions. No custom animations at this time.
- **Bottom sheet:** Expand/collapse with spring animation. Strategy detail slides up from bottom.
- **Loading states:** No skeleton screens observed — content appears when data is ready. Future: shimmer effect using Midnight500→Midnight700 gradient sweep would be appropriate.
- **Haptic feedback:** Documented in product brief for key interactions (privacy toggle, strategy tap).
- **Reduced motion:** Honor `prefers-reduced-motion`. Replace transitions with instant cuts.

---

## 8. Voice & Brand

- **Tone:** Precise, professional, data-forward. No marketing language inside the app.
- **Financial values:** Always monospace. Always show sign for changes (+/−). Two decimal places for currency. Two decimal places for percentages.
- **Strategy names:** Shown verbatim as received from Composer.Trade API. Preserve case and punctuation.
- **Account label:** Account number in monospace. Account type ("INDIVIDUAL", "MARGIN") in uppercase sans-serif label.
- **Privacy mode copy:** "Values visible" / "Values hidden" — simple, state-describing.
- **Navigation labels:** "Dashboard", "Strategy", "Holdings" — sentence case, no icons-only on phone.
- **Never:** Use emoji. Use decorative copy. Round financial figures for display.

---

## 9. Anti-patterns

Visual patterns this agent must **never** generate for ComposerAlgo:

- ❌ Light mode or white/cream/warm beige backgrounds
- ❌ Any accent color besides Gold500/400/300 (no purple, no blue, no teal, no pink)
- ❌ Shadows (elevation = 0; use glassmorphism blur instead)
- ❌ Rounded card with a left colored border accent (no colored left-border stripe pattern)
- ❌ Generic emoji icons (✨ 🚀 📈 — use text-only labels or Material icons)
- ❌ Inter or Roboto as a display face (system serif for headings; mono for data)
- ❌ Warm gradient backgrounds (peach, amber, coral, orange-brown washes)
- ❌ Invented financial metrics ("average +43% return") without a data source
- ❌ Placeholder copy ("Strategy 1", "Holding A") — use real tickers and strategy names from screenshots
- ❌ Marketing copy or feature-pitch language inside app UI screens
- ❌ More than one accent color per screen
- ❌ Light-colored backgrounds for individual components against the dark canvas
- ❌ Font-variant-numeric: proportional for financial data (always tabular)
