# Local Design Context — ComposerAlgo Android

> Generated from: `/Users/arthurfung/source/composer-dashboard/apps/android`
> Intake date: 2026-05-25

## Source Overview

ComposerAlgo Android is a Jetpack Compose app for monitoring Composer.Trade algorithmic portfolios. The theme system lives in `app/src/main/java/com/trade/composer/dashboard/ui/theme/`.

## Color Tokens — Color.kt

```kotlin
object ComposerColors {
    val Midnight950 = Color(0xFF03050A)   // app background
    val Midnight900 = Color(0xFF0A0F1C)   // surface
    val Midnight800 = Color(0xFF0D1321)   // card base
    val Gold500     = Color(0xFFD4AF37)   // primary accent
    val Gold400     = Color(0xFFE4C158)   // hover
    val Ivory50     = Color(0xFFFAF9F6)   // primary text
    val Ivory400    = Color(0xFFA8A194)   // muted text
    val Success     = Color(0xFF22C55E)   // positive P&L
    val Error       = Color(0xFFEF4444)   // negative P&L
}
```

## Typography — Type.kt

- `ComposerTypography.Heading`: FontFamily.Serif, Bold, 28sp, −0.5sp letterSpacing
- `ComposerTypography.Data`: FontFamily.Monospace, SemiBold, 16sp (financial values)
- `ComposerTypography.Body`: FontFamily.SansSerif, Normal, 16sp
- `ComposerTypography.Label`: FontFamily.SansSerif, Medium, 11sp, +1sp letterSpacing, uppercase

## Shapes — Shape.kt + Dimens.kt

```kotlin
CornerRadiusSmall     = 4.dp
CornerRadiusMedium    = 8.dp
CornerRadiusLarge     = 12.dp   // glassmorphism cards
CornerRadiusExtraLarge= 16.dp
CornerRadiusPill      = 20.dp   // chips, toggles
```

## Key Components

- **GlassmorphismCard** (`ui/components/GlassmorphismCard.kt`): Midnight800@60% + White10 border + 12dp radius, elevation=0
- **TimeRangeSelector** (`ui/components/TimeRangeSelector.kt`): Pill chips, Gold500 when active
- **DashboardScreen**, **StrategyScreen**, **HoldingsScreen**: Three main tab screens

## Theme Configuration — Theme.kt

```kotlin
DarkColorScheme:
  primary           = Gold500     (#D4AF37)
  background        = Midnight950  (#03050A)
  surface           = Midnight900  (#0A0F1C)
  surfaceVariant    = Midnight800  (#0D1321)
  onBackground      = Ivory50      (#FAF9F6)
  onSurfaceVariant  = Ivory400     (#A8A194)
  error             = Error        (#EF4444)
  outline           = White10      (rgba 255,255,255,0.10)
```

Dark theme only — no light mode (`ComposerDashboardTheme` forces `DarkColorScheme` unconditionally).

## Source Files Preserved in source_examples/

- `Color.kt` — complete color palette
- `Type.kt` — typography system
- `Theme.kt` — MaterialTheme configuration
- `Shape.kt` — corner radius shapes
- `Dimens.kt` — spacing and layout dimensions
- `GlassmorphismCard.kt` — glassmorphism card component
