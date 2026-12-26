
package id.math315.soal150

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

class SoalSmpNativeActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContent {
            MaterialTheme(
                colorScheme = lightColorScheme(
                    primary = Color(0xFF15803D),
                    secondary = Color(0xFF16A34A),
                    background = Color(0xFFF0FDF4)
                )
            ) {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = Color(0xFFF0FDF4)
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
fun SoalSmpNativeScreen(
    onFinish: () -> Unit
) {
    val daftarSoal = SoalSmpNativeData.daftarSoal

    var nomorSoal by remember { mutableIntStateOf(0) }
    var jawabanDipilih by remember { mutableIntStateOf(-1) }
    var jumlahBenar by remember { mutableIntStateOf(0) }
    var selesai by remember { mutableStateOf(false) }

    val soal = daftarSoal[nomorSoal]

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(18.dp),
        verticalArrangement = Arrangement.Top
    ) {

        Text(
            text = "MATH315",
            fontSize = 14.sp,
            color = Color(0xFF15803D),
            fontWeight = FontWeight.Bold
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = "SOAL SMP NATIVE KOTLIN",
            fontSize = 23.sp,
            fontWeight = FontWeight.Bold,
            color = Color(0xFF14532D)
        )

        Spacer(modifier = Modifier.height(6.dp))

        Text(
            text = "Latihan Matematika SMP · 10 Soal",
            fontSize = 14.sp,
            color = Color.Gray
        )

        Spacer(modifier = Modifier.height(20.dp))

        if (!selesai) {

            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(
                    containerColor = Color.White
                )
            ) {
                Column(
                    modifier = Modifier.padding(18.dp)
                ) {

                    Text(
                        text = "SOAL ${nomorSoal + 1} DARI ${daftarSoal.size}",
                        color = Color(0xFF15803D),
                        fontWeight = FontWeight.Bold,
                        fontSize = 14.sp
                    )

                    Spacer(modifier = Modifier.height(14.dp))

                    Text(
                        text = soal.pertanyaan,
                        fontSize = 19.sp,
                        fontWeight = FontWeight.SemiBold,
                        color = Color(0xFF183153)
                    )

                    Spacer(modifier = Modifier.height(20.dp))

                    soal.pilihan.forEachIndexed { index, pilihan ->

                        val huruf = ('A' + index).toString()

                        val sudahMenjawab = jawabanDipilih != -1
                        val benar = index == soal.jawabanIndex
                        val dipilih = index == jawabanDipilih

                        val warna = when {
                            sudahMenjawab && benar ->
                                Color(0xFFDCFCE7)

                            dipilih && !benar ->
                                Color(0xFFFEE2E2)

                            else ->
                                Color(0xFFF1F5F9)
                        }

                        val warnaTeks = when {
                            sudahMenjawab && benar ->
                                Color(0xFF166534)

                            dipilih && !benar ->
                                Color(0xFF991B1B)

                            else ->
                                Color(0xFF183153)
                        }

                        Card(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 5.dp),
                            shape = RoundedCornerShape(12.dp),
                            colors = CardDefaults.cardColors(
                                containerColor = warna
                            ),
                            onClick = {
                                if (jawabanDipilih == -1) {
                                    jawabanDipilih = index

                                    if (index == soal.jawabanIndex) {
                                        jumlahBenar++
                                    }
                                }
                            }
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(15.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = "$huruf.",
                                    fontWeight = FontWeight.Bold,
                                    color = warnaTeks,
                                    fontSize = 16.sp
                                )

                                Text(
                                    text = "  $pilihan",
                                    color = warnaTeks,
                                    fontSize = 16.sp
                                )

                                Spacer(modifier = Modifier.weight(1f))

                                if (sudahMenjawab && benar) {
                                    Text(
                                        text = "✓",
                                        color = Color(0xFF15803D),
                                        fontWeight = FontWeight.Bold
                                    )
                                }

                                if (dipilih && !benar) {
                                    Text(
                                        text = "✗",
                                        color = Color.Red,
                                        fontWeight = FontWeight.Bold
                                    )
                                }
                            }
                        }
                    }
                }
            }

            if (jawabanDipilih != -1) {

                Spacer(modifier = Modifier.height(15.dp))

                val benar = jawabanDipilih == soal.jawabanIndex

                Card(
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(
                        containerColor = if (benar)
                            Color(0xFFDCFCE7)
                        else
                            Color(0xFFFEE2E2)
                    )
                ) {
                    Column(
                        modifier = Modifier.padding(16.dp)
                    ) {

                        Text(
                            text = if (benar)
                                "BENAR! 🎉"
                            else
                                "BELUM TEPAT",
                            fontWeight = FontWeight.Bold,
                            fontSize = 17.sp,
                            color = if (benar)
                                Color(0xFF166534)
                            else
                                Color(0xFF991B1B)
                        )

                        Spacer(modifier = Modifier.height(8.dp))

                        Text(
                            text = "Jawaban benar: ${
                                ('A' + soal.jawabanIndex)
                            }. ${soal.pilihan[soal.jawabanIndex]}",
                            fontWeight = FontWeight.Bold,
                            color = Color(0xFF183153)
                        )

                        Spacer(modifier = Modifier.height(8.dp))

                        Text(
                            text = "Pembahasan:",
                            fontWeight = FontWeight.Bold
                        )

                        Text(
                            text = soal.pembahasan,
                            color = Color(0xFF334155)
                        )
                    }
                }

                Spacer(modifier = Modifier.height(16.dp))

                Button(
                    onClick = {
                        if (nomorSoal < daftarSoal.lastIndex) {
                            nomorSoal++
                            jawabanDipilih = -1
                        } else {
                            selesai = true
                        }
                    },
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = Color(0xFF15803D)
                    )
                ) {
                    Text(
                        text = if (nomorSoal < daftarSoal.lastIndex)
                            "SOAL BERIKUTNYA →"
                        else
                            "LIHAT HASIL AKHIR"
                    )
                }
            }

        } else {

            Card(
                modifier = Modifier.fillMaxWidth(),
                colors = CardDefaults.cardColors(
                    containerColor = Color.White
                ),
                shape = RoundedCornerShape(18.dp)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(24.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {

                    Text(
                        text = "UJIAN SELESAI",
                        fontSize = 22.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF15803D)
                    )

                    Spacer(modifier = Modifier.height(20.dp))

                    Text(
                        text = "$jumlahBenar / ${daftarSoal.size}",
                        fontSize = 42.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF14532D)
                    )

                    Text(
                        text = "Jawaban benar",
                        color = Color.Gray
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(
                        text = "Nilai: ${
                            jumlahBenar * 100 / daftarSoal.size
                        }",
                        fontSize = 25.sp,
                        fontWeight = FontWeight.Bold
                    )

                    Spacer(modifier = Modifier.height(24.dp))

                    Button(
                        onClick = {
                            nomorSoal = 0
                            jawabanDipilih = -1
                            jumlahBenar = 0
                            selesai = false
                        },
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text("ULANGI LATIHAN")
                    }

                    Spacer(modifier = Modifier.height(8.dp))

                    Button(
                        onClick = onFinish,
                        modifier = Modifier.fillMaxWidth(),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = Color.Gray
                        )
                    ) {
                        Text("KEMBALI KE MENU")
                    }
                }
            }
        }
    }
}
