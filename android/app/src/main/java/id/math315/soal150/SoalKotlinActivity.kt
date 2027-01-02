package id.math315.soal150

import android.graphics.Color
import android.graphics.drawable.GradientDrawable
import android.os.Bundle
import android.view.Gravity
import android.view.View
import android.widget.Button
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import org.json.JSONObject

class SoalKotlinActivity : AppCompatActivity() {

    private var btnLihatKemampuan: Button? = null
    private var lastFinishedPayload: String? = null
    private var answeredCount = 0

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val rootLayout = FrameLayout(this).apply {
            setBackgroundColor(Color.parseColor("#F6F7FB"))
        }

        val scrollView = ScrollView(this).apply {
            setPadding(32, 32, 32, 200)
            clipToPadding = false
        }

        val contentLayout = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
        }

        val tvHeader = TextView(this).apply {
            text = "Latihan Soal (Murni Kotlin)"
            textSize = 20f
            setTextColor(Color.parseColor("#1B1F2A"))
        }

        val tvStatus = TextView(this).apply {
            text = "Status: belum selesai"
            textSize = 14f
            setTextColor(Color.parseColor("#5B6475"))
            setPadding(0, 8, 0, 24)
        }

        val btnJawabContoh = Button(this).apply {
            text = "Tandai 1 Jawaban"
            isAllCaps = false
            setOnClickListener {
                answeredCount += 1
                tvStatus.text = "Jawaban tercatat: $answeredCount"
            }
        }

        val btnSelesai = Button(this).apply {
            text = "Selesai Menjawab"
            isAllCaps = false
            setBackgroundColor(Color.parseColor("#4F46E5"))
            setTextColor(Color.WHITE)
            setOnClickListener {
                val payload = JSONObject().apply {
                    put("answeredCount", answeredCount)
                    put("finished", true)
                }.toString()

                tvStatus.text = "Selesai ($answeredCount jawaban) — laporan siap"
                showKemampuanButtonAfterFinish(payload)
            }
        }

        contentLayout.addView(tvHeader)
        contentLayout.addView(tvStatus)
        contentLayout.addView(btnJawabContoh)
        contentLayout.addView(btnSelesai)
        scrollView.addView(contentLayout)

        rootLayout.addView(
            scrollView,
            FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT
            )
        )

        setupKemampuanButton(rootLayout)
        setContentView(rootLayout)
    }

    private fun setupKemampuanButton(container: FrameLayout) {
        if (btnLihatKemampuan != null) return

        val bg = GradientDrawable().apply {
            setColor(Color.parseColor("#1E40AF"))
            cornerRadius = 28f
        }

        val button = Button(this).apply {
            text = "Lihat Kemampuan"
            isAllCaps = false
            visibility = View.GONE
            background = bg
            setTextColor(Color.WHITE)
            setPadding(40, 24, 40, 24)

            val params = FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT,
                FrameLayout.LayoutParams.WRAP_CONTENT
            ).apply {
                gravity = Gravity.BOTTOM or Gravity.END
                setMargins(32, 32, 32, 96)
            }
            layoutParams = params

            setOnClickListener {
                Toast.makeText(
                    this@SoalKotlinActivity,
                    "Tahap 1 siap: ${lastFinishedPayload ?: "{}"}",
                    Toast.LENGTH_SHORT
                ).show()
            }
        }

        container.addView(button)
        btnLihatKemampuan = button
    }

    fun showKemampuanButtonAfterFinish(payloadJson: String? = null) {
        lastFinishedPayload = payloadJson
        runOnUiThread {
            btnLihatKemampuan?.visibility = View.VISIBLE
        }
    }
}
