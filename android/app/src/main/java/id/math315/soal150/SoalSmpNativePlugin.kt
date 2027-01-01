package id.math315.soal150

import android.content.Intent
import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "SoalSmpNative")
class SoalSmpNativePlugin : Plugin() {

    @PluginMethod
    fun open(call: PluginCall) {
        try {
            val intent = Intent(
                activity,
                SoalSmpNativeActivity::class.java
            )

            intent.putExtra("uid", call.getString("uid") ?: "")
            intent.putExtra("idToken", call.getString("idToken") ?: "")
            intent.putExtra("isPremium", call.getBoolean("isPremium") ?: false)
            intent.putExtra("premiumUntil", call.getLong("premiumUntil") ?: 0L)

            activity.startActivity(intent)

            call.resolve()
        } catch (e: Exception) {
            call.reject("Gagal membuka Soal SMP Native: ${e.message}", e)
        }
    }

    @PluginMethod
    fun bukaMenu(call: PluginCall) {
        try {
            val intent = Intent(
                activity,
                MenuNativeActivity::class.java
            )

            intent.putExtra("uid", call.getString("uid") ?: "")
            intent.putExtra("idToken", call.getString("idToken") ?: "")
            intent.putExtra("isPremium", call.getBoolean("isPremium") ?: false)
            intent.putExtra("premiumUntil", call.getLong("premiumUntil") ?: 0L)

            activity.startActivity(intent)

            call.resolve()
        } catch (e: Exception) {
            call.reject("Gagal membuka Menu Native: ${e.message}", e)
        }
    }
}