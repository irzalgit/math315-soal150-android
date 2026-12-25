package com.example.soal150

import android.os.Bundle
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.appcompat.app.AppCompatActivity
import org.json.JSONObject

class SoalKotlinActivity : AppCompatActivity() {

    private lateinit var webView: WebView

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        webView = WebView(this)
        setContentView(webView)

        webView.settings.javaScriptEnabled = true
        webView.settings.domStorageEnabled = true
        webView.webViewClient = WebViewClient()

        val data = loadDataSmp()
        webView.loadDataWithBaseURL(
            "https://localhost/",
            buatHtml(data),
            "text/html",
            "UTF-8",
            null
        )
    }

    // Membaca file JSON langsung dari Android assets
    private fun loadDataSmp(): JSONObject {
        val teks = assets.open("public/data/soalsmp.json")
            .bufferedReader().use { it.readText() }
        return JSONObject(teks)
    }

    private fun buatHtml(data: JSONObject): String {
        val json = data.toString()
        return """
        <!doctype html>
        <html lang="id">
        <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>Rumus dan Soal SMP</title>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.11/katex.min.css">
        <style>
          body{font-family:system-ui,sans-serif;margin:0;padding:14px;background:#f6f7fb;color:#1b1f2a}
          h1{font-size:1.15rem;margin:0 0 4px}
          .sub{color:#5b6475;font-size:.85rem;margin-bottom:12px}
          input{width:100%;box-sizing:border-box;padding:11px;border:1px solid #d7dbe8;border-radius:10px;font-size:1rem;margin-bottom:14px}
          .kartu{background:#fff;border-radius:12px;padding:14px;margin-bottom:12px;box-shadow:0 1px 3px rgba(0,0,0,.08)}
          .nomor{display:inline-block;background:#4f46e5;color:#fff;font-weight:700;border-radius:8px;padding:3px 9px;margin-right:8px}
          .elemen{color:#5b6475;font-size:.8rem;text-transform:uppercase;letter-spacing:.05em}
          h3{display:inline;font-size:1rem}
          .rumus{overflow-x:auto;padding:10px 0;font-size:1.05rem}
          .ket{color:#444;font-size:.92rem}
          button{margin-top:10px;padding:9px 14px;border:0;border-radius:9px;background:#4f46e5;color:#fff;font-size:.95rem}
          .contoh{display:none;margin-top:12px;border-top:1px solid #e3e6ef;padding-top:12px}
          .langkah{margin:8px 0}
          .jawaban{background:#eef7ee;border-radius:9px;padding:10px;margin-top:10px;font-weight:600}
        </style>
        </head>
        <body>
        <h1 id="judul"></h1>
        <div class="sub" id="sub"></div>
        <input id="cari" type="search" placeholder="Cari rumus, misalnya pecahan, segitiga, peluang">
        <div id="daftar"></div>

        <script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.11/katex.min.js"></script>
        <script src="https://cdnjs.cloudflare.com/ajax/libs/KaTeX/0.16.11/contrib/auto-render.min.js"></script>
        <script>
        const DATA = $json;
        const daftar = document.getElementById('daftar');
        document.getElementById('judul').textContent = DATA.judul;
        document.getElementById('sub').textContent =
          DATA.jumlah_rumus + ' rumus dan ' + DATA.jumlah_soal +
          ' soal, diperbarui ' + DATA.diperbarui;

        function esc(s){
          return String(s == null ? '' : s)
            .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
        }

        function tampil(kata){
          daftar.innerHTML = '';
          const k = (kata || '').toLowerCase();
          DATA.rumus.forEach(function(r){
            const teksCari = (r.nomor + ' ' + r.nama + ' ' + r.elemen + ' ' +
              r.subelemen + ' ' + r.keterangan).toLowerCase();
            if (k && teksCari.indexOf(k) === -1) return;

            const soal = r.contoh || null;
            const kartu = document.createElement('div');
            kartu.className = 'kartu';

            let html =
              '<div class="elemen">' + esc(r.elemen) + ' - ' + esc(r.subelemen) + '</div>' +
              '<div><span class="nomor">(' + r.nomor + ')</span><h3>' + esc(r.nama) + '</h3></div>' +
              '<div class="rumus">$$' + r.rumus + '$$</div>' +
              '<div class="ket">' + esc(r.keterangan) + '</div>';

            if (soal) {
              html += '<button type="button">Contoh soal</button>' +
                '<div class="contoh">' +
                '<p><strong>Soal.</strong> ' + esc(soal.soal) + '</p>';
              soal.langkah.forEach(function(l){
                html += '<div class="langkah">' + esc(l.teks) +
                  (l.tex ? '<div class="rumus">$$' + l.tex + '$$</div>' : '') + '</div>';
              });
              html += '<div class="jawaban">Jawaban: $$' + soal.jawaban + '$$</div></div>';
            }

            kartu.innerHTML = html;
            const tombol = kartu.querySelector('button');
            if (tombol) {
              tombol.onclick = function(){
                const c = kartu.querySelector('.contoh');
                const buka = c.style.display === 'block';
                c.style.display = buka ? 'none' : 'block';
                tombol.textContent = buka ? 'Contoh soal' : 'Tutup';
                if (window.renderMathInElement) renderMathInElement(kartu);
              };
            }
            daftar.appendChild(kartu);
          });
          if (window.renderMathInElement) renderMathInElement(daftar);
        }

        document.getElementById('cari').addEventListener('input', function(e){
          tampil(e.target.value);
        });
        tampil('');
        </script>
        </body>
        </html>
        """.trimIndent()
    }

    override fun onDestroy() {
        webView.destroy()
        super.onDestroy()
    }
}