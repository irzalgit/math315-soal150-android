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
        val totalSoal = intent.getIntExtra("extra_total_soal", SoalSmpNativeData.daftarSoal.size).coerceAtLeast(1)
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
        val soalBank = SoalSmpNativeData.daftarSoal
        val bankSize = soalBank.size.coerceAtLeast(1)
        val baseRatio = (jumlahBenar.toDouble() / totalSoal.toDouble()).coerceIn(0.0, 1.0)
        val salahAtauKosong = (totalSoal - jumlahBenar).coerceAtLeast(0)

        val elementSpecs = listOf(
            Elemen.BILANGAN to Triple("Bilangan", 0.90, 60_000L),
            Elemen.ALJABAR to Triple("Aljabar", 0.85, 74_000L),
            Elemen.GEOMETRI_PENGUKURAN to Triple("Geometri & Pengukuran", 1.00, 68_000L),
            Elemen.DATA_PELUANG to Triple("Data & Peluang", 1.10, 52_000L)
        )

        val topics = elementSpecs.map { (elemen, spec) ->
            val (label, factor, avgMs) = spec
            val soalElemen = soalBank.filter { it.elemen == elemen }
            val proporsiSoal = soalElemen.size.toDouble() / bankSize.toDouble()
            val attempted = (jumlahDijawab * proporsiSoal).roundToInt().coerceIn(0, soalElemen.size.coerceAtLeast(1))
            val acc = (baseRatio * factor).coerceIn(0.0, 1.0)
            val correct = (attempted * acc).roundToInt().coerceIn(0, attempted)
            val priority = ((1.0 - acc) * 100.0) + (avgMs / 10_000.0)

            val subelemenContoh = soalElemen.firstOrNull()?.subelemen?.replace('_', ' ') ?: label.lowercase()

            TopicWeakness(
                topik = label,
                totalAttempted = attempted,
                correctCount = correct,
                accuracy = acc,
                avgDurationMs = avgMs,
                topDistractor = "Subelemen: $subelemenContoh",
                priorityScore = priority
            )
        }.sortedByDescending { it.priorityScore }

        val diagnoses = mapOf(
            "Bilangan" to "Perlu ketelitian pada pecahan, perbandingan, dan operasi bilangan bulat.",
            "Aljabar" to "Cek kembali tanda operasi dan penyederhanaan suku sejenis.",
            "Geometri & Pengukuran" to "Pastikan rumus luas, keliling, volume, dan konversi satuan sesuai.",
            "Data & Peluang" to "Urutkan data sebelum menentukan median serta cek ruang sampel peluang."
        )

        val fokusUtama = topics.take(2).joinToString(" dan ") { w ->
            val pct = (w.accuracy * 100.0).roundToInt()
            "${w.topik} ($pct%)"
        }

        val remedialCount = salahAtauKosong.coerceAtMost(5)
        val topikPrioritas = topics.take(2).map { it.topik }.toSet()
        val recommendedIds = soalBank
            .filter { elemenLabel(it.elemen) in topikPrioritas }
            .map { it.id }
            .take(remedialCount)
            .ifEmpty { soalBank.take(remedialCount).map { it.id } }

        val summaryText = "Fokus utama $jenjang saat ini ada pada $fokusUtama."
        val coachText = if (salahAtauKosong == 0) {
            "Semua soal sudah benar. Lanjutkan latihan pengayaan untuk menjaga konsistensi."
        } else {
            "Nilai $nilai ($jumlahBenar/$totalSoal benar, $jumlahDijawab dijawab). " +
                "Kerjakan $remedialCount soal remedial perlahan dan cek ulang tanda operasi."
        }

        return WeaknessReport(
            topWeaknesses = topics,
            aiSummary = summaryText,
            coachingMessage = coachText,
            topicDiagnoses = diagnoses,
            recommendedTopics = topics.take(2).map { it.topik },
            recommendedSoalIds = recommendedIds,
            source = ReportSource.OFFLINE_FALLBACK
        )
    }

    private fun elemenLabel(elemen: Elemen): String = when (elemen) {
        Elemen.BILANGAN -> "Bilangan"
        Elemen.ALJABAR -> "Aljabar"
        Elemen.GEOMETRI_PENGUKURAN -> "Geometri & Pengukuran"
        Elemen.DATA_PELUANG -> "Data & Peluang"
    }
}
