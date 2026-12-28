
package id.math315.soal150

import android.content.pm.PackageManager
import android.os.Build
import android.os.CancellationSignal
import android.os.Handler
import android.os.Looper
import android.os.SystemClock
import android.util.Log
import androidx.credentials.ClearCredentialStateRequest
import androidx.credentials.CredentialManager
import androidx.credentials.CredentialManagerCallback
import androidx.credentials.CustomCredential
import androidx.credentials.GetCredentialRequest
import androidx.credentials.GetCredentialResponse
import androidx.credentials.exceptions.ClearCredentialException
import androidx.credentials.exceptions.GetCredentialCancellationException
import androidx.credentials.exceptions.GetCredentialException
import androidx.credentials.exceptions.NoCredentialException
import com.getcapacitor.JSObject
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.google.android.libraries.identity.googleid.GoogleIdTokenParsingException
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseUser
import com.google.firebase.auth.GoogleAuthProvider
import java.security.MessageDigest
import java.util.concurrent.Executor

@CapacitorPlugin(name = "GoogleAuth")
class GoogleAuthPlugin : Plugin() {

    companion object {
        private const val TAG = "Math315GoogleAuth"
    }

    private val mainHandler = Handler(Looper.getMainLooper())

    private val mainExecutor = Executor { command ->
        mainHandler.post(command)
    }

    @Volatile
    private var signInInProgress = false

    private val auth: FirebaseAuth
        get() = FirebaseAuth.getInstance()

    private fun userToJson(user: FirebaseUser?): JSObject {
        val res = JSObject()

        res.put("signedIn", user != null)

        if (user != null) {
            res.put("uid", user.uid)
            res.put("email", user.email ?: "")
            res.put("displayName", user.displayName ?: "")
            res.put("photoUrl", user.photoUrl?.toString() ?: "")
            res.put("emailVerified", user.isEmailVerified)
        }

        return res
    }

    private fun webClientId(): String? {
        return try {
            val resId = context.resources.getIdentifier(
                "default_web_client_id",
                "string",
                context.packageName
            )

            if (resId == 0) {
                null
            } else {
                context.getString(resId).trim()
                    .takeIf {
                        it.isNotBlank() &&
                        it.endsWith(".apps.googleusercontent.com")
                    }
            }
        } catch (e: Exception) {
            Log.e(TAG, "Gagal membaca Web Client ID", e)
            null
        }
    }

    // DEBUG: SHA-1 sertifikat yang menandatangani APK yang terpasang.
    @Suppress("DEPRECATION")
    private fun apkSha1(): String {
        return try {
            val pm = context.packageManager
            val signatures =
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    pm.getPackageInfo(
                        context.packageName,
                        PackageManager.GET_SIGNING_CERTIFICATES
                    ).signingInfo?.apkContentsSigners
                } else {
                    pm.getPackageInfo(
                        context.packageName,
                        PackageManager.GET_SIGNATURES
                    ).signatures
                }

            signatures?.joinToString(", ") { signature ->
                MessageDigest.getInstance("SHA-1")
                    .digest(signature.toByteArray())
                    .joinToString(":") { "%02X".format(it) }
            } ?: "tidak terbaca"
        } catch (e: Exception) {
            "tidak terbaca: ${e.message}"
        }
    }

    // DEBUG: rincian kegagalan untuk ditampilkan di layar.
    private fun debugInfo(
        e: GetCredentialException,
        clientId: String,
        startedAt: Long
    ): String {
        return "Jenis: ${e.javaClass.simpleName}\n" +
            "Type: ${e.type}\n" +
            "Pesan: ${e.message ?: "-"}\n" +
            "Durasi: ${SystemClock.elapsedRealtime() - startedAt} ms\n" +
            "Package: ${context.packageName}\n" +
            "SHA-1 APK: ${apkSha1()}\n" +
            "Web Client ID: $clientId"
    }

    @PluginMethod
    fun initialize(call: PluginCall) {
        val res = JSObject()
        res.put("initialized", true)
        res.put("provider", "GoogleAuth")
        res.put("native", true)

        call.resolve(res)
    }

    @PluginMethod
    fun getCurrentUser(call: PluginCall) {
        val res = userToJson(auth.currentUser)
        res.put(
            "status",
            if (auth.currentUser != null) "signed_in"
            else "signed_out"
        )

        call.resolve(res)
    }

    @PluginMethod
    fun signIn(call: PluginCall) {

        if (signInInProgress) {
            call.reject(
                "Login Google sedang berlangsung. Tunggu hingga selesai."
            )
            return
        }

        val currentActivity = activity

        if (
            currentActivity == null ||
            currentActivity.isFinishing ||
            currentActivity.isDestroyed
        ) {
            call.reject("Aktivitas aplikasi tidak tersedia.")
            return
        }

        val clientId = webClientId()

        if (clientId == null) {
            call.reject(
                "Web Client ID tidak ditemukan atau tidak valid. " +
                "Periksa google-services.json dan konfigurasi Firebase."
            )
            return
        }

        signInInProgress = true

        Log.d(TAG, "Memulai Google Sign-In")

        requestGoogleCredential(call, clientId)
    }

    private fun requestGoogleCredential(
        call: PluginCall,
        clientId: String
    ) {

        val currentActivity = activity

        if (
            currentActivity == null ||
            currentActivity.isFinishing ||
            currentActivity.isDestroyed
        ) {
            signInInProgress = false
            call.reject("Aktivitas aplikasi tidak tersedia.")
            return
        }

        val manager = CredentialManager.create(context)
        val cancellationSignal = CancellationSignal()

        val startedAt = SystemClock.elapsedRealtime()

        try {

            val option = GetSignInWithGoogleOption.Builder(
                clientId
            ).build()

            val request = GetCredentialRequest.Builder()
                .addCredentialOption(option)
                .build()

            manager.getCredentialAsync(
                currentActivity,
                request,
                cancellationSignal,
                mainExecutor,

                object : CredentialManagerCallback<
                    GetCredentialResponse,
                    GetCredentialException
                > {

                    override fun onResult(
                        result: GetCredentialResponse
                    ) {
                        Log.d(
                            TAG,
                            "Google credential berhasil diterima"
                        )

                        handleCredential(call, result)
                    }

                    override fun onError(
                        e: GetCredentialException
                    ) {

                        signInInProgress = false

                        val errorType =
                            e.javaClass.simpleName

                        val errorMessage =
                            e.message ?: "Tidak diketahui"

                        Log.e(
                            TAG,
                            "Credential Error: $errorType - $errorMessage",
                            e
                        )

                        val debug = debugInfo(e, clientId, startedAt)
                        Log.e(TAG, debug)

                        when (e) {

                            is GetCredentialCancellationException -> {

                                val res = JSObject()

                                res.put("signedIn", false)
                                res.put("status", "cancelled")
                                res.put("errorType", errorType)
                                res.put("message", errorMessage)
                                res.put("debug", debug)

                                call.resolve(res)
                            }

                            is NoCredentialException -> {

                                call.reject(
                                    "Tidak ada kredensial Google yang " +
                                    "tersedia. Periksa akun Google dan " +
                                    "Google Play Services pada perangkat.\n" +
                                    debug
                                )
                            }

                            else -> {

                                call.reject(
                                    "Google Sign-In gagal. " +
                                    "Jenis: $errorType. " +
                                    "Detail: $errorMessage\n" +
                                    debug
                                )
                            }
                        }
                    }
                }
            )

        } catch (e: Exception) {

            signInInProgress = false

            Log.e(TAG, "Gagal menjalankan Credential Manager", e)

            call.reject(
                "Gagal membuka Google Sign-In: " +
                (e.message ?: "Kesalahan tidak diketahui")
            )
        }
    }

    private fun handleCredential(
        call: PluginCall,
        response: GetCredentialResponse
    ) {

        try {

            val credential = response.credential

            if (
                credential !is CustomCredential ||
                credential.type !=
                GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL
            ) {

                signInInProgress = false

                call.reject(
                    "Jenis kredensial Google tidak dikenali."
                )

                return
            }

            val googleCredential =
                GoogleIdTokenCredential.createFrom(
                    credential.data
                )

            val idToken = googleCredential.idToken

            if (idToken.isBlank()) {

                signInInProgress = false

                call.reject(
                    "Google tidak mengembalikan ID Token. " +
                    "Periksa Web Client ID OAuth."
                )

                return
            }

            authenticateFirebase(call, idToken)

        } catch (e: GoogleIdTokenParsingException) {

            signInInProgress = false

            Log.e(TAG, "Google ID Token tidak valid", e)

            call.reject(
                "Gagal membaca Google ID Token: ${e.message}"
            )

        } catch (e: Exception) {

            signInInProgress = false

            Log.e(TAG, "Kesalahan membaca credential", e)

            call.reject(
                "Kesalahan memproses kredensial Google: " +
                (e.message ?: "Tidak diketahui")
            )
        }
    }

    private fun authenticateFirebase(
        call: PluginCall,
        idToken: String
    ) {

        val firebaseCredential =
            GoogleAuthProvider.getCredential(
                idToken,
                null
            )

        auth.signInWithCredential(firebaseCredential)
            .addOnCompleteListener(mainExecutor) { task ->

                signInInProgress = false

                if (task.isSuccessful) {

                    val user = auth.currentUser

                    if (user == null) {
                        call.reject(
                            "Autentikasi berhasil tetapi Firebase User kosong."
                        )
                        return@addOnCompleteListener
                    }

                    val res = userToJson(user)

                    res.put("status", "signed_in")
                    res.put("provider", "google")
                    res.put("native", true)

                    val authentication = JSObject()
                    authentication.put("idToken", idToken)

                    res.put("authentication", authentication)

                    Log.d(
                        TAG,
                        "Firebase Google Login berhasil: ${user.uid}"
                    )

                    notifyListeners(
                        "authStateChanged",
                        res
                    )

                    call.resolve(res)

                } else {

                    val exception = task.exception

                    Log.e(
                        TAG,
                        "Firebase Authentication gagal",
                        exception
                    )

                    call.reject(
                        "Login Firebase gagal: " +
                        (
                            exception?.message
                            ?: "Kesalahan tidak diketahui"
                        ) +
                        ". Periksa Google provider dan konfigurasi OAuth."
                    )
                }
            }
    }

    @PluginMethod
    fun signOut(call: PluginCall) {

        auth.signOut()

        val res = userToJson(null)
        res.put("status", "signed_out")

        // Firebase sudah logout.
        // Credential Manager hanya membersihkan status kredensial.

        try {

            val manager = CredentialManager.create(context)

            manager.clearCredentialStateAsync(
                ClearCredentialStateRequest(),
                CancellationSignal(),
                mainExecutor,

                object : CredentialManagerCallback<
                    Void?,
                    ClearCredentialException
                > {

                    override fun onResult(result: Void?) {

                        Log.d(
                            TAG,
                            "Credential state berhasil dibersihkan"
                        )

                        notifyListeners(
                            "authStateChanged",
                            res
                        )

                        call.resolve(res)
                    }

                    override fun onError(
                        e: ClearCredentialException
                    ) {

                        Log.w(
                            TAG,
                            "Credential cleanup gagal, Firebase tetap logout",
                            e
                        )

                        notifyListeners(
                            "authStateChanged",
                            res
                        )

                        call.resolve(res)
                    }
                }
            )

        } catch (e: Exception) {

            Log.w(
                TAG,
                "Gagal membersihkan Credential Manager",
                e
            )

            notifyListeners(
                "authStateChanged",
                res
            )

            call.resolve(res)
        }
    }
}
