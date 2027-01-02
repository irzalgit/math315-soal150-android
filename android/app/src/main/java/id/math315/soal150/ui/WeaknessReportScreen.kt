package id.math315.soal150.ui

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.tooling.preview.Preview
import androidx.compose.ui.unit.dp
import id.math315.soal150.weakness.ReportSource
import id.math315.soal150.weakness.TopicWeakness
import id.math315.soal150.weakness.WeaknessReport

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun WeaknessReportScreen(
    report: WeaknessReport,
    onStartRemedial: (List<String>) -> Unit,
    onBackToList: () -> Unit
) {
    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text("Fokus Kelemahan", fontWeight = FontWeight.Bold) },
                actions = {
                    val isAi = report.source == ReportSource.AI_AGENT
                    AssistChip(
                        onClick = {},
                        label = { Text(if (isAi) "AI Coach" else "Offline") },
                        modifier = Modifier.padding(end = 12.dp)
                    )
                }
            )
        },
        bottomBar = {
            Surface(tonalElevation = 3.dp) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Button(
                        onClick = { onStartRemedial(report.recommendedSoalIds) },
                        enabled = report.recommendedSoalIds.isNotEmpty(),
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Text("Latih \${report.recommendedSoalIds.size} Soal Terlemah")
                    }
                    OutlinedButton(
                        onClick = onBackToList,
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(12.dp)
                    ) {
                        Text("Kembali ke Daftar Soal")
                    }
                }
            }
        }
    ) { padding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            contentPadding = PaddingValues(vertical = 16.dp)
        ) {
            item {
                SummaryCard(
                    summary = report.aiSummary,
                    coaching = report.coachingMessage
                )
            }

            item {
                Text(
                    text = "Prioritas Perbaikan",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.padding(top = 4.dp)
                )
            }

            items(report.topWeaknesses, key = { it.topik }) { weakness ->
                TopicWeaknessCard(
                    weakness = weakness,
                    diagnosis = report.topicDiagnoses[weakness.topik].orEmpty()
                )
            }
        }
    }
}

@Composable
private fun SummaryCard(summary: String, coaching: String) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.primaryContainer
        )
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Text(
                text = summary,
                style = MaterialTheme.typography.bodyLarge,
                fontWeight = FontWeight.SemiBold,
                color = MaterialTheme.colorScheme.onPrimaryContainer
            )
            HorizontalDivider(
                color = MaterialTheme.colorScheme.onPrimaryContainer.copy(alpha = 0.15f)
            )
            Text(
                text = coaching,
                style = MaterialTheme.typography.bodyMedium,
                color = MaterialTheme.colorScheme.onPrimaryContainer
            )
        }
    }
}

@Composable
private fun TopicWeaknessCard(
    weakness: TopicWeakness,
    diagnosis: String
) {
    val percent = (weakness.accuracy * 100).toInt()
    val avgSec = weakness.avgDurationMs / 1000
    val barColor = when {
        percent < 50 -> Color(0xFFD32F2F)
        percent < 75 -> Color(0xFFF57C00)
        else -> Color(0xFF388E3C)
    }

    ElevatedCard(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(14.dp)
    ) {
        Column(
            modifier = Modifier.padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = weakness.topik,
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = "\$percent% • \$avgSec dtk/soal",
                    style = MaterialTheme.typography.labelMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }

            LinearProgressIndicator(
                progress = { weakness.accuracy.toFloat().coerceIn(0f, 1f) },
                modifier = Modifier
                    .fillMaxWidth()
                    .height(8.dp),
                color = barColor,
                trackColor = barColor.copy(alpha = 0.15f)
            )

            weakness.topDistractor?.let { tag ->
                SuggestionChip(
                    onClick = {},
                    label = { Text("Pola salah: \$tag", style = MaterialTheme.typography.labelSmall) }
                )
            }

            if (diagnosis.isNotBlank()) {
                Text(
                    text = diagnosis,
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

@Preview(showBackground = true)
@Composable
private fun WeaknessReportPreview() {
    MaterialTheme {
        WeaknessReportScreen(
            report = WeaknessReport(
                topWeaknesses = listOf(
                    TopicWeakness("Aljabar", 6, 2, 0.33, 74_000, "Salah tanda negatif", 0.72),
                    TopicWeakness("Geometri", 5, 2, 0.40, 68_000, "Lupa satuan luas", 0.61),
                    TopicWeakness("Statistika", 4, 2, 0.50, 52_000, "Salah hitung median", 0.45)
                ),
                aiSummary = "Fokus utama saat ini ada pada Aljabar (33%) dan Geometri (40%).",
                coachingMessage = "Kerjakan 5 soal remedial Aljabar perlahan, cek ulang tanda operasi sebelum memilih jawaban.",
                topicDiagnoses = mapOf(
                    "Aljabar" to "Sering tertukar tanda saat memindahkan suku ke ruas lain.",
                    "Geometri" to "Langkah rumus sudah benar, namun satuan hasil akhir sering terlewat.",
                    "Statistika" to "Perlu mengurutkan data terlebih dahulu sebelum mencari nilai tengah."
                ),
                recommendedTopics = listOf("Aljabar", "Geometri"),
                recommendedSoalIds = listOf("soal_12", "soal_18", "soal_25", "soal_31", "soal_40"),
                source = ReportSource.OFFLINE_FALLBACK
            ),
            onStartRemedial = {},
            onBackToList = {}
        )
    }
}
