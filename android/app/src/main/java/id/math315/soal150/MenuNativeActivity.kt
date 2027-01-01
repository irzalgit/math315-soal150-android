package id.math315.soal150

import android.app.Activity
import android.content.Intent
import android.graphics.Color
import android.os.Bundle
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast

class MenuNativeActivity : Activity() {

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val uid = intent.getStringExtra("uid") ?: ""
        val idToken = intent.getStringExtra("idToken") ?: ""
        val isPremium = intent.getBooleanExtra("isPremium", false)
        val premiumUntil = intent.getLongExtra("premiumUntil", 0L)

        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(48, 64, 48, 48)
            setBackgroundColor(Color.parseColor("#F1F5FB"))
        }

        root.addView(TextView(this).apply {
            text = "MENU NATIVE"
            textSize = 26f
            setTextColor(Color.parseColor("#102B50"))
            gravity = Gravity.CENTER
            setPadding(0, 0, 0, 12)
        })

        root.addView(TextView(this).apply {
            text = "Pilih materi belajar"
            textSize = 15f
            setTextColor(Color.parseColor("#61748D"))
            gravity = Gravity.CENTER
            setPadding(0, 0, 0, 40)
        })

        fun tombol(label: String, warna: String, aksi: () -> Unit) {
            val btn = Button(this).apply {
                text = label
                textSize = 17f
                setTextColor(Color.WHITE)
                setBackgroundColor(Color.parseColor(warna))
                setPadding(0, 36, 0, 36)
                setOnClickListener { aksi() }
            }
            val params = LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT,
                LinearLayout.LayoutParams.WRAP_CONTENT
            )
            params.bottomMargin = 28
            root.addView(btn, params)
        }

        fun segera(nama: String) {
            Toast.makeText(this, "$nama versi native segera hadir", Toast.LENGTH_SHORT).show()
        }

        tombol("📗  MATEMATIKA SD", "#16965B") { segera("SD") }

        tombol("📘  MATEMATIKA SMP", "#1766A5") {
            val i = Intent(this, SoalSmpNativeActivity::class.java)
            i.putExtra("uid", uid)
            i.putExtra("idToken", idToken)
            i.putExtra("isPremium", isPremium)
            i.putExtra("premiumUntil", premiumUntil)
            startActivity(i)
        }

        tombol("🎓  LATIHAN SMA", "#7C3AED") { segera("SMA") }
        tombol("🏛️  LATIHAN CPNS", "#C0392B") { segera("CPNS") }
        tombol("📝  LATIHAN UTBK", "#2F5BEA") { segera("UTBK") }

        tombol("←  KEMBALI", "#475B75") { finish() }

        setContentView(ScrollView(this).apply { addView(root) })
    }
}