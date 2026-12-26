package id.math315.soal150

import android.os.CancellationSignal
import android.os.Handler
import android.os.Looper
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
import com.google.android.libraries.identity.googleid.GetGoogleIdOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.google.android.libraries.identity.googleid.GoogleIdTokenParsingException
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseUser
import com.google.firebase.auth.GoogleAuthProvider
import java.util.concurrent.Executor

@CapacitorPlugin(name = "GoogleAuth")
class GoogleAuthPlugin : Plugin() {

    private val mainHandler = Handler(Looper.getMainLooper())
    private val mainExecutor = Executor { command -> mainHandler.post(command) }

    @Volatile
    private var signInInProgress = false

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
        // Dibuat otomatis oleh plugin google-services dari google-services.json
        val resId = context.resources.getIdentifier(
            "default_web_client_id", "string", context.packageName
        )
        if (resId == 0) return null
        return context.getString(resId).takeIf { it.isNotBlank() }
    }

    @PluginMethod
    fun initialize(call: PluginCall) {
        // auth.js memanggil ini dengan clientId dan scopes.
        // Credential Manager tidak butuh inisialisasi, clientId diambil
        // dari google-services.json, jadi cukup resolve saja.
        call.resolve()
    }

    @PluginMethod
    fun getCurrentUser(call: PluginCall) {
        call.resolve(userToJson(FirebaseAuth.getInstance().currentUser))
    }

    @PluginMethod
    fun signIn(call: PluginCall) {
        if (signInInProgress) {
            call.reject("Proses login lain sedang berlangsung. Harap tunggu sebentar.")
            return
        }

        val clientId = webClientId()
        if (clientId == null) {
            call.reject("Konfigurasi Google Sign-In belum lengkap (default_web_client_id tidak ditemukan). Periksa google-services.json dan provider Google di Firebase.")
            return
        }

        val currentActivity = activity
        if (currentActivity == null || currentActivity.isFinishing) {
            call.reject("Aktivitas aplikasi tidak tersedia untuk membuka login Google.")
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

        signInInProgress = true
        val credentialManager = CredentialManager.create(context)
        credentialManager.getCredentialAsync(
            currentActivity,
            request,
            CancellationSignal(),
            mainExecutor,
            object : CredentialManagerCallback<GetCredentialResponse, GetCredentialException> {
                override fun onResult(result: GetCredentialResponse) {
                    handleCredential(call, result)
                }

                override fun onError(e: GetCredentialException) {
                    signInInProgress = false
                    when (e) {
                        is GetCredentialCancellationException -> {
                            val res = JSObject()
                            res.put("signedIn", false)
                            res.put("status", "cancelled")
                            call.resolve(res)
                        }
                        is NoCredentialException -> {
                            call.reject("Tidak ada akun Google di perangkat ini. Tambahkan akun Google di Pengaturan, lalu coba lagi.")
                        }
                        else -> {
                            call.reject("Login Google gagal: ${e.message ?: e.type}")
                        }
                    }
                }
            }
        )
    }

    private fun handleCredential(call: PluginCall, response: GetCredentialResponse) {
        val credential = response.credential
        if (credential !is CustomCredential ||
            credential.type != GoogleIdTokenCredential.TYPE_GOOGLE_ID_TOKEN_CREDENTIAL
        ) {
            signInInProgress = false
            call.reject("Jenis kredensial tidak dikenali: ${credential.type}")
            return
        }

        val googleCredential = try {
            GoogleIdTokenCredential.createFrom(credential.data)
        } catch (e: GoogleIdTokenParsingException) {
            signInInProgress = false
            call.reject("Token Google tidak valid: ${e.message}")
            return
        }

        val idToken = googleCredential.idToken
        val firebaseCredential = GoogleAuthProvider.getCredential(idToken, null)
        FirebaseAuth.getInstance()
            .signInWithCredential(firebaseCredential)
            .addOnCompleteListener(mainExecutor) { task ->
                signInInProgress = false
                if (task.isSuccessful) {
                    val res = userToJson(FirebaseAuth.getInstance().currentUser)
                    res.put("status", "signed_in")
                    // auth.js membaca idToken dari sini untuk login Firebase web
                    res.put("idToken", idToken)
                    val authentication = JSObject()
                    authentication.put("idToken", idToken)
                    res.put("authentication", authentication)
                    notifyListeners("authStateChanged", res)
                    call.resolve(res)
                } else {
                    call.reject("Login Firebase gagal: ${task.exception?.message ?: "kesalahan tidak diketahui"}")
                }
            }
    }

    @PluginMethod
    fun signOut(call: PluginCall) {
        FirebaseAuth.getInstance().signOut()

        val credentialManager = CredentialManager.create(context)
        credentialManager.clearCredentialStateAsync(
            ClearCredentialStateRequest(),
            CancellationSignal(),
            mainExecutor,
            object : CredentialManagerCallback<Void?, ClearCredentialException> {
                override fun onResult(result: Void?) {
                    val res = userToJson(null)
                    res.put("status", "signed_out")
                    notifyListeners("authStateChanged", res)
                    call.resolve(res)
                }

                override fun onError(e: ClearCredentialException) {
                    // Firebase sudah sign out, itu yang utama
                    val res = userToJson(null)
                    res.put("status", "signed_out")
                    notifyListeners("authStateChanged", res)
                    call.resolve(res)
                }
            }
        )
    }
}