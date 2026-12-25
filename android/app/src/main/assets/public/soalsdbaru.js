
/* =====================================================
   SOALSD BARU - TKA SD + MENCONGAK + AGEN TUTOR
   File: soalsdbaru.js
   Sumber: soalsdbaru.json
   ===================================================== */

'use strict';

const FIREBASE_URL = '';
const FIREBASE_NODE = 'soalsdbaru';
const JSON_FILE = './soalsdbaru.json';

const $ = id => document.getElementById(id);

let soalTka = [];
let idx = 0;
let jawabTka = {};
let sumber = '-';

function setText(id, t) {
  const e = $(id);
  if (e) e.textContent = t;
}

function setStatus(t) {
  setText('status', t);
}

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[c]);
}

/* =====================================================
   NORMALISASI BANK SOAL
   ===================================================== */

function ambilDaftar(data) {
  if (!data) return [];

  if (Array.isArray(data)) {
    return data.filter(x => x && typeof x === 'object');
  }

  if (typeof data !== 'object') return [];

  const keys = [
    'soal',
    'soalsdbaru',
    'questions',
    'data',
    'items',
    'bank_soal',
    'daftarSoal',
    'list'
  ];

  for (const k of keys) {
    if (data[k] != null) {
      const hasil = ambilDaftar(data[k]);
      if (hasil.length) return hasil;
    }
  }

  return Object.values(data).filter(v =>
    v &&
    typeof v === 'object' &&
    !Array.isArray(v) &&
    (
      v.soal ||
      v.pertanyaan ||
      v.question ||
      v.teks ||
      v.text
    )
  );
}

/* =====================================================
   NORMALISASI PILIHAN DAN KUNCI
   ===================================================== */

function normalisasi(q, i) {
  const teks =
    q.soal ??
    q.pertanyaan ??
    q.question ??
    q.teks ??
    q.text ??
    '';

  let opsi =
    q.pilihan ??
    q.opsi ??
    q.options ??
    q.choices ??
    q.jawabanPilihan ??
    [];

  let huruf = [];

  if (typeof opsi === 'string') {
    opsi = opsi.split(/\r?\n/).filter(Boolean);
  }

  if (!Array.isArray(opsi) && typeof opsi === 'object' && opsi) {
    huruf = Object.keys(opsi);
    opsi = Object.values(opsi);
  }

  opsi = Array.isArray(opsi)
    ? opsi.map(o => {
        if (o && typeof o === 'object') {
          return String(o.teks ?? o.text ?? o.label ?? o.jawaban ?? '');
        }
        return String(o);
      })
    : [];

  let kunci =
    q.kunci ??
    q.jawabanBenar ??
    q.answer ??
    q.benar ??
    q.correct ??
    q.jawaban ??
    '';

  let benar = -1;

  if (typeof kunci === 'number') {
    benar = kunci >= 1 && kunci <= opsi.length
      ? kunci - 1
      : kunci;
  } else {
    const k = String(kunci).trim();

    const posisiHuruf = huruf.findIndex(
      h => h.toLowerCase() === k.toLowerCase()
    );

    if (posisiHuruf >= 0) {
      benar = posisiHuruf;
    } else if (/^[A-Ea-e]$/.test(k)) {
      benar = k.toUpperCase().charCodeAt(0) - 65;
    } else if (/^\d+$/.test(k)) {
      const n = Number(k);
      if (n >= 1 && n <= opsi.length) benar = n - 1;
      else if (n >= 0 && n < opsi.length) benar = n;
    } else {
      benar = opsi.findIndex(
        o => o.trim().toLowerCase() === k.toLowerCase()
      );
    }
  }

  if (benar < 0 || benar >= opsi.length) benar = -1;

  return {
    no: q.no ?? q.nomor ?? i + 1,
    teks: String(teks),
    opsi,
    benar,
    bahas: String(
      q.pembahasan ??
      q.penjelasan ??
      q.explanation ??
      q.bahas ??
      ''
    )
  };
}

/* =====================================================
   MEMUAT SOAL JSON / FIREBASE
   ===================================================== */

async function ambil(url) {
  const r = await fetch(url, {
    cache: 'no-store'
  });

  if (!r.ok) {
    throw new Error('HTTP ' + r.status + ' pada ' + url);
  }

  return r.json();
}

async function muatSoal() {
  const galat = [];

  setText('mode', '⏳ Memuat bank soal...');
  setStatus('Menghubungkan ke soalsdbaru.json...');

  const alamat = new URL(JSON_FILE, document.baseURI);
  alamat.searchParams.set('_', Date.now());

  const sumberCoba = [
    { nama: 'JSON', url: alamat.href }
  ];

  if (FIREBASE_URL) {
    sumberCoba.push({
      nama: 'Firebase',
      url:
        FIREBASE_URL.replace(/\/$/, '') +
        '/' + FIREBASE_NODE + '.json'
    });
  }

  for (const s of sumberCoba) {
    try {
      const data = await ambil(s.url);

      const daftar = ambilDaftar(data)
        .map((q, i) => normalisasi(q, i))
        .filter(q =>
          q.teks.trim() &&
          q.opsi.length >= 2
        );

      if (!daftar.length) {
        throw new Error(
          'Data terbaca tetapi tidak ditemukan soal valid.'
        );
      }

      soalTka = daftar;
      sumber = s.nama;
      idx = 0;
      jawabTka = {};

      setText(
        'mode',
        '✅ ' + daftar.length + ' soal berhasil dimuat dari ' + s.nama
      );

      setText('modeSingkat', s.nama);
      setText('nomorTka', '1 / ' + daftar.length);
      setText('terjawab', '0');

      setText(
        'soalTka',
        'Bank soal siap! Tekan MULAI TKA.'
      );

      setStatus(
        '✅ Bank soal aktif. Jumlah soal: ' + daftar.length
      );

      return true;

    } catch (e) {
      galat.push(s.nama + ': ' + e.message);
    }
  }

  soalTka = [];

  setText('mode', '❌ GAGAL MEMUAT SOAL');

  setStatus(
    'Penyebab: ' + galat.join(' | ') +
    '. Pastikan JSON satu folder dengan HTML dan dibuka melalui HTTPS atau localhost.'
  );

  setText('soalTka', 'Soal belum berhasil dimuat.');

  return false;
}

/* =====================================================
   TAMPILAN TKA
   ===================================================== */

function tampil(layar) {
  $('layarTka').style.display =
    layar === 'tka' ? '' : 'none';

  $('layarMencongak').style.display =
    layar === 'mencongak' ? '' : 'none';

  stopSemua();
}

function mulaiTka() {
  if (!soalTka.length) {
    setText('soalTka', 'Soal belum termuat. Periksa status.');
    return;
  }

  idx = 0;
  jawabTka = {};

  $('agenTka').style.display = 'none';

  setText('terjawab', 0);

  renderTka();
}

function renderTka() {
  const q = soalTka[idx];
  if (!q) return;

  setText(
    'nomorTka',
    (idx + 1) + ' / ' + soalTka.length
  );

  $('soalTka').textContent = q.teks;

  const box = $('pilihan');
  box.innerHTML = '';

  q.opsi.forEach((o, i) => {
    const b = document.createElement('button');

    b.type = 'button';

    b.className =
      'btn pilihan' +
      (jawabTka[idx] === i ? ' pilih' : '');

    b.textContent =
      String.fromCharCode(65 + i) + '. ' + o;

    b.onclick = () => pilihTka(i);

    box.appendChild(b);
  });

  const h = $('hasilTka');

  if (jawabTka[idx] != null) {
    tampilHasil(q, jawabTka[idx]);
  } else {
    h.textContent = 'PILIH JAWABAN';
    h.style.background = '#94a3b8';
  }
}

function pilihTka(i) {
  if (jawabTka[idx] != null) return;

  jawabTka[idx] = i;

  setText(
    'terjawab',
    Object.keys(jawabTka).length
  );

  renderTka();
}

function tampilHasil(q, i) {
  const h = $('hasilTka');

  if (q.benar < 0) {
    h.textContent = 'Jawaban tersimpan';
    h.style.background = '#64748b';
    return;
  }

  const ok = i === q.benar;

  h.style.background =
    ok ? '#16a34a' : '#dc2626';

  h.textContent = ok
    ? '✅ BENAR'
    : '❌ SALAH. Jawaban: ' +
      String.fromCharCode(65 + q.benar);

  if (q.bahas) {
    h.textContent += '\n' + q.bahas;
  }

  h.style.whiteSpace = 'pre-wrap';
}

function pindahTka(d) {
  if (!soalTka.length) return;

  idx = Math.min(
    Math.max(idx + d, 0),
    soalTka.length - 1
  );

  renderTka();
}

function bacakanTka() {
  const q = soalTka[idx];
  if (!q) {
    setStatus('Belum ada soal untuk dibacakan.');
    return;
  }

  bicara(
    q.teks + '. ' +
    q.opsi.map((o, i) =>
      'Pilihan ' + String.fromCharCode(65 + i) +
      ', ' + o
    ).join('. ')
  );
}

function selesaiTka() {
  if (!soalTka.length) return;

  const total = soalTka.length;
  const dijawab = Object.keys(jawabTka).length;

  const benar = soalTka.filter(
    (q, i) =>
      jawabTka[i] != null &&
      q.benar >= 0 &&
      jawabTka[i] === q.benar
  ).length;

  const salah = soalTka
    .map((q, i) => ({ q, i }))
    .filter(x =>
      jawabTka[x.i] != null &&
      x.q.benar >= 0 &&
      jawabTka[x.i] !== x.q.benar
    );

  const kosong = total - dijawab;
  const nilai = Math.round(benar / total * 100);

  let html =
    '<b>🤖 Laporan Agen TKA</b><ul>' +
    '<li>Benar: ' + benar + '</li>' +
    '<li>Salah: ' + salah.length + '</li>' +
    '<li>Belum dijawab: ' + kosong + '</li>' +
    '<li>Total soal: ' + total + '</li>' +
    '<li>Nilai: ' + nilai + '</li></ul>';

  if (salah.length) {
    html +=
      '<b>Perlu diulang:</b> soal nomor ' +
      salah.map(x => esc(x.q.no)).join(', ');
  }

  const e = $('agenTka');
  e.innerHTML = html;
  e.style.display = 'block';
}

/* =====================================================
   SUARA TTS
   ===================================================== */

function bicara(teks, selesai) {
  if (!('speechSynthesis' in window)) {
    setStatus('Perangkat tidak mendukung suara.');
    return;
  }

  speechSynthesis.cancel();

  const u = new SpeechSynthesisUtterance(teks);

  u.lang = 'id-ID';
  u.rate = 0.95;

  const v = speechSynthesis.getVoices().find(
    x => x.lang &&
    x.lang.toLowerCase().startsWith('id')
  );

  if (v) u.voice = v;

  if (selesai) u.onend = selesai;

  speechSynthesis.speak(u);
}

function stopSemua() {
  if ('speechSynthesis' in window) {
    speechSynthesis.cancel();
  }

  if (rec) {
    try {
      rec.abort();
    } catch (e) {}
  }
}

function tesSuara() {
  bicara('Halo, suara berfungsi. Ayo mencongak!');
}

/* =====================================================
   MENCONGAK
   ===================================================== */

const JUMLAH = 19;

let mc = [];
let mi = 0;
let skor = 0;
let bintang = 0;
let riwayat = [];
let rec = null;
let terjawabMc = false;

function acak(a, b) {
  return Math.floor(
    Math.random() * (b - a + 1)
  ) + a;
}

function buatSoalMc() {
  const t = acak(0, 3);

  if (t === 0) {
    const a = acak(10, 99);
    const b = acak(10, 99);

    return {
      teks: a + ' + ' + b,
      jwb: a + b,
      baca: a + ' tambah ' + b
    };
  }

  if (t === 1) {
    const a = acak(30, 99);
    const b = acak(10, a - 1);

    return {
      teks: a + ' − ' + b,
      jwb: a - b,
      baca: a + ' kurang ' + b
    };
  }

  if (t === 2) {
    const a = acak(2, 12);
    const b = acak(2, 12);

    return {
      teks: a + ' × ' + b,
      jwb: a * b,
      baca: a + ' kali ' + b
    };
  }

  const b = acak(2, 10);
  const h = acak(2, 12);

  return {
    teks: b * h + ' ÷ ' + b,
    jwb: h,
    baca: b * h + ' dibagi ' + b
  };
}

function mulai() {
  mc = Array.from(
    { length: JUMLAH },
    buatSoalMc
  );

  mi = 0;
  skor = 0;
  bintang = 0;
  riwayat = [];

  $('agen').style.display = 'none';

  tampilMc();
  bacaMc();
}

function tampilMc() {
  const q = mc[mi];
  if (!q) return;

  terjawabMc = false;

  setText('nomor', (mi + 1) + ' / ' + JUMLAH);
  setText('skor', skor);
  setText('bintang', bintang);
  setText('soal', q.teks + ' = ?');

  const h = $('hasil');
  h.textContent = 'SIAP?';
  h.style.background = '#94a3b8';

  setText('dengar', '');
  setText('jawaban', '');
}

function bacaMc() {
  const q = mc[mi];
  if (q) bicara(q.baca);
}

/* =====================================================
   JAWABAN SUARA
   ===================================================== */

const KATA = {
  nol: 0,
  satu: 1,
  dua: 2,
  tiga: 3,
  empat: 4,
  lima: 5,
  enam: 6,
  tujuh: 7,
  delapan: 8,
  sembilan: 9,
  sepuluh: 10,
  sebelas: 11
};

function kataKeAngka(s) {
  s = String(s).toLowerCase().trim();

  const m = s.match(/-?\d+/);

  if (m) return parseInt(m[0], 10);

  let total = 0;
  let cur = 0;

  s.split(/\s+/).forEach(w => {
    if (w in KATA) {
      cur += KATA[w];
    } else if (w === 'belas') {
      cur += 10;
    } else if (w === 'puluh') {
      cur = (cur || 1) * 10;
    } else if (w === 'seratus') {
      total += 100;
    } else if (w === 'ratus') {
      cur = (cur || 1) * 100;
    } else if (w === 'ribu') {
      total += (cur || 1) * 1000;
      cur = 0;
    } else if (w === 'se') {
      cur += 1;
    }
  });

  return total + cur;
}

function dengarJawaban() {
  if (!mc.length) {
    setStatus('Tekan MULAI MENCONGAK dulu.');
    return;
  }

  const SR =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!SR) {
    const v = prompt(
      'Mikrofon tidak didukung. Ketik jawabanmu:'
    );

    if (v != null && v.trim()) {
      periksa(kataKeAngka(v), v);
    }

    return;
  }

  rec = new SR();

  rec.lang = 'id-ID';
  rec.interimResults = false;
  rec.maxAlternatives = 3;

  setText('dengar', '🎤 Mendengarkan...');

  rec.onresult = e => {
    const t = e.results[0][0].transcript;

    setText('dengar', 'Terdengar: ' + t);

    periksa(kataKeAngka(t), t);
  };

  rec.onerror = e => {
    setText(
      'dengar',
      'Mikrofon error: ' + e.error
    );
  };

  try {
    rec.start();
  } catch (e) {
    setText('dengar', 'Tidak dapat mengaktifkan mikrofon.');
  }
}

function periksa(angka, teks) {
  const q = mc[mi];

  if (!q || terjawabMc) return;

  terjawabMc = true;

  const ok = angka === q.jwb;

  if (ok) {
    skor++;
    bintang++;
  }

  riwayat.push({
    soal: q.teks,
    jawab: teks,
    benar: q.jwb,
    ok
  });

  setText('skor', skor);
  setText('bintang', bintang);

  const h = $('hasil');

  h.style.background =
    ok ? '#16a34a' : '#dc2626';

  h.textContent = ok
    ? '✅ BENAR!'
    : '❌ Jawaban: ' + q.jwb;

  setText('jawaban', 'Jawabanmu: ' + teks);

  bicara(
    ok
      ? 'Benar!'
      : 'Belum tepat. Jawabannya ' + q.jwb
  );
}

function berikutnya() {
  if (!mc.length) return mulai();

  if (mi < JUMLAH - 1) {
    mi++;
    tampilMc();
    bacaMc();
  } else {
    laporan();
  }
}

function laporan() {
  if (!mc.length) return;

  const salah = riwayat.filter(r => !r.ok);

  let html =
    '<b>🤖 Laporan Agen Mencongak</b><ul>' +
    '<li>Benar: ' + skor + ' dari ' + JUMLAH + '</li>' +
    '<li>Bintang: ' + bintang + '</li>' +
    '<li>Sudah dijawab: ' + riwayat.length + '</li>' +
    '</ul>';

  if (salah.length) {
    html +=
      '<b>Perlu diulang:</b><ul>' +
      salah.map(r =>
        '<li>' + esc(r.soal) +
        ' = ' + r.benar + '</li>'
      ).join('') +
      '</ul>';
  }

  const e = $('agen');
  e.innerHTML = html;
  e.style.display = 'block';
}

/* =====================================================
   INISIALISASI
   ===================================================== */

if ('speechSynthesis' in window) {
  speechSynthesis.getVoices();

  speechSynthesis.onvoiceschanged = () => {
    speechSynthesis.getVoices();
  };
}

setStatus(
  'Suara: ' +
  ('speechSynthesis' in window ? 'tersedia' : 'tidak tersedia') +
  '. Mic: ' +
  (
    window.SpeechRecognition ||
    window.webkitSpeechRecognition
      ? 'tersedia'
      : 'tidak tersedia'
  )
);

muatSoal();
