package id.math315.soal150.data

import id.math315.soal150.weakness.AttemptRecord

data class SoalItem(
    val id: String,
    val nomor: Int,
    val topik: String,
    val subTopik: String,
    val pertanyaan: String,
    val pilihan: Map<String, String>,
    val kunciJawaban: String,
    val pembahasan: String,
    val distractorTags: Map<String, String> = emptyMap()
)

data class UserAnswerInput(
    val soalId: String,
    val selectedOption: String?,
    val durationMs: Long
)

data class SoalBankLoadResult(
    val items: List<SoalItem>,
    val skippedCount: Int
)
