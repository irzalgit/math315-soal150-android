
package id.math315.soal150

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val Navy = Color(0xFF172554)
private val Blue = Color(0xFF2563EB)
private val Purple = Color(0xFF7C3AED)
private val Green = Color(0xFF16A34A)
private val Red = Color(0xFFDC2626)
private val Background = Color(0xFFF1F5FF)

class SoalSmpNativeActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContent {
            MaterialTheme(
                colorScheme = lightColorScheme(
                    primary = Blue,
                    secondary = Purple,
                    background = Background
                )
            ) {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = Background
                ) {
                    SoalSmpNativeScreen(
                        onFinish = { finish() }
                    )
                }
            }
        }
    }
}

@Composable
fun SoalSmpNativeScreen(onFinish: () -> Unit) {
    val daftarSoal = SoalSmpNativeData.daftarSoal

    var nomorSoal by remember { mutableIntStateOf(0) }
    var jawabanDipilih by remember { mutableIntStateOf(-1) }
    var jumlahBenar by remember { mutableIntStateOf(0) }
    var selesai by remember { mutableStateOf(false) }

    if (daftarSoal.isEmpty()) {
        Box(
            modifier = Modifier.fillMaxSize(),
            contentAlignment = Alignment.Center
        ) {
            Text("Belum ada soal tersedia.")
        }
        return
    }

    val soal = daftarSoal[nomorSoal]
    val progress = if (selesai) 1f
        else (nomorSoal + 1).toFloat() / daftarSoal.size

    val animatedProgress by animateFloatAsState(
        targetValue = progress,
        label = "progress"
    )

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(bottom = 24.dp)
    ) {

        // HEADER GRADASI
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .background(
                    Brush.linearGradient(
                        listOf(
                            Color(0xFF1D4ED8),
                            Color(0xFF6D28D9),
                            Color(0xFF9333EA)
                        )
                    )
                )
                .padding(22.dp)
        ) {
            Column {
                Row(
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(42.dp)
                            .clip(RoundedCornerShape(13.dp))
                            .background(Color.White.copy(alpha = 0.2f)),
                        contentAlignment = Alignment.Center
                    ) {
                        Text("M", color = Color.White,
                            fontSize = 24.sp,
                            fontWeight = FontWeight.Black)
                    }

                    Spacer(Modifier.width(10.dp))

                    Column {
                        Text(
                            "MATH315",
                            color = Color.White,
                            fontWeight = FontWeight.Bold
                        )
                        Text(
                            "NATIVE KOTLIN EDITION",
                            color = Color.White.copy(alpha = 0.8f),
                            fontSize = 10.sp
                        )
                    }

                    Spacer(Modifier.weight(1f))

                    Text(
                        "SMP",
                        color = Color.White,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier
                            .clip(CircleShape)
                            .background(Color.White.copy(alpha = 0.2f))
                            .padding(horizontal = 15.dp, vertical = 8.dp)
                    )
                }

                Spacer(Modifier.height(24.dp))

                Text(
                    "Ayo Berlatih! 🚀",
                    color = Color.White,
                    fontSize = 27.sp,
                    fontWeight = FontWeight.ExtraBold
                )

                Text(
                    "Asah kemampuan matematika SMP kamu.",
                    color = Color.White.copy(alpha = 0.9f),
                    fontSize = 14.sp
                )

                Spacer(Modifier.height(20.dp))

                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    InfoBox(
                        "JUMLAH SOAL",
                        "${daftarSoal.size}",
                        Modifier.weight(1f)
                    )
                    InfoBox(
                        "JAWABAN BENAR",
                        "$jumlahBenar",
                        Modifier.weight(1f)
                    )
                    InfoBox(
                        "NOMOR",
                        if (selesai) "Selesai"
                        else "${nomorSoal + 1}/${daftarSoal.size}",
                        Modifier.weight(1f)
                    )
                }
            }
        }

        Column(Modifier.padding(horizontal = 18.dp)) {

            Spacer(Modifier.height(20.dp))

            if (!selesai) {

                // PROGRESS
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text(
                        "PROGRES LATIHAN",
                        color = Navy,
                        fontWeight = FontWeight.Bold,
                        fontSize = 12.sp
                    )
                    Text(
                        "${(progress * 100).toInt()}%",
                        color = Blue,
                        fontWeight = FontWeight.Bold
                    )
                }

                Spacer(Modifier.height(9.dp))

                LinearProgressIndicator(
                    progress = { animatedProgress },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(9.dp)
                        .clip(CircleShape),
                    color = Purple,
                    trackColor = Color(0xFFDBEAFE)
                )

                Spacer(Modifier.height(20.dp))

                // KARTU SOAL
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(23.dp),
                    colors = CardDefaults.cardColors(
                        containerColor = Color.White
                    ),
                    elevation = CardDefaults.cardElevation(5.dp)
                ) {
                    Column(Modifier.padding(20.dp)) {

                        Row(
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                "📝",
                                fontSize = 22.sp
                            )

                            Spacer(Modifier.width(9.dp))

                            Text(
                                "PERTANYAAN",
                                color = Blue,
                                fontWeight = FontWeight.Bold,
                                fontSize = 13.sp
                            )

                            Spacer(Modifier.weight(1f))

                            Text(
                                "SOAL ${nomorSoal + 1}",
                                color = Purple,
                                fontWeight = FontWeight.Bold,
                                fontSize = 12.sp,
                                modifier = Modifier
                                    .clip(CircleShape)
                                    .background(Color(0xFFF3E8FF))
                                    .padding(horizontal = 12.dp, vertical = 7.dp)
                            )
                        }

                        Spacer(Modifier.height(22.dp))

                        Text(
                            soal.pertanyaan,
                            color = Navy,
                            fontSize = 21.sp,
                            lineHeight = 30.sp,
                            fontWeight = FontWeight.Bold
                        )

                        Spacer(Modifier.height(22.dp))

                        Text(
                            "PILIH JAWABAN YANG BENAR",
                            color = Color.Gray,
                            fontSize = 11.sp,
                            fontWeight = FontWeight.Bold
                        )

                        Spacer(Modifier.height(12.dp))

                        val warnaPilihan = listOf(
                            Color(0xFFEFF6FF),
                            Color(0xFFFFF7ED),
                            Color(0xFFF5F3FF),
                            Color(0xFFFDF2F8)
                        )

                        soal.pilihan.forEachIndexed { index, pilihan ->

                            val huruf = ('A' + index).toString()
                            val benar = index == soal.jawabanIndex
                            val dipilih = index == jawabanDipilih
                            val sudahMenjawab = jawabanDipilih != -1

                            val warnaTarget = when {
                                sudahMenjawab && benar ->
                                    Color(0xFFDCFCE7)
                                dipilih && !benar ->
                                    Color(0xFFFEE2E2)
                                else ->
                                    warnaPilihan[index % warnaPilihan.size]
                            }

                            val warna by animateColorAsState(
                                targetValue = warnaTarget,
                                label = "warna pilihan"
                            )

                            val warnaTeks = when {
                                sudahMenjawab && benar -> Green
                                dipilih && !benar -> Red
                                else -> Navy
                            }

                            Card(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(vertical = 5.dp),
                                shape = RoundedCornerShape(16.dp),
                                colors = CardDefaults.cardColors(
                                    containerColor = warna
                                ),
                                elevation = CardDefaults.cardElevation(0.dp),
                                onClick = {
                                    if (jawabanDipilih == -1) {
                                        jawabanDipilih = index
                                        if (benar) jumlahBenar++
                                    }
                                }
                            ) {
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(15.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Box(
                                        modifier = Modifier
                                            .size(39.dp)
                                            .clip(RoundedCornerShape(12.dp))
                                            .background(
                                                if (sudahMenjawab && benar)
                                                    Green
                                                else if (dipilih && !benar)
                                                    Red
                                                else
                                                    Color.White
                                            ),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        Text(
                                            huruf,
                                            color = if (
                                                sudahMenjawab && (benar || dipilih)
                                            ) Color.White else Blue,
                                            fontWeight = FontWeight.ExtraBold,
                                            fontSize = 16.sp
                                        )
                                    }

                                    Spacer(Modifier.width(13.dp))

                                    Text(
                                        pilihan,
                                        color = warnaTeks,
                                        fontWeight = FontWeight.SemiBold,
                                        fontSize = 17.sp,
                                        modifier = Modifier.weight(1f)
                                    )

                                    if (sudahMenjawab && benar) {
                                        Text("✓", color = Green,
                                            fontSize = 23.sp,
                                            fontWeight = FontWeight.Bold)
                                    } else if (dipilih && !benar) {
                                        Text("✕", color = Red,
                                            fontSize = 23.sp,
                                            fontWeight = FontWeight.Bold)
                                    }
                                }
                            }
                        }
                    }
                }

                // PEMBAHASAN
                if (jawabanDipilih != -1) {
                    val benar = jawabanDipilih == soal.jawabanIndex

                    Spacer(Modifier.height(16.dp))

                    Card(
                        modifier = Modifier.fillMaxWidth(),
                        shape = RoundedCornerShape(19.dp),
                        colors = CardDefaults.cardColors(
                            containerColor = if (benar)
                                Color(0xFFDCFCE7)
                            else Color(0xFFFFE4E6)
                        )
                    ) {
                        Column(Modifier.padding(18.dp)) {

                            Text(
                                if (benar) "🎉 HEBAT! JAWABAN BENAR"
                                else "💡 JANGAN MENYERAH!",
                                color = if (benar) Green else Red,
                                fontWeight = FontWeight.ExtraBold,
                                fontSize = 16.sp
                            )

                            Spacer(Modifier.height(10.dp))

                            Text(
                                "Jawaban benar: ${'A' + soal.jawabanIndex}. " +
                                    soal.pilihan[soal.jawabanIndex],
                                color = Navy,
                                fontWeight = FontWeight.Bold
                            )

                            Spacer(Modifier.height(12.dp))

                            HorizontalDivider(
                                color = Color.Gray.copy(alpha = 0.2f)
                            )

                            Spacer(Modifier.height(12.dp))

                            Text(
                                "📖 PEMBAHASAN",
                                color = Navy,
                                fontWeight = FontWeight.Bold,
                                fontSize = 13.sp
                            )

                            Spacer(Modifier.height(7.dp))

                            Text(
                                soal.pembahasan,
                                color = Color(0xFF334155),
                                fontSize = 15.sp,
                                lineHeight = 23.sp
                            )
                        }
                    }

                    Spacer(Modifier.height(18.dp))

                    Button(
                        onClick = {
                            if (nomorSoal < daftarSoal.lastIndex) {
                                nomorSoal++
                                jawabanDipilih = -1
                            } else {
                                selesai = true
                            }
                        },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(56.dp),
                        shape = RoundedCornerShape(17.dp),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = Blue
                        )
                    ) {
                        Text(
                            if (nomorSoal < daftarSoal.lastIndex)
                                "SOAL BERIKUTNYA  →"
                            else "LIHAT HASIL AKHIR  🏆",
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }

            } else {

                // HALAMAN HASIL
                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(25.dp),
                    colors = CardDefaults.cardColors(
                        containerColor = Color.White
                    ),
                    elevation = CardDefaults.cardElevation(6.dp)
                ) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(25.dp),
                        horizontalAlignment = Alignment.CenterHorizontally
                    ) {

                        Text("🏆", fontSize = 65.sp)

                        Spacer(Modifier.height(10.dp))

                        Text(
                            "LATIHAN SELESAI!",
                            color = Navy,
                            fontSize = 24.sp,
                            fontWeight = FontWeight.ExtraBold
                        )

                        Text(
                            "Terima kasih sudah berlatih.",
                            color = Color.Gray
                        )

                        Spacer(Modifier.height(25.dp))

                        Box(
                            modifier = Modifier
                                .size(155.dp)
                                .clip(CircleShape)
                                .background(
                                    Brush.linearGradient(
                                        listOf(Blue, Purple)
                                    )
                                ),
                            contentAlignment = Alignment.Center
                        ) {
                            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                                Text(
                                    "${jumlahBenar * 100 / daftarSoal.size}",
                                    color = Color.White,
                                    fontSize = 48.sp,
                                    fontWeight = FontWeight.Black
                                )
                                Text(
                                    "NILAI",
                                    color = Color.White,
                                    fontWeight = FontWeight.Bold
                                )
                            }
                        }

                        Spacer(Modifier.height(22.dp))

                        Text(
                            "$jumlahBenar dari ${daftarSoal.size} soal benar",
                            color = Navy,
                            fontSize = 18.sp,
                            fontWeight = FontWeight.Bold
                        )

                        Text(
                            when {
                                jumlahBenar == daftarSoal.size ->
                                    "Luar biasa! Sempurna! 🌟"
                                jumlahBenar * 100 / daftarSoal.size >= 70 ->
                                    "Bagus! Terus tingkatkan! 💪"
                                else ->
                                    "Tetap semangat, coba lagi! 📚"
                            },
                            color = Purple,
                            fontWeight = FontWeight.SemiBold
                        )

                        Spacer(Modifier.height(25.dp))

                        Button(
                            onClick = {
                                nomorSoal = 0
                                jawabanDipilih = -1
                                jumlahBenar = 0
                                selesai = false
                            },
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(54.dp),
                            shape = RoundedCornerShape(15.dp)
                        ) {
                            Text(
                                "↻  ULANGI LATIHAN",
                                fontWeight = FontWeight.Bold
                            )
                        }

                        Spacer(Modifier.height(9.dp))

                        OutlinedButton(
                            onClick = onFinish,
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(54.dp),
                            shape = RoundedCornerShape(15.dp)
                        ) {
                            Text(
                                "←  KEMBALI KE MENU",
                                fontWeight = FontWeight.Bold
                            )
                        }
                    }
                }
            }

            Spacer(Modifier.height(20.dp))

            Text(
                "MATH315 • BELAJAR MATEMATIKA LEBIH MENYENANGKAN",
                color = Color.Gray,
                fontSize = 10.sp,
                modifier = Modifier.align(Alignment.CenterHorizontally)
            )
        }
    }
}

@Composable
private fun InfoBox(
    judul: String,
    nilai: String,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .clip(RoundedCornerShape(14.dp))
            .background(Color.White.copy(alpha = 0.18f))
            .padding(10.dp)
    ) {
        Text(
            judul,
            color = Color.White.copy(alpha = 0.8f),
            fontSize = 9.sp,
            fontWeight = FontWeight.Bold
        )
        Spacer(Modifier.height(5.dp))
        Text(
            nilai,
            color = Color.White,
            fontSize = 18.sp,
            fontWeight = FontWeight.ExtraBold
        )
    }
}
