package com.trade.composer.dashboard.ui.theme

import android.app.Activity
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

private val DarkColorScheme = darkColorScheme(
    primary = ComposerColors.Gold500,
    onPrimary = ComposerColors.Midnight950,
    primaryContainer = ComposerColors.Gold600,
    onPrimaryContainer = ComposerColors.Gold300,
    secondary = ComposerColors.Ivory400,
    onSecondary = ComposerColors.Midnight950,
    background = ComposerColors.Midnight950,
    onBackground = ComposerColors.Ivory50,
    surface = ComposerColors.Midnight900,
    onSurface = ComposerColors.Ivory100,
    surfaceVariant = ComposerColors.Midnight800,
    onSurfaceVariant = ComposerColors.Ivory400,
    error = ComposerColors.Error,
    onError = ComposerColors.Ivory50,
    outline = ComposerColors.White10,
    outlineVariant = ComposerColors.White5,
)

@Composable
fun ComposerDashboardTheme(
    content: @Composable () -> Unit,
) {
    // Dark theme only — luxury theme doesn't support light mode
    val colorScheme = DarkColorScheme

    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = false
        }
    }

    MaterialTheme(
        colorScheme = colorScheme,
        typography = ComposerTypographySet,
        shapes = ComposerShapes,
        content = content,
    )
}