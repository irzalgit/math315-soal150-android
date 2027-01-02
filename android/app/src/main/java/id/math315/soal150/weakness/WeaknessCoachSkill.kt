package id.math315.soal150.weakness

import org.json.JSONArray
import org.json.JSONObject

fun interface AiCompletionProvider {
    suspend fun completeJson(systemPrompt: String, userPrompt: String): String
}

class WeaknessCoachSkill(
    private val analyzer: WeaknessAnalyzer = WeaknessAnalyzer(),
    private val aiProvider: AiCompletionProvider? = null
) {
    suspend fun generateReport(
        attempts: List<AttemptRecord>,
        availableSoalIds: Set<String>,
        topicWeights: Map<String, Double> = emptyMap(),
        limit: Int = 3
    ): WeaknessReport {
        val topWeaknesses = analyzer.analyze(
            attempts = attempts,
            topicWeights = topicWeights,
            limit = limit
        )

        if (topWeaknesses.isEmpty()) {
            return WeaknessReport(
                topWeaknesses = emptyList(),
                aiSummary = "Belum ada riwayat pengerjaan soal SMP untuk dianalisis.",
                coachingMessage = "Kerjakan satu paket latihan terlebih dahulu agar kelemahan topik bisa terdeteksi.",
                topicDiagnoses = emptyMap(),
                recommendedTopics = emptyList(),
                recommendedSoalIds = emptyList(),
                source = ReportSource.OFFLINE_FALLBACK
            )
        }

        val fallbackIds = analyzer.pickRemedialSoalIds(
            attempts = attempts,
            weakTopics = topWeaknesses.map { it.topik },
            availableSoalIds = availableSoalIds,
            maxCount = 5
        )

        val provider = aiProvider
        if (provider != null) {
            try {
                val rawResponse = provider.completeJson(
                    systemPrompt = SYSTEM_PROMPT,
                    userPrompt = buildUserPrompt(topWeaknesses)
                )
                val parsed = parseAiJson(rawResponse)
                if (parsed != null && parsed.ringkasanKelemahan.isNotBlank()) {
                    val recommendedTopics = parsed.rekomendasiLatihan
                        .ifEmpty { topWeaknesses.map { it.topik } }
                        .distinct()

                    val mergedIds = analyzer.pickRemedialSoalIds(
                        attempts = attempts,
                        weakTopics = recommendedTopics,
                        availableSoalIds = availableSoalIds,
                        maxCount = 5
                    ).ifEmpty { fallbackIds }

                    return WeaknessReport(
                        topWeaknesses = topWeaknesses,
                        aiSummary = parsed.ringkasanKelemahan,
                        coachingMessage = parsed.pesanPembinaan.ifBlank { buildFallbackCoaching(topWeaknesses) },
                        topicDiagnoses = parsed.akarMasalahPerTopik,
                        recommendedTopics = recommendedTopics,
                        recommendedSoalIds = mergedIds,
                        source = ReportSource.AI_AGENT
                    )
                }
            } catch (_: Exception) {
                // Jatuh ke fallback deterministik agar UI tetap aman
            }
        }

        return WeaknessReport(
            topWeaknesses = topWeaknesses,
            aiSummary = buildFallbackSummary(topWeaknesses),
            coachingMessage = buildFallbackCoaching(topWeaknesses),
            topicDiagnoses = topWeaknesses.associate { w ->
                val distractorNote = w.topDistractor?.let { "Pola pengecoh dominan: \$it." } ?: "Perlu penguatan konsep dasar."
                w.topik to "Akurasi \${(w.accuracy * 100).toInt()}%, rata-rata \${w.avgDurationMs / 1000} dtk. \$distractorNote"
            },
            recommendedTopics = topWeaknesses.map { it.topik },
            recommendedSoalIds = fallbackIds,
            source = ReportSource.OFFLINE_FALLBACK
        )
    }

    private fun buildUserPrompt(weaknesses: List<TopicWeakness>): String {
        val arr = JSONArray()
        weaknesses.forEach { w ->
            arr.put(
                JSONObject()
                    .put("topik", w.topik)
                    .put("akurasi_persen", (w.accuracy * 100).toInt())
                    .put("jumlah_soal", w.totalAttempted)
                    .put("rata_rata_detik", w.avgDurationMs / 1000)
                    .put("pengecoh_dominan", w.topDistractor ?: "-")
            )
        }
        return JSONObject()
            .put("jenjang", "SMP")
            .put("ringkasan_topik_lemah", arr)
            .toString()
    }

    private fun parseAiJson(raw: String): AiWeaknessPayload? {
        val cleaned = raw
            .trim()
            .removePrefix("```json")
            .removePrefix("```")
            .removeSuffix("```")
            .trim()

        val start = cleaned.indexOf('{')
        val end = cleaned.lastIndexOf('}')
        if (start == -1 || end <= start) return null

        val obj = JSONObject(cleaned.substring(start, end + 1))
        val diagnosesObj = obj.optJSONObject("akarMasalahPerTopik")
        val diagnoses = mutableMapOf<String, String>()
        if (diagnosesObj != null) {
            val keys = diagnosesObj.keys()
            while (keys.hasNext()) {
                val k = keys.next()
                diagnoses[k] = diagnosesObj.optString(k, "")
            }
        }

        val recArr = obj.optJSONArray("rekomendasiLatihan")
        val recommendations = buildList {
            if (recArr != null) {
                for (i in 0 until recArr.length()) {
                    val item = recArr.optString(i, "").trim()
                    if (item.isNotEmpty()) add(item)
                }
            }
        }

        return AiWeaknessPayload(
            ringkasanKelemahan = obj.optString("ringkasanKelemahan", "").trim(),
            akarMasalahPerTopik = diagnoses,
            rekomendasiLatihan = recommendations,
            pesanPembinaan = obj.optString("pesanPembinaan", "").trim()
        )
    }

    private fun buildFallbackSummary(weaknesses: List<TopicWeakness>): String {
        val daftar = weaknesses.joinToString(", ") {
            "\${it.topik} (\${(it.accuracy * 100).toInt()}%)"
        }
        return "Fokus utama saat ini ada pada topik: \$daftar."
    }

    private fun buildFallbackCoaching(weaknesses: List<TopicWeakness>): String {
        val utama = weaknesses.first()
        return "Mulai dari 5 soal \${utama.topik} dengan ketelitian satuan dan tanda operasi sebelum mengejar kecepatan."
    }

    companion object {
        private const val SYSTEM_PROMPT = """
Anda adalah asisten pelatih akademik siswa SMP. Balas HANYA dengan JSON valid tanpa markdown.
Schema:
{
  "ringkasanKelemahan": "string singkat",
  "akarMasalahPerTopik": {"NamaTopik": "penyebab utama"},
  "rekomendasiLatihan": ["NamaTopik"],
  "pesanPembinaan": "kalimat motivasi dan strategi 1-2 kalimat"
}
Jangan menyebut ID soal yang tidak ada di input.
"""
    }
}
