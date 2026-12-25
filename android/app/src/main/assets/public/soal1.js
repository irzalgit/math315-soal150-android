// soal.js : data soal Silogisme untuk mencongak.html
// Letakkan file ini di folder yang sama dengan mencongak.html.
//
// Cara menambah soal: salin satu blok { ... } lalu isi
//   p1    = premis 1
//   p2    = premis 2
//   opsi  = 5 pilihan jawaban (urutan A sampai E)
//   benar = nomor jawaban benar (0 = A, 1 = B, 2 = C, 3 = D, 4 = E)
//   bahas = pembahasan singkat (dibacakan dan ditampilkan)
//
window.SOAL_SILOGISME = [
  {
    p1:"Semua siswa rajin belajar.",
    p2:"Budi adalah seorang siswa.",
    opsi:["Budi rajin belajar.","Budi bukan siswa.","Semua yang rajin belajar adalah siswa.","Budi tidak rajin belajar.","Sebagian siswa tidak rajin belajar."],
    benar:0,
    bahas:"Budi termasuk kelompok siswa, dan semua siswa rajin belajar. Jadi Budi rajin belajar."
  },
  {
    p1:"Semua pegawai negeri wajib disiplin.",
    p2:"Sebagian pekerja adalah pegawai negeri.",
    opsi:["Semua pekerja wajib disiplin.","Sebagian pekerja wajib disiplin.","Tidak ada pekerja yang wajib disiplin.","Semua pegawai negeri adalah pekerja.","Sebagian pekerja tidak wajib disiplin."],
    benar:1,
    bahas:"Sebagian pekerja adalah pegawai negeri, dan semua pegawai negeri wajib disiplin. Jadi sebagian pekerja wajib disiplin."
  },
  {
    p1:"Jika hujan turun, maka jalanan basah.",
    p2:"Jalanan tidak basah.",
    opsi:["Hujan turun.","Hujan tidak turun.","Jalanan basah karena hujan.","Mungkin hujan turun.","Jalanan basah."],
    benar:1,
    bahas:"Kalau hujan turun, jalanan pasti basah. Jalanan tidak basah, berarti hujan tidak turun. Ini disebut modus tollens."
  },
  {
    p1:"Tidak ada reptil yang berbulu.",
    p2:"Semua ular adalah reptil.",
    opsi:["Semua ular berbulu.","Sebagian ular berbulu.","Tidak ada ular yang berbulu.","Semua reptil adalah ular.","Sebagian reptil adalah ular berbulu."],
    benar:2,
    bahas:"Ular termasuk reptil, dan tidak ada reptil yang berbulu. Jadi tidak ada ular yang berbulu."
  },
  {
    p1:"Jika Rina belajar, maka ia lulus ujian.",
    p2:"Jika Rina lulus ujian, maka ia mendapat hadiah.",
    opsi:["Rina pasti belajar.","Rina pasti mendapat hadiah.","Jika Rina belajar, maka ia mendapat hadiah.","Jika Rina tidak belajar, maka ia tidak lulus.","Rina tidak lulus ujian."],
    benar:2,
    bahas:"Belajar membawa ke lulus, dan lulus membawa ke hadiah. Jadi jika Rina belajar, maka ia mendapat hadiah. Ini disebut silogisme hipotetis."
  },
];
