package com.trade.composer.dashboard.ui.theme

import androidx.activity.compose.LocalActivity
import androidx.compose.material3.windowsizeclass.ExperimentalMaterial3WindowSizeClassApi
import androidx.compose.material3.windowsizeclass.WindowWidthSizeClass
import androidx.compose.material3.windowsizeclass.calculateWindowSizeClass
import androidx.compose.runtime.Composable
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

object Dimens {
    /**
     * Bottom navigation bar height that adapts to screen size.
     * Compact (phone): 96.dp
     * Medium/Expanded (tablet): 112.dp
     */
    val BottomNavHeight: Dp
        @Composable
        @OptIn(ExperimentalMaterial3WindowSizeClassApi::class)
        get() {
            val activity = LocalActivity.current ?: return 96.dp
            val windowSizeClass = calculateWindowSizeClass(activity = activity)
            return when (windowSizeClass.widthSizeClass) {
                WindowWidthSizeClass.Expanded -> 112.dp
                WindowWidthSizeClass.Medium -> 112.dp
                else -> 96.dp
            }
        }

    /**
     * Bottom sheet content bottom padding to ensure the bottom nav
     * doesn't obscure sheet buttons. Equals nav height + safe spacing.
     */
    val BottomSheetContentPadding: Dp
        @Composable
        get() = BottomNavHeight + 32.dp

    // Corner radii
    val CornerRadiusSmall = 4.dp
    val CornerRadiusMedium = 8.dp
    val CornerRadiusLarge = 12.dp
    val CornerRadiusExtraLarge = 16.dp
    val CornerRadiusPill = 20.dp
}
