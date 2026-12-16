package id.math315.soal150

import android.content.Intent
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.JSObject
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "SoalKotlin")
class SoalKotlinPlugin : Plugin() {

    @PluginMethod
    fun open(call: PluginCall) {
        try {
            val uid = call.getString("uid") ?: ""
            val idToken = call.getString("idToken") ?: ""
            val isPremium = call.getBoolean("isPremium") ?: false
            val premiumUntil = call.getLong("premiumUntil", 0L)

            if (uid.isBlank()) {
                call.reject("UID pengguna tidak ditemukan.")
                return
            }

            val intent = Intent(activity, SoalKotlinActivity::class.java).apply {
                putExtra("uid", uid)
                putExtra("idToken", idToken)
                putExtra("isPremium", isPremium)
                putExtra("premiumUntil", premiumUntil)
            }

            activity.startActivity(intent)
            call.resolve()
        } catch (e: Exception) {
            call.reject("Gagal membuka soal Kotlin: ${e.message}")
        }
    }

    @PluginMethod
    fun getBuildInfo(call: PluginCall) {
        val isPlay = BuildConfig.IS_PLAY_STORE
        val result = JSObject()
        result.put("isPlayStore", isPlay)
        result.put("variant", if (isPlay) "play" else "apk")
        call.resolve(result)
    }
}
