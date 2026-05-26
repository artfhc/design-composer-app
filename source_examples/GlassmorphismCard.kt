package com.trade.composer.dashboard.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.trade.composer.dashboard.ui.theme.ComposerColors
import com.trade.composer.dashboard.ui.theme.Dimens
import com.trade.composer.dashboard.ui.theme.ComposerDashboardTheme
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.material3.Text

@Composable
fun GlassmorphismCard(
    modifier: Modifier = Modifier,
    content: @Composable ColumnScope.() -> Unit,
) {
    Card(
        modifier = modifier.padding(0.dp),
        colors = CardDefaults.cardColors(
            containerColor = ComposerColors.Midnight800.copy(alpha = 0.6f),
        ),
        border = BorderStroke(1.dp, ComposerColors.White10),
        shape = androidx.compose.foundation.shape.RoundedCornerShape(Dimens.CornerRadiusLarge),
        elevation = CardDefaults.cardElevation(defaultElevation = 0.dp),
        content = content,
    )
}

@Preview(showBackground = true, backgroundColor = 0xFF03050A)
@Composable
private fun GlassmorphismCardPreview() {
    ComposerDashboardTheme {
        GlassmorphismCard {
            Text("Card content", modifier = Modifier.padding(16.dp))
        }
    }
}