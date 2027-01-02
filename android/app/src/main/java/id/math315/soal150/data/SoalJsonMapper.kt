package id.math315.soal150.data

import id.math315.soal150.weakness.AttemptRecord
import org.json.JSONArray
import org.json.JSONObject
import java.util.Locale

class SoalJsonMapper {

    fun parseBank(rawJson: String): SoalBankLoadResult {
        val trimmed = rawJson.trim()
        if (trimmed.isEmpty()) return SoalBankLoadResult(emptyList(), 0)

        val array = extractQuestionArray(trimmed) ?: return SoalBankLoadResult(emptyList(), 0)

        val items = mutableListOf<SoalItem>()
        var skipped = 0

        for (i in 0 until array.length()) {
            val obj = array.optJSONObject(i)
            if (obj == null) {
                skipped++
                continue
            }

            val parsed = parseSingleSoal(obj, fallbackIndex = i + 1)
            if (parsed != null) {
                items.add(parsed)
            } else {
                skipped++
            }
        }

        return SoalBankLoadResult(items = items, skippedCount = skipped)
    }

    fun toAttemptRecords(
        bank: List<SoalItem>,
        answers: List<UserAnswerInput>
    ): List<AttemptRecord> {
        val bankById = bank.associateBy { it.id }

        return answers.mapNotNull { input ->
            val soal = bankById[input.soalId] ?: return@mapNotNull null
            val selected = input.selectedOption?.trim()?.uppercase(Locale.ROOT).orEmpty()
            val kunci = soal.kunciJawaban.trim().uppercase(Locale.ROOT)
            val isCorrect = selected.isNotEmpty() && kunci.isNotEmpty() && selected == kunci

            val distractorTag = if (!isCorrect) {
                resolveDistractorTag(soal, selected, input.durationMs)
            } else {
                null
            }

            AttemptRecord(
                soalId = soal.id,
                topik = soal.topik,
                subTopik = soal.subTopik,
                isCorrect = isCorrect,
                durationMs = input.durationMs.coerceAtLeast(0L),
                distractorTag = distractorTag
            )
        }
    }

    private fun extractQuestionArray(trimmed: String): JSONArray? {
        return when {
            trimmed.startsWith("[") -> JSONArray(trimmed)
            trimmed.startsWith("{") -> {
                val root = JSONObject(trimmed)
                val candidateKeys = listOf("soal", "soalsmp", "questions", "items", "data")
                candidateKeys.firstNotNullOfOrNull { key -> root.optJSONArray(key) }
            }
            else -> null
        }
    }

    private fun parseSingleSoal(obj: JSONObject, fallbackIndex: Int): SoalItem? {
        val nomor = obj.firstInt("nomor", "no", "number") ?: fallbackIndex
        val rawId = obj.firstString("id", "soalId", "kode")?.trim()
        val id = if (!rawId.isNullOrEmpty()) rawId else "soal_\$nomor"

        val pertanyaan = obj.firstString("pertanyaan", "soal", "question", "teks")?.trim().orEmpty()
        if (pertanyaan.isEmpty()) return null

        val topik = obj.firstString("topik", "materi", "kategori", "bab")
            ?.trim()
            ?.ifEmpty { "Umum" }
            ?: "Umum"

        val subTopik = obj.firstString("subTopik", "sub_topik", "submateri")
            ?.trim()
            ?.ifEmpty { "Umum" }
            ?: "Umum"

        val pilihan = parseOptions(obj)
        val kunci = obj.firstString("jawaban", "kunci", "kunciJawaban", "answer")
            ?.trim()
            ?.uppercase(Locale.ROOT)
            .orEmpty()

        val pembahasan = obj.firstString("pembahasan", "penjelasan", "explanation")
            ?.trim()
            .orEmpty()

        val distractorTags = parseDistractorTags(obj)

        return SoalItem(
            id = id,
            nomor = nomor,
            topik = topik,
            subTopik = subTopik,
            pertanyaan = pertanyaan,
            pilihan = pilihan,
            kunciJawaban = kunci,
            pembahasan = pembahasan,
            distractorTags = distractorTags
        )
    }

    private fun parseOptions(obj: JSONObject): Map<String, String> {
        val result = linkedMapOf<String, String>()

        val optObj = obj.optJSONObject("pilihan")
            ?: obj.optJSONObject("opsi")
            ?: obj.optJSONObject("options")

        if (optObj != null) {
            val keys = optObj.keys()
            while (keys.hasNext()) {
                val k = keys.next()
                val v = optObj.opt(k)?.toString()?.trim().orEmpty()
                if (v.isNotEmpty()) {
                    result[k.trim().uppercase(Locale.ROOT)] = v
                }
            }
            if (result.isNotEmpty()) return result
        }

        val labels = listOf("A", "B", "C", "D")
        val optArr = obj.optJSONArray("pilihan")
            ?: obj.optJSONArray("opsi")
            ?: obj.optJSONArray("options")

        if (optArr != null) {
            for (i in 0 until minOf(labels.size, optArr.length())) {
                val v = optArr.opt(i)?.toString()?.trim().orEmpty()
                if (v.isNotEmpty()) result[labels[i]] = v
            }
            if (result.isNotEmpty()) return result
        }

        for (label in labels) {
            val v = obj.firstString(label.lowercase(Locale.ROOT), label, "opsi_\${label.lowercase(Locale.ROOT)}")
            if (!v.isNullOrBlank()) {
                result[label] = v.trim()
            }
        }
        return result
    }

    private fun parseDistractorTags(obj: JSONObject): Map<String, String> {
        val tagObj = obj.optJSONObject("distractorTags")
            ?: obj.optJSONObject("distractor_tags")
            ?: return emptyMap()

        val map = mutableMapOf<String, String>()
        val keys = tagObj.keys()
        while (keys.hasNext()) {
            val k = keys.next()
            val v = tagObj.optString(k, "").trim()
            if (v.isNotEmpty()) {
                map[k.trim().uppercase(Locale.ROOT)] = v
            }
        }
        return map
    }

    private fun resolveDistractorTag(
        soal: SoalItem,
        selectedOption: String,
        durationMs: Long
    ): String {
        if (selectedOption.isEmpty()) return "Tidak terjawab"
        soal.distractorTags[selectedOption]?.let { return it }
        return if (durationMs < 15_000L) "Terburu-buru / kurang teliti" else "Konsep / rumus belum tepat"
    }

    private fun JSONObject.firstString(vararg keys: String): String? {
        for (key in keys) {
            if (has(key) && !isNull(key)) {
                val value = opt(key)?.toString()
                if (value != null) return value
            }
        }
        return null
    }

    private fun JSONObject.firstInt(vararg keys: String): Int? {
        for (key in keys) {
            if (has(key) && !isNull(key)) {
                val raw = opt(key)
                when (raw) {
                    is Number -> return raw.toInt()
                    is String -> raw.toIntOrNull()?.let { return it }
                }
            }
        }
        return null
    }
}
