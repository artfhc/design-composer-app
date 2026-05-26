package com.trade.composer.dashboard.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

// Using system fonts as fallback since custom fonts require font resource files
// For production, add Playfair Display, Inter, and JetBrains Mono as font resources
object ComposerTypography {
    val Heading = TextStyle(
        fontFamily = FontFamily.Serif,
        fontWeight = FontWeight.Bold,
        fontSize = 28.sp,
        lineHeight = 36.sp,
        letterSpacing = (-0.5).sp,
    )

    val Data = TextStyle(
        fontFamily = FontFamily.Monospace,
        fontWeight = FontWeight.SemiBold,
        fontSize = 16.sp,
        lineHeight = 24.sp,
    )

    val Body = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 16.sp,
        lineHeight = 20.sp,
    )

    val BodySmall = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 16.sp,
    )

    val Label = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = 11.sp,
        lineHeight = 14.sp,
        letterSpacing = 1.sp,
    )
}

val ComposerTypographySet = Typography(
    displayLarge = ComposerTypography.Heading.copy(fontSize = 48.sp, lineHeight = 56.sp),
    displayMedium = ComposerTypography.Heading.copy(fontSize = 40.sp, lineHeight = 48.sp),
    displaySmall = ComposerTypography.Heading.copy(fontSize = 32.sp, lineHeight = 40.sp),
    headlineLarge = ComposerTypography.Heading,
    headlineMedium = ComposerTypography.Heading.copy(fontSize = 24.sp, lineHeight = 32.sp),
    headlineSmall = ComposerTypography.Heading.copy(fontSize = 18.sp, lineHeight = 24.sp),
    titleLarge = ComposerTypography.Heading.copy(fontSize = 22.sp, lineHeight = 28.sp),
    titleMedium = ComposerTypography.Heading.copy(fontSize = 16.sp, lineHeight = 24.sp, fontWeight = FontWeight.SemiBold),
    titleSmall = ComposerTypography.Heading.copy(fontSize = 14.sp, lineHeight = 20.sp, fontWeight = FontWeight.Medium),
    bodyLarge = ComposerTypography.Body,
    bodyMedium = ComposerTypography.BodySmall,
    bodySmall = ComposerTypography.BodySmall.copy(fontSize = 13.sp),
    labelLarge = ComposerTypography.Label.copy(fontSize = 12.sp),
    labelMedium = ComposerTypography.Label.copy(fontSize = 11.sp),
    labelSmall = ComposerTypography.Label,
)