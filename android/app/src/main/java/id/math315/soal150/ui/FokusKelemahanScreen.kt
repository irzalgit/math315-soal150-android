package id.math315.soal150.ui

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import id.math315.soal150.Elemen
import id.math315.soal150.SoalSmpNativeData
import id.math315.soal150.SoalSmpNativeItem
import kotlin.math.round

data class FokusElemenUi(
    val elemen: Elemen,
    val label: String,
    val totalSoal: Int,
    val benar: Int,
    val akurasiPersen: Int,
    val rataDetik: Int,
    val subelemenTerlemah: String?
)

fun Elemen.labelIndonesia(): String = when (this) {
    Elemen.BILANGAN -> "Bilangan"
    Elemen.ALJABAR -> "Aljabar"
    Elemen.GEOMETRI_PENGUKURAN -> "Geometri & Pengukuran"
    Elemen.DATA_PELUANG -> "Data & Peluang"
}

fun String.formatSubelemen(): String = replace('_', ' ')
    .split(' ')
    .filter { it.isNotBlank() }
    .joinToString(" ") { kata ->
        kata.replaceFirstChar { ch -> ch.uppercase() }
    }

fun hitungFokusKelemahan(
    soalList: List<SoalSmpNativeItem> = SoalSmpNativeData.daftarSoal,
    hasilJawaban: Map<String, Boolean>,
    durasiDetikPerSoal: Map<String, Int> = emptyMap()
): List<FokusElemenUi> {
    return Elemen.entries.map { elemen ->
        val items = soalList.filter { it.elemen == elemen }
        val total = items.size.coerceAtLeast(1)
        val benarCount = items.count { hasilJawaban[it.id] == true }
        val persen = round((benarCount.toDouble() / total) * 100).toInt()

        val durasiValid = items.mapNotNull { durasiDetikPerSoal[it.id] }
        val rataDetik = if (durasiValid.isNotEmpty()) durasiValid.average().toInt() else 0

        val subelemenTerlemah = items
            .filter { hasilJawaban[it.id] == false }
            .groupingBy { it.subelemen }
            .eachCount()
            .maxByOrNull { it.value }
            ?.key

        FokusElemenUi(
            elemen = elemen,
            label = elemen.labelIndonesia(),
            totalSoal = items.size,
            benar = benarCount,
            akurasiPersen = persen,
            rataDetik = rataDetik,
            subelemenTerlemah = subelemenTerlemah
        )
    }.sortedBy { it.akurasiPersen }
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun FokusKelemahanScreen(
    soalList: List<SoalSmpNativeItem> = SoalSmpNativeData.daftarSoal,
    hasilJawaban: Map<String, Boolean>,
    durasiDetikPerSoal: Map<String, Int> = emptyMap(),
    isOffline: Boolean = true,
    onLatihSoalTerlemah: (List<String>) -> Unit,
    onKembaliKeDaftarSoal: () -> Unit,
    modifier: Modifier = Modifier
) {
    val daftarFokus = remember(soalList, hasilJawaban, durasiDetikPerSoal) {
        hitungFokusKelemahan(
            soalList = soalList,
            hasilJawaban = hasilJawaban,
            durasiDetikPerSoal = durasiDetikPerSoal
        )
    }

    val totalSoal = soalList.size
    val totalDijawab = hasilJawaban.keys.count { id -> soalList.any { it.id == id } }
    val totalBenar = soalList.count { hasilJawaban[it.id] == true }
    val nilaiSkala100 = if (totalSoal > 0) {
        round((totalBenar.toDouble() / totalSoal) * 100).toInt()
    } else {
        0
    }

    val idSoalTerlemah = remember(daftarFokus, hasilJawaban, soalList) {
        val urutanElemen = daftarFokus.map { it.elemen }
        val prioritasSoal = soalList.sortedWith(
            compareBy<SoalSmpNativeItem>(
                { urutanElemen.indexOf(it.elemen).let { idx -> if (idx == -1) Int.MAX_VALUE else idx } },
                { if (hasilJawaban[it.id] == false) 0 else 1 }
            )
        )
        prioritasSoal.map { it.id }.take(5)
    }

    Scaffold(
        modifier = modifier.fillMaxSize(),
        topBar = {
            TopAppBar(
                title = {
                    Text(
                        text = "Fokus Kelemahan",
                        fontWeight = FontWeight.SemiBold
                    )
                },
                actions = {
                    Surface(
                        modifier = Modifier.padding(end = 12.dp),
                        shape = RoundedCornerShape(50),
                        color = MaterialTheme.colorScheme.secondaryContainer
                    ) {
                        Text(
                            text = if (isOffline) "Offline" else "Online",
                            fontSize = 12.sp,
                                fontWeight = FontWeight.Medium,
                            modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                        )
                    }
                }
            )
        },
        bottomBar = {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(MaterialTheme.colorScheme.surface)
                    .padding(horizontal = 16.dp, vertical = 12.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Button(
                    onClick = { onLatihSoalTerlemah(idSoalTerlemah) },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(48.dp),
                    shape = RoundedCornerShape(10.dp),
                    enabled = idSoalTerlemah.isNotEmpty()
                ) {
                    Text("Latih 5 Soal Terlemah")
                }

                OutlinedButton(
                    onClick = onKembaliKeDaftarSoal,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(48.dp),
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Text("Kembali ke Daftar Soal")
                }
            }
        }
    ) { innerPadding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding),
            contentPadding = PaddingValues(horizontal = 16.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            item(key = "ringkasan") {
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.55f),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = "Nilai $nilaiSkala100 ($totalBenar/$totalSoal benar, $totalDijawab dijawab). " +
                            "Fokuskan latihan remedial pada elemen dengan akurasi terendah.",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurface,
                        modifier = Modifier.padding(14.dp)
                    )
                }
            }

            item(key = "judul_prioritas") {
                Text(
                    text = "Prioritas Perbaikan",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.padding(top = 4.dp)
                )
            }

            items(
                items = daftarFokus,
                key = { it.elemen.name }
            ) { item ->
                FokusElemenCard(item = item)
            }
        }
    }
}

@Composable
private fun FokusElemenCard(
    item: FokusElemenUi,
    modifier: Modifier = Modifier
) {
    val progress = (item.akurasiPersen.coerceIn(0, 100)) / 100f
    val warnaBar = when {
        item.akurasiPersen < 40 -> MaterialTheme.colorScheme.error
        item.akurasiPersen < 70 -> MaterialTheme.colorScheme.tertiary
        else -> MaterialTheme.colorScheme.primary
    }

    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(14.dp),
        colors = CardDefaults.cardColors(
            containerColor = MaterialTheme.colorScheme.surfaceContainerLowest
        ),
        elevation = CardDefaults.cardElevation(defaultElevation = 1.dp)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = item.label,
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "${item.akurasiPersen}% • ${item.rataDetik} dtk/soal",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }

            Box(modifier = Modifier.fillMaxWidth()) {
                LinearProgressIndicator(
                    progress = { progress },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(8.dp)
                        .clip(RoundedCornerShape(50)),
                    color = warnaBar,
                    trackColor = MaterialTheme.colorScheme.surfaceVariant
                )
            }

            Text(
                text = "Benar ${item.benar} dari ${item.totalSoal} soal",
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )

            item.subelemenTerlemah?.let { sub ->
                Surface(
                    shape = RoundedCornerShape(6.dp),
                    color = MaterialTheme.colorScheme.secondaryContainer
                ) {
                    Text(
                        text = "Subelemen terlemah: ${sub.formatSubelemen()}",
                        fontSize = 12.sp,
                                fontWeight = FontWeight.Medium,
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                    )
                }
            }
        }
    }
}
