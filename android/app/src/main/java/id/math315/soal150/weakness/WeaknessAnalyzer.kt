package id.math315.soal150.weakness

import kotlin.math.max
import kotlin.math.min

class WeaknessAnalyzer(
    private val targetDurationMs: Long = 60_000L
) {
    fun analyze(
        attempts: List<AttemptRecord>,
        topicWeights: Map<String, Double> = emptyMap(),
        limit: Int = 3
    ): List<TopicWeakness> {
        if (attempts.isEmpty()) return emptyList()

        return attempts
            .groupBy { it.topik.trim().ifEmpty { "Lainnya" } }
            .map { (topik, items) ->
                val total = items.size
                val correct = items.count { it.isCorrect }
                val accuracy = correct.toDouble() / total.toDouble()
                val avgDuration = items.map { max(0L, it.durationMs) }.average().toLong()

                val topDistractor = items
                    .filter { !it.isCorrect }
                    .mapNotNull { it.distractorTag?.takeIf { tag -> tag.isNotBlank() } }
                    .groupingBy { it }
                    .eachCount()
                    .maxByOrNull { it.value }
                    ?.key

                val errorRate = 1.0 - accuracy
                val speedFactor = min(1.5, avgDuration.toDouble() / max(1L, targetDurationMs).toDouble())
                val weight = topicWeights[topik] ?: 1.0
                val volumeFactor = min(1.2, 0.6 + (total * 0.1))

                val priorityScore = (errorRate * 0.65 + (speedFactor - 0.5).coerceAtLeast(0.0) * 0.20 + (weight - 1.0).coerceAtLeast(0.0) * 0.15) * volumeFactor

                TopicWeakness(
                    topik = topik,
                    totalAttempted = total,
                    correctCount = correct,
                    accuracy = accuracy,
                    avgDurationMs = avgDuration,
                    topDistractor = topDistractor,
                    priorityScore = priorityScore
                )
            }
            .sortedWith(
                compareByDescending<TopicWeakness> { it.priorityScore }
                    .thenBy { it.accuracy }
                    .thenByDescending { it.avgDurationMs }
            )
            .take(limit)
    }

    fun pickRemedialSoalIds(
        attempts: List<AttemptRecord>,
        weakTopics: List<String>,
        availableSoalIds: Set<String>,
        maxCount: Int = 5
    ): List<String> {
        val topicSet = weakTopics.toSet()
        val wrongFirst = attempts
            .filter { !it.isCorrect && it.topik in topicSet && it.soalId in availableSoalIds }
            .sortedByDescending { it.durationMs }
            .map { it.soalId }
            .distinct()

        if (wrongFirst.size >= maxCount) return wrongFirst.take(maxCount)

        val slowCorrect = attempts
            .filter { it.isCorrect && it.topik in topicSet && it.soalId in availableSoalIds }
            .sortedByDescending { it.durationMs }
            .map { it.soalId }
            .distinct()

        return (wrongFirst + slowCorrect).distinct().take(maxCount)
    }
}
