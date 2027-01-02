package id.math315.soal150

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import id.math315.soal150.ui.WeaknessReportScreen
import id.math315.soal150.weakness.ReportSource
import id.math315.soal150.weakness.TopicWeakness
import id.math315.soal150.weakness.WeaknessReport
import kotlin.math.roundToInt

class WeaknessReportActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val jenjang = intent.getStringExtra("extra_jenjang") ?: "SMP"
        val nilai = intent.getIntExtra("extra_nilai", 0)
        val jumlahBenar = intent.getIntExtra("extra_jumlah_benar", 0)
        val totalSoal = intent.getIntExtra("extra_total_soal", 30).coerceAtLeast(1)
        val jumlahDijawab = intent.getIntExtra("extra_jumlah_dijawab", 0)

        val report = buildFallbackReport(
            jenjang = jenjang,
            nilai = nilai,
            jumlahBenar = jumlahBenar,
            totalSoal = totalSoal,
            jumlahDijawab = jumlahDijawab
        )

        setContent {
            WeaknessReportScreen(
                report = report,
                onStartRemedial = { _ -> finish() },
                onBackToList = { finish() }
            )
        }
    }

    private fun buildFallbackReport(
        jenjang: String,
        nilai: Int,
        jumlahBenar: Int,
        totalSoal: Int,
        jumlahDijawab: Int
    ): WeaknessReport {
        val baseRatio = (jumlahBenar.toDouble() / totalSoal.toDouble()).coerceIn(0.0, 1.0)
        val salahAtauKosong = (totalSoal - jumlahBenar).coerceAtLeast(0)
        val attemptedPerTopic = (totalSoal.coerceAtLeast(3) / 3).coerceAtLeast(1)

        val rawSpecs = listOf(
            Triple("Aljabar", 0.85, 74_000L) to "Salah tanda negatif",
            Triple("Geometri", 1.00, 68_000L) to "Lupa satuan luas",
            Triple("Statistika", 1.15, 52_000L) to "Salah hitung median"
        )

        val topics = rawSpecs.map { (spec, distractor) ->
            val (topik, factor, avgMs) = spec
            val acc = (baseRatio * factor).coerceIn(0.0, 1.0)
            val correct = (attemptedPerTopic * acc).roundToInt().coerceIn(0, attemptedPerTopic)
            val priority = ((1.0 - acc) * 100.0) + (avgMs / 10_000.0)
            TopicWeakness(
                topik = topik,
                totalAttempted = attemptedPerTopic,
                correctCount = correct,
                accuracy = acc,
                avgDurationMs = avgMs,
                topDistractor = distractor,
                priorityScore = priority
            )
        }.sortedByDescending { it.priorityScore }

        val diagnoses = mapOf(
            "Aljabar" to "Sering tertukar tanda saat memindahkan suku ke ruas lain.",
            "Geometri" to "Langkah rumus sudah benar, namun satuan hasil akhir sering terlewat.",
            "Statistika" to "Perlu mengurutkan data terlebih dahulu sebelum mencari nilai tengah."
        )

        val fokusUtama = topics.take(2).joinToString(" dan ") { w ->
            val pct = (w.accuracy * 100.0).roundToInt()
            w.topik + " (" + pct + "%)"
        }

        val remedialCount = salahAtauKosong.coerceAtMost(5)
        val recommendedIds = (1..remedialCount).map { idx -> "soal_smp_" + idx }
        val recommendedTopics = topics.take(2).map { it.topik }

        val summaryText = "Fokus utama " + jenjang + " saat ini ada pada " + fokusUtama + "."
        val coachText = if (salahAtauKosong == 0) {
            "Semua soal sudah benar. Lanjutkan latihan pengayaan untuk menjaga konsistensi."
        } else {
            "Nilai " + nilai + " (" + jumlahBenar + "/" + totalSoal + " benar, " +
                jumlahDijawab + " dijawab). Kerjakan " + remedialCount +
                " soal remedial perlahan dan cek ulang tanda operasi."
        }

        return WeaknessReport(
            topWeaknesses = topics,
            aiSummary = summaryText,
            coachingMessage = coachText,
            topicDiagnoses = diagnoses,
            recommendedTopics = recommendedTopics,
            recommendedSoalIds = recommendedIds,
            source = ReportSource.OFFLINE_FALLBACK
        )
    }
}
