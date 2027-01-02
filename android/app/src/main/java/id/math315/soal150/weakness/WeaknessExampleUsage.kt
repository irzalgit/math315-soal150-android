package id.math315.soal150.weakness

import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class WeaknessController(
    private val skill: WeaknessCoachSkill = WeaknessCoachSkill(aiProvider = null)
) {
    private val _report = MutableStateFlow<WeaknessReport?>(null)
    val report: StateFlow<WeaknessReport?> = _report.asStateFlow()

    suspend fun refresh(
        attempts: List<AttemptRecord>,
        bankSoalIds: Set<String>
    ) {
        val weights = mapOf(
            "Aljabar" to 1.25,
            "Geometri" to 1.20,
            "Statistika" to 1.10
        )
        _report.value = skill.generateReport(
            attempts = attempts,
            availableSoalIds = bankSoalIds,
            topicWeights = weights,
            limit = 3
        )
    }
}
