package id.math315.soal150

import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.material3.MaterialTheme
import id.math315.soal150.ui.WeaknessReportScreen
import id.math315.soal150.weakness.ReportSource
import id.math315.soal150.weakness.TopicWeakness
import id.math315.soal150.weakness.WeaknessReport

class WeaknessReportActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val jenjang = intent.getStringExtra("extra_jenjang") ?: "SMP"
        val nilai = intent.getIntExtra("extra_nilai", 0)
        val jumlahBenar = intent.getIntExtra("extra_jumlah_benar", 0)
        val totalSoal = intent.getIntExtra("extra_total_soal", 0)
        val jumlahDijawab = intent.getIntExtra("extra_jumlah_dijawab", 0)

        val salahCount = (totalSoal - jumlahBenar).coerceAtLeast(0)
        val accuracy = if (totalSoal > 0) jumlahBenar.toDouble() / totalSoal else 0.0

        val sampleWeakness = if (salahCount > 0) {
            listOf(
                TopicWeakness(
                    topik = "Ringkasan Simulasi $jenjang",
                    totalAttempted = jumlahDijawab.coerceAtLeast(totalSoal),
                    correctCount = jumlahBenar,
                    accuracy = accuracy,
                    avgDurationMs = 0L,
                    topDistractor = null,
                    priorityScore = (1.0 - accuracy).coerceIn(0.0, 1.0)
                )
            )
        } else {
            emptyList()
        }

        val report = WeaknessReport(
            topWeaknesses = sampleWeakness,
            aiSummary = "Nilai $jenjang: $nilai | Benar: $jumlahBenar/$totalSoal | Dijawab: $jumlahDijawab",
            coachingMessage = when {
                nilai >= 85 -> "Pertahankan konsistensi dan latih variasi soal HOTS."
                nilai >= 70 -> "Fokus ulangi bagian yang masih salah agar akurasi meningkat."
                else -> "Perkuat konsep dasar dulu sebelum mengulang simulasi penuh."
            },
            topicDiagnoses = if (salahCount > 0) {
                mapOf("Ringkasan Simulasi $jenjang" to "Terdapat $salahCount soal belum terjawab/salah.")
            } else {
                emptyMap()
            },
            recommendedTopics = if (salahCount > 0) listOf("Ringkasan Simulasi $jenjang") else emptyList(),
            recommendedSoalIds = emptyList(),
            source = ReportSource.OFFLINE_FALLBACK
        )

        setContent {
            MaterialTheme {
                WeaknessReportScreen(
                    report = report,
                    onStartRemedial = { soalIds ->
                        Toast.makeText(
                            this,
                            if (soalIds.isEmpty()) "Belum ada daftar soal remedial terpetakan."
                            else "Menyiapkan ${soalIds.size} soal remedial...",
                            Toast.LENGTH_SHORT
                        ).show()
                    },
                    onBackToList = { finish() }
                )
            }
        }
    }
}
