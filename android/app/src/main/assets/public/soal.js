
/*
=================================================
 BANK SOAL SILOGISME SD
 File       : soal.js
 Pasangan   : mencongak.html
 Bahasa     : Indonesia
 Jumlah     : 5 soal
 Format     : Premis, pilihan A-E, kunci, bahasan
=================================================

Petunjuk:
benar: 0 = A
benar: 1 = B
benar: 2 = C
benar: 3 = D
benar: 4 = E
*/

window.SOAL_SILOGISME = [

  // ==========================================
  // SOAL 1 - SILOGISME KATEGORIK
  // ==========================================

  {
    p1: "Semua siswa rajin belajar.",

    p2: "Budi adalah seorang siswa.",

    opsi: [
      "Budi rajin belajar.",
      "Budi bukan siswa.",
      "Semua yang rajin belajar adalah siswa.",
      "Budi tidak rajin belajar.",
      "Sebagian siswa tidak rajin belajar."
    ],

    benar: 0,

    bahas:
      "Semua siswa rajin belajar. Budi termasuk kelompok siswa. " +
      "Jadi, kesimpulannya adalah Budi rajin belajar."
  },

  // ==========================================
  // SOAL 2 - SILOGISME KATEGORIK
  // ==========================================

  {
    p1: "Semua pegawai negeri wajib disiplin.",

    p2: "Sebagian pekerja adalah pegawai negeri.",

    opsi: [
      "Semua pekerja wajib disiplin.",
      "Sebagian pekerja wajib disiplin.",
      "Tidak ada pekerja yang wajib disiplin.",
      "Semua pegawai negeri adalah pekerja.",
      "Sebagian pekerja tidak wajib disiplin."
    ],

    benar: 1,

    bahas:
      "Sebagian pekerja adalah pegawai negeri. Semua pegawai negeri " +
      "wajib disiplin. Jadi, sebagian pekerja wajib disiplin."
  },

  // ==========================================
  // SOAL 3 - MODUS TOLLENS
  // ==========================================

  {
    p1: "Jika hujan turun, maka jalanan basah.",

    p2: "Jalanan tidak basah.",

    opsi: [
      "Hujan turun.",
      "Hujan tidak turun.",
      "Jalanan basah karena hujan.",
      "Mungkin hujan turun.",
      "Jalanan basah."
    ],

    benar: 1,

    bahas:
      "Jika hujan turun, jalanan pasti basah. Faktanya jalanan tidak basah. " +
      "Maka hujan tidak turun. Ini disebut modus tollens."
  },

  // ==========================================
  // SOAL 4 - SILOGISME KATEGORIK
  // ==========================================

  {
    p1: "Tidak ada reptil yang berbulu.",

    p2: "Semua ular adalah reptil.",

    opsi: [
      "Semua ular berbulu.",
      "Sebagian ular berbulu.",
      "Tidak ada ular yang berbulu.",
      "Semua reptil adalah ular.",
      "Sebagian reptil adalah ular berbulu."
    ],

    benar: 2,

    bahas:
      "Semua ular termasuk kelompok reptil. Tidak ada reptil yang berbulu. " +
      "Jadi, tidak ada ular yang berbulu."
  },

  // ==========================================
  // SOAL 5 - SILOGISME HIPOTETIS
  // ==========================================

  {
    p1: "Jika Rina belajar, maka ia lulus ujian.",

    p2: "Jika Rina lulus ujian, maka ia mendapat hadiah.",

    opsi: [
      "Rina pasti belajar.",
      "Rina pasti mendapat hadiah.",
      "Jika Rina belajar, maka ia mendapat hadiah.",
      "Jika Rina tidak belajar, maka ia tidak lulus.",
      "Rina tidak lulus ujian."
    ],

    benar: 2,

    bahas:
      "Jika Rina belajar, ia lulus ujian. Jika Rina lulus ujian, " +
      "ia mendapat hadiah. Jadi, jika Rina belajar, maka ia mendapat hadiah. " +
      "Ini disebut silogisme hipotetis."
  }

];

// ==========================================
// PEMERIKSAAN BANK SOAL
// ==========================================

console.log("BANK SOAL SILOGISME BERHASIL DIMUAT");
console.log("Jumlah soal:", window.SOAL_SILOGISME.length);
console.log("Data soal:", window.SOAL_SILOGISME);

// ==========================================
// AKHIR BANK SOAL
// ==========================================
