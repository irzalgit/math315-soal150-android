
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
import com.google.android.libraries.identity.googleid.GetSignInWithGoogleOption
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import com.google.android.libraries.identity.googleid.GoogleIdTokenParsingException
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.auth.FirebaseUser
import com.google.firebase.auth.GoogleAuthProvider
import java.util.concurrent.Executor

@CapacitorPlugin(name = "GoogleAuth")
class GoogleAuthPlugin : Plugin() {

    private val mainHandler = Handler(Looper.getMainLooper())
    private val mainExecutor = Executor { command ->
        mainHandler.post(command)
    }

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
        val resId = context.resources.getIdentifier(
            "default_web_client_id",
            "string",
            context.packageName
        )

        if (resId == 0) return null

        return context.getString(resId).takeIf {
            it.isNotBlank()
        }
    }

    @PluginMethod
    fun initialize(call: PluginCall) {
        call.resolve()
    }

    @PluginMethod
    fun getCurrentUser(call: PluginCall) {
        call.resolve(
            userToJson(FirebaseAuth.getInstance().currentUser)
        )
    }

    @PluginMethod
    fun signIn(call: PluginCall) {

        if (signInInProgress) {
            call.reject(
                "Login Google sedang berlangsung. Tunggu sebentar."
            )
            return
        }

        val clientId = webClientId()

        if (clientId == null) {
            call.reject(
                "Web Client ID tidak ditemukan. " +
                "Periksa google-services.json."
            )
            return
        }

        val currentActivity = activity

        if (currentActivity == null ||
            currentActivity.isFinishing
        ) {
            call.reject(
                "Aktivitas aplikasi tidak tersedia."
            )
            return
        }

        signInInProgress = true

        // TAHAP 1: Google account picker
        requestGoogleCredential(
            call,
            clientId,
            useButtonFlow = false
        )
    }

    private fun requestGoogleCredential(
        call: PluginCall,
        clientId: String,
        useButtonFlow: Boolean
    ) {

        val currentActivity = activity

        if (currentActivity == null ||
            currentActivity.isFinishing
        ) {
            signInInProgress = false
            call.reject(
                "Aktivitas aplikasi tidak tersedia."
            )
            return
        }

        val option = if (useButtonFlow) {

            // TAHAP 2:
            // Alur tombol Sign in with Google.
            // Digunakan jika akun tidak ditemukan
            // pada tahap pertama.

            GetSignInWithGoogleOption.Builder(
                clientId
            ).build()

        } else {

            // TAHAP 1:
            // Mencari akun Google yang tersedia.

            GetGoogleIdOption.Builder()
                .setFilterByAuthorizedAccounts(false)
                .setServerClientId(clientId)
                .setAutoSelectEnabled(false)
                .build()
        }

        val request = GetCredentialRequest.Builder()
            .addCredentialOption(option)
            .build()

        val manager = CredentialManager.create(context)

        try {

            manager.getCredentialAsync(
                currentActivity,
                request,
                CancellationSignal(),
                mainExecutor,

                object :
                    CredentialManagerCallback<
                        GetCredentialResponse,
                        GetCredentialException
                    > {

                    override fun onResult(
                        result: GetCredentialResponse
                    ) {
                        handleCredential(call, result)
                    }

                    override fun onError(
                        e: GetCredentialException
                    ) {

                        // Jika akun tidak ditemukan pada
                        // tahap pertama, otomatis lanjut
                        // ke tombol Google.

                        if (
                            !useButtonFlow &&
                            e is NoCredentialException
                        ) {

                            requestGoogleCredential(
                                call,
                                clientId,
                                useButtonFlow = true
                            )

                            return
                        }

                        signInInProgress = false

                        when (e) {

                            is GetCredentialCancellationException -> {

                                val res = JSObject()
                                res.put("signedIn", false)
                                res.put("status", "cancelled")

                                call.resolve(res)
                            }

                            is NoCredentialException -> {

                                call.reject(
                                    "Google belum menyediakan akun " +
                                    "untuk login. Tambahkan akun Google " +
                                    "melalui dialog login atau Pengaturan HP."
                                )
                            }

                            else -> {

                                call.reject(
                                    "Google Sign-In gagal: " +
                                    (e.message ?: e.type) +
                                    ". Periksa Google Play Services " +
                                    "dan konfigurasi OAuth Firebase."
                                )
                            }
                        }
                    }
                }
            )

        } catch (e: Exception) {

            signInInProgress = false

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

        val googleCredential = try {

            GoogleIdTokenCredential.createFrom(
                credential.data
            )

        } catch (e: GoogleIdTokenParsingException) {

            signInInProgress = false

            call.reject(
                "Token Google tidak valid: ${e.message}"
            )

            return
        }

        val idToken = googleCredential.idToken

        if (idToken.isBlank()) {

            signInInProgress = false

            call.reject(
                "Google tidak mengembalikan ID Token. " +
                "Periksa Web Client ID OAuth."
            )

            return
        }

        val firebaseCredential =
            GoogleAuthProvider.getCredential(
                idToken,
                null
            )

        FirebaseAuth.getInstance()
            .signInWithCredential(firebaseCredential)
            .addOnCompleteListener(mainExecutor) { task ->

                signInInProgress = false

                if (task.isSuccessful) {

                    val res = userToJson(
                        FirebaseAuth.getInstance().currentUser
                    )

                    res.put("status", "signed_in")
                    res.put("idToken", idToken)

                    val authentication = JSObject()
                    authentication.put("idToken", idToken)

                    res.put(
                        "authentication",
                        authentication
                    )

                    notifyListeners(
                        "authStateChanged",
                        res
                    )

                    call.resolve(res)

                } else {

                    call.reject(
                        "Login Firebase gagal: " +
                        (
                            task.exception?.message
                            ?: "Kesalahan tidak diketahui"
                        ) +
                        ". Pastikan provider Google aktif " +
                        "di Firebase Authentication."
                    )
                }
            }
    }

    @PluginMethod
    fun signOut(call: PluginCall) {

        FirebaseAuth.getInstance().signOut()

        val manager = CredentialManager.create(context)

        manager.clearCredentialStateAsync(
            ClearCredentialStateRequest(),
            CancellationSignal(),
            mainExecutor,

            object :
                CredentialManagerCallback<
                    Void?,
                    ClearCredentialException
                > {

                override fun onResult(result: Void?) {

                    val res = userToJson(null)
                    res.put("status", "signed_out")

                    notifyListeners(
                        "authStateChanged",
                        res
                    )

                    call.resolve(res)
                }

                override fun onError(
                    e: ClearCredentialException
                ) {

                    // Firebase tetap logout meskipun
                    // pembersihan Credential Manager gagal.

                    val res = userToJson(null)
                    res.put("status", "signed_out")

                    notifyListeners(
                        "authStateChanged",
                        res
                    )

                    call.resolve(res)
                }
            }
        )
    }
}
