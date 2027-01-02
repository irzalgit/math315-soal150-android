
package id.math315.soal150

import android.os.CancellationSignal
import android.content.Intent
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.credentials.ClearCredentialStateRequest
import androidx.credentials.CredentialManager
import androidx.credentials.CredentialManagerCallback
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.credentials.GetCredentialResponse
import androidx.credentials.exceptions.ClearCredentialException
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.GetCredentialException
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.google.android.libraries.identity.googleid.GoogleIdTokenParsingException
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseUser
import com.google.firebase.auth.GoogleAuthProvider
import kotlinx.coroutines.delay

class SoalSmpNativeActivity : ComponentActivity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        setContent {
            MaterialTheme {
                SoalSmpNativeScreen(
                    onBack = { finish() },
                    onGoogleSignIn = { callback -> signInWithGoogle(callback) },
                    onGoogleSignOut = { callback -> signOutFromGoogle(callback) }
                )
            }
        }
    }

    private fun signInWithGoogle(onComplete: (FirebaseUser?, String?) -> Unit) {
        val clientIdResource = resources.getIdentifier(
            "default_web_client_id",
            "string",
            packageName
        )
        val clientId = if (clientIdResource == 0) {
            null
        } else {
            getString(clientIdResource).takeIf { it.isNotBlank() }
        }
        if (clientId == null) {
            onComplete(
                null,
                "Konfigurasi Google Sign-In belum lengkap. Periksa google-services.json dan provider Google di Firebase."
            )
            return
        }

        val googleIdOption = GetGoogleIdOption.Builder()
            .setFilterByAuthorizedAccounts(false)
            .setServerClientId(clientId)
            .setAutoSelectEnabled(false)
            .build()
        val request = GetCredentialRequest.Builder()
            .addCredentialOption(googleIdOption)
            .build()
        val credentialManager = CredentialManager.create(this)
        val mainExecutor = ContextCompat.getMainExecutor(this)

        credentialManager.getCredentialAsync(
            this,
            request,
            CancellationSignal(),
            mainExecutor,
            object : CredentialManagerCallback<GetCredentialResponse, GetCredentialException> {
                override fun onResult(result: GetCredentialResponse) {
                    val credential = result.credential
                    if (credential !is CustomCredential ||
                        credential.type != GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL
                    ) {
                        onComplete(null, "Jenis kredensial Google tidak dikenali.")
                        return
                    }

                    val googleCredential = try {
                        GoogleIdTokenCredential.createFrom(credential.data)
                    } catch (e: GoogleIdTokenParsingException) {
                        onComplete(null, "Token Google tidak valid: ${e.message}")
                        return
                    }

                    val firebaseCredential = GoogleAuthProvider.getCredential(
                        googleCredential.idToken,
                        null
                    )
                    FirebaseAuth.getInstance()
                        .signInWithCredential(firebaseCredential)
                        .addOnCompleteListener(this@SoalSmpNativeActivity) { task ->
                            if (task.isSuccessful) {
                                onComplete(FirebaseAuth.getInstance().currentUser, null)
                            } else {
                                onComplete(
                                    null,
                                    "Login gagal: ${task.exception?.localizedMessage ?: "kesalahan tidak diketahui"}"
                                )
                            }
                        }
                }

                override fun onError(e: GetCredentialException) {
                    if (e is GetCredentialCancellationException) {
                        onComplete(null, null)
                    } else {
                        onComplete(
                            null,
                            "Login Google gagal: ${e.message ?: e.type}"
                        )
                    }
                }
            }
        )
    }

    private fun signOutFromGoogle(onComplete: (String?) -> Unit) {
        FirebaseAuth.getInstance().signOut()
        CredentialManager.create(this).clearCredentialStateAsync(
            ClearCredentialStateRequest(),
            CancellationSignal(),
            ContextCompat.getMainExecutor(this),
            object : CredentialManagerCallback<Void?, ClearCredentialException> {
                override fun onResult(result: Void?) = onComplete(null)
                override fun onError(e: ClearCredentialException) {
                    onComplete("Firebase sudah keluar, tetapi sesi Google perangkat tidak dapat dibersihkan.")
                }
            }
        )
    }
}

@Composable
fun SoalSmpNativeScreen(
    onBack: () -> Unit,
    onGoogleSignIn: (((FirebaseUser?, String?) -> Unit) -> Unit),
    onGoogleSignOut: ((String?) -> Unit) -> Unit
) {
    val daftarSoal = SoalSmpNativeData.daftarSoal
    val totalSoal = daftarSoal.size

    var googleUser by remember { mutableStateOf(FirebaseAuth.getInstance().currentUser) }
    var googleSignInLoading by remember { mutableStateOf(false) }
    var googleSignInError by remember { mutableStateOf<String?>(null) }

    var nomorSoal by remember { mutableIntStateOf(0) }
    var sisaWaktu by remember { mutableIntStateOf(75 * 60) }
    var selesai by remember { mutableStateOf(false) }
    var waktuHabis by remember { mutableStateOf(false) }

    // Jawaban pilihan ganda
    val jawabanTunggal = remember {
        mutableStateMapOf<Int, Int>()
    }

    // Jawaban pilihan ganda kompleks
    val jawabanMulti = remember {
        mutableStateMapOf<Int, Set<Int>>()
    }

    // Jawaban benar/salah
    val jawabanKategori = remember {
        mutableStateMapOf<String, Boolean>()
    }

    // Soal yang sudah diperiksa
    val sudahDiperiksa = remember {
        mutableStateListOf<Int>()
    }

    // Hitung nilai setiap soal
    fun cekJawaban(index: Int): Boolean {
        val soal = daftarSoal[index]

        return when (soal.tipe) {
            SoalSmpNativeTipe.PILIHAN_GANDA -> {
                jawabanTunggal[index] == soal.jawabanIndex
            }

            SoalSmpNativeTipe.MCMA -> {
                jawabanMulti[index] == soal.jawabanMulti
            }

            SoalSmpNativeTipe.BENAR_SALAH -> {
                soal.pernyataan.indices.all { i ->
                    jawabanKategori["$index-$i"] ==
                        soal.pernyataan[i].benar
                }
            }
        }
    }

    // Timer berjalan otomatis
    LaunchedEffect(selesai) {
        while (!selesai && sisaWaktu > 0) {
            delay(1000)
            sisaWaktu--

            if (sisaWaktu <= 0) {
                waktuHabis = true
                selesai = true
            }
        }
    }

    val jumlahBenar = daftarSoal.indices.count {
        cekJawaban(it)
    }

    val jumlahDijawab = daftarSoal.indices.count { index ->
        when (daftarSoal[index].tipe) {
            SoalSmpNativeTipe.PILIHAN_GANDA ->
                jawabanTunggal.containsKey(index)

            SoalSmpNativeTipe.MCMA ->
                !jawabanMulti[index].isNullOrEmpty()

            SoalSmpNativeTipe.BENAR_SALAH ->
                daftarSoal[index].pernyataan.indices.all { i ->
                    jawabanKategori.containsKey("$index-$i")
                }
        }
    }

    val menit = sisaWaktu / 60
    val detik = sisaWaktu % 60
    val formatWaktu = "%02d:%02d".format(menit, detik)

    val warnaBiru = Color(0xFF2563EB)
    val warnaUngu = Color(0xFF7C3AED)
    val warnaHijau = Color(0xFF16A34A)
    val warnaMerah = Color(0xFFDC2626)

    val latar = Brush.verticalGradient(
        colors = listOf(
            Color(0xFFEFF6FF),
            Color(0xFFF5F3FF),
            Color(0xFFF8FAFC)
        )
    )

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(latar)
            .verticalScroll(rememberScrollState())
            .padding(16.dp)
    ) {

        // HEADER
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(24.dp),
            colors = CardDefaults.cardColors(
                containerColor = warnaBiru
            )
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(
                        Brush.linearGradient(
                            listOf(
                                Color(0xFF2563EB),
                                Color(0xFF7C3AED)
                            )
                        )
                    )
                    .padding(20.dp)
            ) {
                Text(
                    text = "MATH315",
                    color = Color.White,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Bold
                )

                Spacer(Modifier.height(8.dp))

                Text(
                    text = "SIMULASI TKA MATEMATIKA",
                    color = Color.White,
                    fontSize = 21.sp,
                    fontWeight = FontWeight.ExtraBold
                )

                Text(
                    text = "SMP/MTs 2027",
                    color = Color.White,
                    fontSize = 18.sp,
                    fontWeight = FontWeight.Bold
                )

                Spacer(Modifier.height(12.dp))

                Text(
                    text = "30 Soal • 75 Menit • Prediksi Latihan",
                    color = Color.White.copy(alpha = 0.9f),
                    fontSize = 13.sp
                )
            }
        }

        Spacer(Modifier.height(16.dp))

        GoogleLoginCard(
            user = googleUser,
            isLoading = googleSignInLoading,
            errorMessage = googleSignInError,
            onSignIn = {
                googleSignInLoading = true
                googleSignInError = null
                onGoogleSignIn { user, error ->
                    googleSignInLoading = false
                    googleUser = user ?: FirebaseAuth.getInstance().currentUser
                    googleSignInError = error
                }
            },
            onSignOut = {
                googleUser = null
                googleSignInError = null
                onGoogleSignOut { error ->
                    googleSignInError = error
                }
            }
        )

        Spacer(Modifier.height(16.dp))

        if (!selesai) {

            // INFORMASI WAKTU DAN PROGRES
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                InfoTkaCard(
                    modifier = Modifier.weight(1f),
                    judul = "WAKTU",
                    nilai = formatWaktu,
                    warna = if (sisaWaktu <= 300) warnaMerah else warnaBiru
                )

                InfoTkaCard(
                    modifier = Modifier.weight(1f),
                    judul = "DIJAWAB",
                    nilai = "$jumlahDijawab / $totalSoal",
                    warna = warnaHijau
                )
            }

            Spacer(Modifier.height(14.dp))

            LinearProgressIndicator(
                progress = {
                    (nomorSoal + 1).toFloat() / totalSoal.toFloat()
                },
                modifier = Modifier
                    .fillMaxWidth()
                    .height(8.dp),
                color = warnaBiru,
                trackColor = Color(0xFFDBEAFE)
            )

            Spacer(Modifier.height(18.dp))

            val soal = daftarSoal[nomorSoal]
            val sudahCek = sudahDiperiksa.contains(nomorSoal)

            // NOMOR DAN JENIS SOAL
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "SOAL ${nomorSoal + 1} DARI $totalSoal",
                    color = warnaBiru,
                    fontWeight = FontWeight.ExtraBold,
                    fontSize = 14.sp
                )

                val jenis = when (soal.tipe) {
                    SoalSmpNativeTipe.PILIHAN_GANDA -> "PILIHAN GANDA"
                    SoalSmpNativeTipe.MCMA -> "MCMA"
                    SoalSmpNativeTipe.BENAR_SALAH -> "BENAR / SALAH"
                }

                Surface(
                    color = Color(0xFFEDE9FE),
                    shape = RoundedCornerShape(20.dp)
                ) {
                    Text(
                        text = jenis,
                        modifier = Modifier.padding(
                            horizontal = 12.dp,
                            vertical = 7.dp
                        ),
                        color = warnaUngu,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
            }

            Spacer(Modifier.height(12.dp))

            // KARTU PERTANYAAN
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(20.dp),
                colors = CardDefaults.cardColors(
                    containerColor = Color.White
                ),
                elevation = CardDefaults.cardElevation(3.dp)
            ) {
                Column(Modifier.padding(18.dp)) {
                    Text(
                        text = soal.pertanyaan,
                        fontSize = 17.sp,
                        lineHeight = 25.sp,
                        fontWeight = FontWeight.Bold,
                        color = Color(0xFF172554)
                    )

                    if (soal.tipe == SoalSmpNativeTipe.MCMA) {
                        Spacer(Modifier.height(10.dp))
                        Text(
                            text = "Pilih semua jawaban yang benar.",
                            color = warnaUngu,
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }

                    if (soal.tipe == SoalSmpNativeTipe.BENAR_SALAH) {
                        Spacer(Modifier.height(10.dp))
                        Text(
                            text = "Tentukan Benar atau Salah untuk setiap pernyataan.",
                            color = warnaUngu,
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }

            Spacer(Modifier.height(14.dp))

            // PILIHAN GANDA BIASA
            if (soal.tipe == SoalSmpNativeTipe.PILIHAN_GANDA) {

                soal.pilihan.forEachIndexed { index, pilihan ->

                    val dipilih = jawabanTunggal[nomorSoal] == index

                    val warnaKartu = when {
                        sudahCek && index == soal.jawabanIndex ->
                            Color(0xFFDCFCE7)

                        sudahCek && dipilih && index != soal.jawabanIndex ->
                            Color(0xFFFEE2E2)

                        dipilih -> Color(0xFFDBEAFE)

                        else -> Color.White
                    }

                    Card(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 5.dp),
                        shape = RoundedCornerShape(15.dp),
                        colors = CardDefaults.cardColors(
                            containerColor = warnaKartu
                        ),
                        onClick = {
                            if (!sudahCek) {
                                jawabanTunggal[nomorSoal] = index
                            }
                        }
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(13.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            RadioButton(
                                selected = dipilih,
                                onClick = {
                                    if (!sudahCek) {
                                        jawabanTunggal[nomorSoal] = index
                                    }
                                },
                                enabled = !sudahCek
                            )

                            Text(
                                text = "${'A' + index}. $pilihan",
                                modifier = Modifier.padding(start = 8.dp),
                                fontSize = 15.sp,
                                color = Color(0xFF1E293B)
                            )
                        }
                    }
                }
            }

            // PILIHAN GANDA KOMPLEKS
            if (soal.tipe == SoalSmpNativeTipe.MCMA) {

                soal.pilihan.forEachIndexed { index, pilihan ->

                    val dipilih =
                        jawabanMulti[nomorSoal]?.contains(index) == true

                    val warnaKartu = when {
                        sudahCek && soal.jawabanMulti.contains(index) ->
                            Color(0xFFDCFCE7)

                        sudahCek && dipilih ->
                            Color(0xFFFEE2E2)

                        dipilih -> Color(0xFFEDE9FE)

                        else -> Color.White
                    }

                    Card(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 5.dp),
                        shape = RoundedCornerShape(15.dp),
                        colors = CardDefaults.cardColors(
                            containerColor = warnaKartu
                        ),
                        onClick = {
                            if (!sudahCek) {
                                val lama =
                                    jawabanMulti[nomorSoal] ?: emptySet()

                                jawabanMulti[nomorSoal] =
                                    if (dipilih) {
                                        lama - index
                                    } else {
                                        lama + index
                                    }
                            }
                        }
                    ) {
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(12.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Checkbox(
                                checked = dipilih,
                                onCheckedChange = {
                                    if (!sudahCek) {
                                        val lama =
                                            jawabanMulti[nomorSoal] ?: emptySet()

                                        jawabanMulti[nomorSoal] =
                                            if (it) lama + index
                                            else lama - index
                                    }
                                },
                                enabled = !sudahCek
                            )

                            Text(
                                text = "${'A' + index}. $pilihan",
                                modifier = Modifier.padding(start = 8.dp),
                                fontSize = 15.sp,
                                color = Color(0xFF1E293B)
                            )
                        }
                    }
                }
            }

            // BENAR / SALAH
            if (soal.tipe == SoalSmpNativeTipe.BENAR_SALAH) {

                soal.pernyataan.forEachIndexed { index, pernyataan ->

                    val kunci = "$nomorSoal-$index"
                    val jawaban = jawabanKategori[kunci]

                    val warnaKartu = when {
                        sudahCek && jawaban == pernyataan.benar ->
                            Color(0xFFDCFCE7)

                        sudahCek && jawaban != null ->
                            Color(0xFFFEE2E2)

                        else -> Color.White
                    }

                    Card(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 6.dp),
                        shape = RoundedCornerShape(15.dp),
                        colors = CardDefaults.cardColors(
                            containerColor = warnaKartu
                        )
                    ) {
                        Column(Modifier.padding(13.dp)) {

                            Text(
                                text = "${index + 1}. ${pernyataan.teks}",
                                fontSize = 14.sp,
                                lineHeight = 21.sp,
                                fontWeight = FontWeight.Medium,
                                color = Color(0xFF1E293B)
                            )

                            Spacer(Modifier.height(10.dp))

                            Row(
                                horizontalArrangement = Arrangement.spacedBy(10.dp)
                            ) {
                                Button(
                                    onClick = {
                                        if (!sudahCek) {
                                            jawabanKategori[kunci] = true
                                        }
                                    },
                                    enabled = !sudahCek,
                                    colors = ButtonDefaults.buttonColors(
                                        containerColor =
                                            if (jawaban == true) warnaHijau
                                            else Color(0xFFE2E8F0),
                                        contentColor =
                                            if (jawaban == true) Color.White
                                            else Color(0xFF334155)
                                    )
                                ) {
                                    Text("Benar")
                                }

                                Button(
                                    onClick = {
                                        if (!sudahCek) {
                                            jawabanKategori[kunci] = false
                                        }
                                    },
                                    enabled = !sudahCek,
                                    colors = ButtonDefaults.buttonColors(
                                        containerColor =
                                            if (jawaban == false) warnaMerah
                                            else Color(0xFFE2E8F0),
                                        contentColor =
                                            if (jawaban == false) Color.White
                                            else Color(0xFF334155)
                                    )
                                ) {
                                    Text("Salah")
                                }
                            }
                        }
                    }
                }
            }

            Spacer(Modifier.height(14.dp))

            // PERIKSA JAWABAN
            if (!sudahCek) {
                Button(
                    onClick = {
                        val lengkap = when (soal.tipe) {
                            SoalSmpNativeTipe.PILIHAN_GANDA ->
                                jawabanTunggal.containsKey(nomorSoal)

                            SoalSmpNativeTipe.MCMA ->
                                !jawabanMulti[nomorSoal].isNullOrEmpty()

                            SoalSmpNativeTipe.BENAR_SALAH ->
                                soal.pernyataan.indices.all {
                                    jawabanKategori.containsKey("$nomorSoal-$it")
                                }
                        }

                        if (lengkap) {
                            sudahDiperiksa.add(nomorSoal)
                        }
                    },
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = warnaUngu
                    ),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Text(
                        "PERIKSA JAWABAN",
                        modifier = Modifier.padding(5.dp),
                        fontWeight = FontWeight.Bold
                    )
                }
            }

            // HASIL PEMERIKSAAN DAN PEMBAHASAN
            if (sudahCek) {

                val benar = cekJawaban(nomorSoal)

                Card(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(18.dp),
                    colors = CardDefaults.cardColors(
                        containerColor = if (benar) {
                            Color(0xFFDCFCE7)
                        } else {
                            Color(0xFFFEE2E2)
                        }
                    )
                ) {
                    Column(Modifier.padding(16.dp)) {

                        Text(
                            text = if (benar) {
                                "BENAR! Hebat!"
                            } else {
                                "Belum tepat. Tetap semangat!"
                            },
                            fontWeight = FontWeight.ExtraBold,
                            fontSize = 17.sp,
                            color = if (benar) warnaHijau else warnaMerah
                        )

                        Spacer(Modifier.height(8.dp))

                        Text(
                            text = "Pembahasan:",
                            fontWeight = FontWeight.Bold,
                            color = Color(0xFF1E293B)
                        )

                        Text(
                            text = soal.pembahasan,
                            color = Color(0xFF334155),
                            fontSize = 14.sp,
                            lineHeight = 22.sp
                        )
                    }
                }
            }

            Spacer(Modifier.height(18.dp))

            // NAVIGASI
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                OutlinedButton(
                    onClick = {
                        if (nomorSoal > 0) nomorSoal--
                    },
                    enabled = nomorSoal > 0,
                    modifier = Modifier.weight(1f)
                ) {
                    Text("Sebelumnya")
                }

                Button(
                    onClick = {
                        if (nomorSoal < totalSoal - 1) {
                            nomorSoal++
                        } else {
                            selesai = true
                        }
                    },
                    modifier = Modifier.weight(1f),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = warnaBiru
                    )
                ) {
                    Text(
                        if (nomorSoal == totalSoal - 1) {
                            "Selesai"
                        } else {
                            "Berikutnya"
                        }
                    )
                }
            }

            Spacer(Modifier.height(12.dp))

            TextButton(
                onClick = { selesai = true },
                modifier = Modifier.align(Alignment.CenterHorizontally)
            ) {
                Text(
                    "Akhiri Simulasi",
                    color = warnaMerah
                )
            }

        } else {

            // HALAMAN HASIL AKHIR
            Card(
                modifier = Modifier.fillMaxWidth(),
                shape = RoundedCornerShape(24.dp),
                colors = CardDefaults.cardColors(
                    containerColor = Color.White
                ),
                elevation = CardDefaults.cardElevation(5.dp)
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(22.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    Text(
                        text = if (waktuHabis) {
                            "WAKTU HABIS"
                        } else {
                            "SIMULASI SELESAI"
                        },
                        color = warnaUngu,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.ExtraBold
                    )

                    Spacer(Modifier.height(18.dp))

                    Text(
                        text = "$jumlahBenar / $totalSoal",
                        fontSize = 42.sp,
                        fontWeight = FontWeight.ExtraBold,
                        color = warnaBiru
                    )

                    Text(
                        text = "Jawaban benar",
                        color = Color.Gray
                    )

                    Spacer(Modifier.height(18.dp))

                    val nilai = (jumlahBenar * 100) / totalSoal

                    Text(
                        text = "NILAI: $nilai",
                        fontSize = 27.sp,
                        fontWeight = FontWeight.Bold,
                        color = warnaHijau
                    )

                    Spacer(Modifier.height(18.dp))

                    HasilBaris("Jumlah soal", "$totalSoal")
                    HasilBaris("Sudah dijawab", "$jumlahDijawab")
                    HasilBaris("Jawaban benar", "$jumlahBenar")
                    HasilBaris("Jawaban salah/kosong", "${totalSoal - jumlahBenar}")
                    HasilBaris("Waktu tersisa", formatWaktu)

                    Spacer(Modifier.height(18.dp))

                    Text(
                        text = when {
                            nilai >= 90 -> "Luar biasa! Pertahankan prestasimu."
                            nilai >= 80 -> "Bagus! Terus tingkatkan kemampuanmu."
                            nilai >= 70 -> "Cukup baik. Pelajari kembali pembahasan."
                            nilai >= 60 -> "Terus berlatih agar hasil lebih baik."
                            else -> "Jangan menyerah. Pelajari pembahasan dan coba lagi."
                        },
                        color = Color(0xFF334155),
                        fontSize = 14.sp
                    )

                    Spacer(Modifier.height(22.dp))

                    Button(
                        onClick = {
                            nomorSoal = 0
                            sisaWaktu = 75 * 60
                            selesai = false
                            waktuHabis = false
                            jawabanTunggal.clear()
                            jawabanMulti.clear()
                            jawabanKategori.clear()
                            sudahDiperiksa.clear()
                        },
                        modifier = Modifier.fillMaxWidth(),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = warnaBiru
                        )
                    ) {
                        Text("ULANGI SIMULASI")
                    }

                    Spacer(Modifier.height(10.dp))

                    val context = LocalContext.current
                    Button(
                        onClick = {
                            val intent = Intent(context, WeaknessReportActivity::class.java).apply {
                                putExtra("extra_jenjang", "SMP")
                                putExtra("extra_nilai", nilai)
                                putExtra("extra_jumlah_benar", jumlahBenar)
                                putExtra("extra_total_soal", totalSoal)
                                putExtra("extra_jumlah_dijawab", jumlahDijawab)
                            }
                            context.startActivity(intent)
                        },
                        modifier = Modifier.fillMaxWidth(),
                        colors = ButtonDefaults.buttonColors(
                            containerColor = Color(0xFF1E40AF),
                            contentColor = Color.White
                        )
                    ) {
                        Text("LIHAT KEMAMPUAN")
                    }

                    Spacer(Modifier.height(10.dp))

                    OutlinedButton(
                        onClick = onBack,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text("KEMBALI KE MENU")
                    }
                }
            }
        }

        Spacer(Modifier.height(20.dp))

        Text(
            text = "MATH315 • Latihan Prediksi TKA SMP/MTs 2027",
            modifier = Modifier.align(Alignment.CenterHorizontally),
            color = Color.Gray,
            fontSize = 11.sp
        )
    }
}

@Composable
private fun GoogleLoginCard(
    user: FirebaseUser?,
    isLoading: Boolean,
    errorMessage: String?,
    onSignIn: () -> Unit,
    onSignOut: () -> Unit
) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        shape = RoundedCornerShape(18.dp),
        colors = CardDefaults.cardColors(containerColor = Color.White),
        elevation = CardDefaults.cardElevation(2.dp)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Text(
                text = if (user == null) "Masuk dengan Google" else "Akun Google",
                color = Color(0xFF172554),
                fontSize = 16.sp,
                fontWeight = FontWeight.Bold
            )

            if (user == null) {
                Text(
                    text = "Hubungkan akun Google Anda dengan Math315.",
                    color = Color(0xFF64748B),
                    fontSize = 13.sp
                )
                Button(
                    onClick = onSignIn,
                    enabled = !isLoading,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = Color(0xFF2563EB)
                    )
                ) {
                    if (isLoading) {
                        CircularProgressIndicator(
                            modifier = Modifier.size(18.dp),
                            color = Color.White,
                            strokeWidth = 2.dp
                        )
                        Spacer(Modifier.width(10.dp))
                        Text("Menghubungkan...")
                    } else {
                        Text("Lanjutkan dengan Google")
                    }
                }
            } else {
                Text(
                    text = user.displayName?.takeIf { it.isNotBlank() }
                        ?: user.email.orEmpty(),
                    color = Color(0xFF334155),
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Medium
                )
                user.displayName?.takeIf { it.isNotBlank() }?.let {
                    user.email?.let { email ->
                        Text(
                            text = email,
                            color = Color(0xFF64748B),
                            fontSize = 13.sp
                        )
                    }
                }
                OutlinedButton(
                    onClick = onSignOut,
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Text("Keluar")
                }
            }

            errorMessage?.let {
                Text(
                    text = it,
                    color = Color(0xFFDC2626),
                    fontSize = 12.sp
                )
            }
        }
    }
}

@Composable
fun InfoTkaCard(
    modifier: Modifier = Modifier,
    judul: String,
    nilai: String,
    warna: Color
) {
    Card(
        modifier = modifier,
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(
            containerColor = Color.White
        ),
        elevation = CardDefaults.cardElevation(2.dp)
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(14.dp)
        ) {
            Text(
                text = judul,
                color = Color.Gray,
                fontSize = 11.sp,
                fontWeight = FontWeight.Bold
            )

            Spacer(Modifier.height(5.dp))

            Text(
                text = nilai,
                color = warna,
                fontSize = 21.sp,
                fontWeight = FontWeight.ExtraBold
            )
        }
    }
}

@Composable
fun HasilBaris(
    judul: String,
    nilai: String
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 6.dp),
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Text(
            text = judul,
            color = Color(0xFF475569),
            fontSize = 14.sp
        )

        Text(
            text = nilai,
            color = Color(0xFF172554),
            fontWeight = FontWeight.Bold,
            fontSize = 14.sp
        )
    }
}
