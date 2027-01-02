package id.math315.soal150.weakness

data class AttemptRecord(
    val soalId: String,
    val topik: String,
    val subTopik: String = "Umum",
    val isCorrect: Boolean,
    val durationMs: Long,
    val distractorTag: String? = null
)

data class TopicWeakness(
    val topik: String,
    val totalAttempted: Int,
    val correctCount: Int,
    val accuracy: Double,
    val avgDurationMs: Long,
    val topDistractor: String?,
    val priorityScore: Double
)

data class AiWeaknessPayload(
    val ringkasanKelemahan: String = "",
    val akarMasalahPerTopik: Map<String, String> = emptyMap(),
    val rekomendasiLatihan: List<String> = emptyList(),
    val pesanPembinaan: String = ""
)

data class WeaknessReport(
    val topWeaknesses: List<TopicWeakness>,
    val aiSummary: String,
    val coachingMessage: String,
    val topicDiagnoses: Map<String, String>,
    val recommendedTopics: List<String>,
    val recommendedSoalIds: List<String>,
    val source: ReportSource
)

enum class ReportSource {
    AI_AGENT,
    OFFLINE_FALLBACK
}
