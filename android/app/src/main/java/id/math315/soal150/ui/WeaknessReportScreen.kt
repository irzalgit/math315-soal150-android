package id.math315.soal150.ui

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import id.math315.soal150.weakness.ReportSource
import id.math315.soal150.weakness.TopicWeakness
import id.math315.soal150.weakness.WeaknessReport
import kotlin.math.roundToInt

private val BgCanvas = Color(0xFFFAFAFA)
private val SurfaceWhite = Color(0xFFFFFFFF)
private val PrimaryBlue = Color(0xFF1D4ED8)
private val SummaryBg = Color(0xFFDBEAFE)
private val SummaryText = Color(0xFF0F294A)
private val BorderGray = Color(0xFFE5E7EB)
private val TextPrimary = Color(0xFF111827)
private val TextMuted = Color(0xFF6B7280)
private val BadgeBg = Color(0xFFEEF2FF)
private val BadgeBorder = Color(0xFFC7D2FE)
private val BadgeText = Color(0xFF3730A3)
private val ChipBg = Color(0xFFF3F4F6)
private val ChipBorder = Color(0xFFD1D5DB)
private val ChipText = Color(0xFF374151)

@Composable
fun WeaknessReportScreen(
    report: WeaknessReport,
    onStartRemedial: (List<String>) -> Unit,
    onBackToList: () -> Unit,
    modifier: Modifier = Modifier
) {
    val badgeLabel = when (report.source) {
        ReportSource.AI_AGENT -> "AI Coach"
        ReportSource.OFFLINE_FALLBACK -> "Offline"
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(BgCanvas)
            .statusBarsPadding()
    ) {
        Surface(
            color = SurfaceWhite,
            shadowElevation = 0.dp
        ) {
            Column {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 14.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Fokus Kelemahan",
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold,
                        color = TextPrimary
                    )
                    Surface(
                        shape = RoundedCornerShape(999.dp),
                        color = BadgeBg,
                        border = BorderStroke(1.dp, BadgeBorder)
                    ) {
                        Text(
                            text = badgeLabel,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.SemiBold,
                            color = BadgeText,
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 5.dp)
                        )
                    }
                }
                HorizontalDivider(color = BorderGray, thickness = 1.dp)
            }
        }

        LazyColumn(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth(),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item {
                Card(
                    shape = RoundedCornerShape(16.dp),
                    colors = CardDefaults.cardColors(containerColor = SummaryBg),
                    elevation = CardDefaults.cardElevation(defaultElevation = 0.dp)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(16.dp),
                        verticalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Text(
                            text = report.aiSummary,
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Bold,
                            lineHeight = 21.sp,
                            color = SummaryText
                        )
                        HorizontalDivider(
                            color = SummaryText.copy(alpha = 0.15f),
                            thickness = 1.dp
                        )
                        Text(
                            text = report.coachingMessage,
                            fontSize = 13.sp,
                            lineHeight = 19.sp,
                            color = SummaryText
                        )
                    }
                }
            }

            item {
                Text(
                    text = "Prioritas Perbaikan",
                    fontSize = 15.sp,
                    fontWeight = FontWeight.SemiBold,
                    color = TextPrimary,
                    modifier = Modifier.padding(top = 4.dp)
                )
            }

            items(report.topWeaknesses, key = { it.topik }) { weakness ->
                TopicWeaknessCard(
                    weakness = weakness,
                    diagnosis = report.topicDiagnoses[weakness.topik]
                )
            }
        }

        Surface(color = SurfaceWhite) {
            Column {
                HorizontalDivider(color = BorderGray, thickness = 1.dp)
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(start = 16.dp, end = 16.dp, top = 14.dp, bottom = 18.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    val remedialCount = report.recommendedSoalIds.size
                    Button(
                        onClick = { onStartRemedial(report.recommendedSoalIds) },
                        enabled = remedialCount > 0,
                        shape = RoundedCornerShape(12.dp),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = PrimaryBlue,
                            contentColor = Color.White
                        ),
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(48.dp)
                    ) {
                        Text(
                            text = "Latih " + remedialCount + " Soal Terlemah",
                            fontSize = 14.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                    }

                    OutlinedButton(
                        onClick = onBackToList,
                        shape = RoundedCornerShape(12.dp),
                        border = BorderStroke(1.dp, Color(0xFFCBD5E1)),
                        colors = ButtonDefaults.outlinedButtonColors(
                            containerColor = SurfaceWhite,
                            contentColor = TextPrimary
                        ),
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(46.dp)
                    ) {
                        Text(
                            text = "Kembali ke Daftar Soal",
                            fontSize = 14.sp,
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun TopicWeaknessCard(
    weakness: TopicWeakness,
    diagnosis: String?
) {
    val pct = (weakness.accuracy * 100.0).roundToInt().coerceIn(0, 100)
    val avgSec = (weakness.avgDurationMs / 1000L).coerceAtLeast(0L)
    val barColor = when {
        pct < 50 -> Color(0xFFD32F2F)
        pct < 75 -> Color(0xFFF57C00)
        else -> Color(0xFF388E3C)
    }

    Card(
        shape = RoundedCornerShape(14.dp),
        colors = CardDefaults.cardColors(containerColor = SurfaceWhite),
        border = BorderStroke(1.dp, BorderGray),
        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = weakness.topik,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Bold,
                    color = TextPrimary,
                    modifier = Modifier.weight(1f)
                )
                Text(
                    text = "" + pct + "% • " + avgSec + " dtk/soal",
                    fontSize = 12.sp,
                    color = TextMuted
                )
            }

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(8.dp)
                    .clip(RoundedCornerShape(999.dp))
                    .background(BorderGray)
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth(fraction = (pct / 100f).coerceIn(0f, 1f))
                        .height(8.dp)
                        .clip(RoundedCornerShape(999.dp))
                        .background(barColor)
                )
            }

            weakness.topDistractor?.takeIf { it.isNotBlank() }?.let { distractor ->
                Surface(
                    shape = RoundedCornerShape(8.dp),
                    color = ChipBg,
                    border = BorderStroke(1.dp, ChipBorder)
                ) {
                    Text(
                        text = "Pola salah: " + distractor,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = ChipText,
                        modifier = Modifier.padding(horizontal = 9.dp, vertical = 4.dp)
                    )
                }
            }

            diagnosis?.takeIf { it.isNotBlank() }?.let { diag ->
                Text(
                    text = diag,
                    fontSize = 12.sp,
                    lineHeight = 17.sp,
                    color = TextMuted
                )
            }
        }
    }
}
