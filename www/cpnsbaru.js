/*
  =====================================================================
  DATA SOAL - cpnsbaru.html   (file ini yang diubah saat update soal)
  =====================================================================
  CARA MENAMBAH SOAL BARU
  1. Salin satu blok soal di bawah, tempel di akhir daftar "soal" (sebelum tanda ]).
  2. Beri nomor "no" berikutnya (urut, tidak boleh sama dengan yang lama).
     Nomor inilah yang dipakai untuk menandai soal BARU bagi siswa.
  3. Ganti "versi" dan "diperbarui". Versi harus LEBIH BESAR dari sebelumnya
     (format tahun-bulan-tanggal-urutan, misal 2026-12-05-1).
  4. Perbarui di dua tempat:
     a. Unggah ulang file ini ke hosting (cadangan, dipakai saat offline).
     b. Impor isi cpnsbaru_firebase.json ke Firebase Realtime Database
        (math314-app) pada node: soal_cpnsbaru  (agar siswa online menerima
        soal baru tanpa menunggu hosting). File cpnsbaru.html TIDAK perlu diubah.
  Nomor soal urut dari 1: TWK, TIU, lalu TKP (mengikuti urutan kisi-kisi KepmenPANRB 674/2026).
  Halaman memakai data dengan "versi" paling besar dari tiga sumber:
  Firebase, file ini, dan salinan terakhir yang tersimpan di perangkat.

  SOAL BERGAMBAR
   Teks soal dan opsi boleh memuat gambar <svg>...</svg> (contoh: no 201 sampai 210, Penalaran Matriks).
   Hanya tag gambar dasar yang ditampilkan oleh cpnsbaru1.html (rect, circle, polygon, line, g, text, clipPath);
   gunakan tanda kutip tunggal pada atribut SVG dan beri id yang unik antar soal bila memakai clipPath.

  ISI TIAP SOAL
   tipe      : "PG" (pilihan ganda, kunci = nomor opsi mulai 0) atau
               "TKP" (skala poin, "skor" = daftar poin tiap opsi, 1 sampai 5)
   kategori  : "TWK" | "TIU" | "TKP"
   pembahasan: kalimat penjelasan
  Tanda kutip ganda di dalam teks harus ditulis \" .
*/
window.SOAL_CPNS={
 "versi": "2026-12-17-3",
 "diperbarui": "17 Desember 2026",
 "soal": [
  {
   "no": 1,
   "kategori": "TWK",
   "materi": "Nasionalisme",
   "tipe": "PG",
   "teks": "Sikap yang paling mencerminkan nasionalisme di era digital adalah ....",
   "opsi": [
    "Mengejek budaya daerah lain agar budaya sendiri terlihat unggul",
    "Menyebarkan kabar yang belum jelas kebenarannya demi menarik perhatian",
    "Menghindari semua kegiatan kemasyarakatan karena sudah ada pemerintah",
    "Menolak menggunakan bahasa Indonesia dalam forum resmi",
    "Menggunakan dan mempromosikan produk dalam negeri secara jujur di media sosial"
   ],
   "kunci": 4,
   "pembahasan": "Nasionalisme diwujudkan lewat sikap yang membangun, seperti mencintai dan memajukan produk serta karya bangsa dengan cara jujur. Menyebar hoaks, mengejek budaya lain, dan menolak bahasa Indonesia merusak persatuan."
  },
  {
   "no": 2,
   "kategori": "TWK",
   "materi": "Nasionalisme",
   "tipe": "PG",
   "teks": "Kongres Pemuda II yang menghasilkan Sumpah Pemuda dilaksanakan pada tanggal ....",
   "opsi": [
    "20 Mei 1908",
    "17 Agustus 1945",
    "27-28 Oktober 1928",
    "1 Juni 1945",
    "18 Agustus 1945"
   ],
   "kunci": 2,
   "pembahasan": "Sumpah Pemuda dibacakan pada penutupan Kongres Pemuda II, 27-28 Oktober 1928. 20 Mei 1908 adalah Kebangkitan Nasional, 17 Agustus 1945 Proklamasi, 1 Juni 1945 lahirnya Pancasila, dan 18 Agustus 1945 penetapan UUD 1945."
  },
  {
   "no": 3,
   "kategori": "TWK",
   "materi": "Nasionalisme",
   "tipe": "PG",
   "teks": "Hari Kebangkitan Nasional diperingati setiap 20 Mei karena pada 20 Mei 1908 berdiri organisasi ....",
   "opsi": [
    "Sarekat Islam",
    "Indische Partij",
    "Taman Siswa",
    "Muhammadiyah",
    "Boedi Oetomo"
   ],
   "kunci": 4,
   "pembahasan": "Boedi Oetomo berdiri pada 20 Mei 1908 dan dipandang sebagai tonggak awal pergerakan nasional, sehingga tanggal itu diperingati sebagai Hari Kebangkitan Nasional."
  },
  {
   "no": 4,
   "kategori": "TWK",
   "materi": "Nasionalisme",
   "tipe": "PG",
   "teks": "Sikap yang tidak mencerminkan semangat nasionalisme adalah ....",
   "opsi": [
    "Mengutamakan kepentingan kelompok di atas kepentingan bangsa",
    "Bangga menggunakan bahasa Indonesia yang baik dan benar",
    "Ikut gotong royong membangun lingkungan",
    "Menjaga kebersihan dan merawat fasilitas umum",
    "Menghormati bendera dan lagu kebangsaan saat upacara"
   ],
   "kunci": 0,
   "pembahasan": "Nasionalisme menempatkan kepentingan bangsa di atas kepentingan golongan. Mengutamakan kelompok sendiri justru melemahkan persatuan."
  },
  {
   "no": 5,
   "kategori": "TWK",
   "materi": "Nasionalisme",
   "tipe": "PG",
   "teks": "Naskah Proklamasi Kemerdekaan Indonesia diketik oleh ....",
   "opsi": [
    "Soekarno",
    "Mohammad Hatta",
    "Ahmad Soebardjo",
    "Sayuti Melik",
    "Fatmawati"
   ],
   "kunci": 3,
   "pembahasan": "Konsep naskah ditulis tangan oleh Soekarno, lalu diketik oleh Sayuti Melik dengan beberapa perubahan."
  },
  {
   "no": 6,
   "kategori": "TWK",
   "materi": "Nasionalisme",
   "tipe": "PG",
   "teks": "Peristiwa Rengasdengklok pada 16 Agustus 1945 dilatarbelakangi keinginan golongan muda untuk ....",
   "opsi": [
    "Mendesak Soekarno dan Hatta segera memproklamasikan kemerdekaan tanpa menunggu janji Jepang",
    "Menyerahkan kekuasaan kepada Sekutu",
    "Membentuk negara federal",
    "Mempertahankan kekuasaan Jepang",
    "Menolak kemerdekaan Indonesia"
   ],
   "kunci": 0,
   "pembahasan": "Golongan muda membawa Soekarno dan Hatta ke Rengasdengklok agar kemerdekaan segera diproklamasikan atas kekuatan sendiri, tanpa menunggu janji Jepang."
  },
  {
   "no": 7,
   "kategori": "TWK",
   "materi": "Integritas",
   "tipe": "PG",
   "teks": "Seorang ASN mengetahui rekan kerjanya menerima hadiah dari pihak yang sedang mengurus perizinan. Tindakan yang paling tepat adalah ....",
   "opsi": [
    "Mengancam rekannya agar berhenti",
    "Meminta bagian agar sama-sama diuntungkan",
    "Membiarkan karena itu urusan pribadi rekannya",
    "Menyebarkannya di grup percakapan kantor",
    "Melaporkannya melalui unit pengendalian gratifikasi atau KPK sesuai prosedur"
   ],
   "kunci": 4,
   "pembahasan": "Penerimaan hadiah yang berkaitan dengan jabatan adalah gratifikasi dan harus dilaporkan lewat jalur resmi. Membiarkan, meminta bagian, menyebarkan di grup, atau mengancam bukan tindakan berintegritas."
  },
  {
   "no": 8,
   "kategori": "TWK",
   "materi": "Integritas",
   "tipe": "PG",
   "teks": "Konsistensi antara ucapan dan perbuatan, jujur, serta berpegang pada nilai dan aturan merupakan ciri ....",
   "opsi": [
    "Oportunisme",
    "Integritas",
    "Fanatisme",
    "Egosentrisme",
    "Apatisme"
   ],
   "kunci": 1,
   "pembahasan": "Integritas berarti keselarasan antara pikiran, ucapan, dan tindakan yang dilandasi kejujuran dan kepatuhan pada nilai serta aturan."
  },
  {
   "no": 9,
   "kategori": "TWK",
   "materi": "Integritas",
   "tipe": "PG",
   "teks": "Atasan meminta Anda membuat laporan perjalanan dinas dengan biaya lebih besar dari yang sebenarnya. Sikap ASN berintegritas adalah ....",
   "opsi": [
    "Menyuruh rekan membuatnya",
    "Membuatnya lalu meminta bagian dari selisihnya",
    "Membuat sebagian saja agar tidak terlalu mencolok",
    "Membuatnya karena perintah atasan harus dipatuhi",
    "Menolak dengan sopan dan membuat laporan sesuai biaya yang sebenarnya"
   ],
   "kunci": 4,
   "pembahasan": "Laporan harus jujur. Perintah yang melanggar aturan tidak wajib dipatuhi, dan ASN berintegritas menolaknya dengan santun."
  },
  {
   "no": 10,
   "kategori": "TWK",
   "materi": "Integritas",
   "tipe": "PG",
   "teks": "Benturan kepentingan (conflict of interest) terjadi ketika ....",
   "opsi": [
    "Pejabat memutuskan pengadaan barang yang menguntungkan perusahaan milik keluarganya",
    "Pegawai menyelesaikan tugas tepat waktu",
    "Pegawai menolak hadiah dari pemohon layanan",
    "Pegawai mengikuti pelatihan peningkatan kompetensi",
    "Pimpinan memberi penghargaan kepada pegawai berprestasi"
   ],
   "kunci": 0,
   "pembahasan": "Benturan kepentingan muncul saat kepentingan pribadi atau keluarga memengaruhi keputusan jabatan."
  },
  {
   "no": 11,
   "kategori": "TWK",
   "materi": "Integritas",
   "tipe": "PG",
   "teks": "Dalam nilai dasar ASN BerAKHLAK, sikap bertanggung jawab atas kepercayaan yang diberikan disebut ....",
   "opsi": [
    "Kompeten",
    "Harmonis",
    "Akuntabel",
    "Loyal",
    "Adaptif"
   ],
   "kunci": 2,
   "pembahasan": "Akuntabel berarti bertanggung jawab atas kepercayaan yang diberikan. Kompeten terkait peningkatan kemampuan, harmonis terkait saling peduli, loyal terkait kesetiaan, dan adaptif terkait kemampuan menyesuaikan diri."
  },
  {
   "no": 12,
   "kategori": "TWK",
   "materi": "Integritas",
   "tipe": "PG",
   "teks": "Tindakan ASN berikut yang termasuk gratifikasi dan wajib dilaporkan adalah ....",
   "opsi": [
    "Menerima gaji bulanan dari instansi",
    "Menerima tunjangan kinerja sesuai peraturan",
    "Menerima hadiah ulang tahun dari keluarga inti",
    "Menerima honor resmi sebagai narasumber sesuai ketentuan instansi",
    "Menerima uang terima kasih dari pemohon izin yang sedang diproses"
   ],
   "kunci": 4,
   "pembahasan": "Pemberian dari pihak yang berkepentingan dengan jabatan adalah gratifikasi. Penghasilan resmi dan pemberian keluarga inti bukan gratifikasi yang dilarang."
  },
  {
   "no": 13,
   "kategori": "TWK",
   "materi": "Bela Negara",
   "tipe": "PG",
   "teks": "Ketentuan bahwa setiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara terdapat dalam UUD 1945 ....",
   "opsi": [
    "Pasal 28",
    "Pasal 29",
    "Pasal 30 ayat (1)",
    "Pasal 31 ayat (1)",
    "Pasal 33 ayat (1)"
   ],
   "kunci": 2,
   "pembahasan": "Pasal 30 ayat (1) UUD 1945 menyatakan tiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara."
  },
  {
   "no": 14,
   "kategori": "TWK",
   "materi": "Bela Negara",
   "tipe": "PG",
   "teks": "Berikut ini yang termasuk contoh bela negara nonmiliter adalah ....",
   "opsi": [
    "Menjaga kerukunan di lingkungan dan taat pada hukum",
    "Menolak membayar pajak karena merasa tidak diuntungkan",
    "Mengangkat senjata melawan pemerintah yang sah",
    "Membocorkan data negara demi imbalan",
    "Menyebarkan ujaran kebencian antarkelompok"
   ],
   "kunci": 0,
   "pembahasan": "Bela negara nonmiliter dapat berupa menjaga kerukunan, taat hukum, berprestasi, dan berpartisipasi membangun bangsa. Pilihan lain justru merugikan negara."
  },
  {
   "no": 15,
   "kategori": "TWK",
   "materi": "Bela Negara",
   "tipe": "PG",
   "teks": "Berikut yang bukan termasuk nilai dasar bela negara adalah ....",
   "opsi": [
    "Mengutamakan kepentingan pribadi",
    "Sadar berbangsa dan bernegara",
    "Rela berkorban untuk bangsa dan negara",
    "Cinta tanah air",
    "Setia kepada Pancasila sebagai ideologi negara"
   ],
   "kunci": 0,
   "pembahasan": "Nilai dasar bela negara: cinta tanah air, sadar berbangsa dan bernegara, setia kepada Pancasila, rela berkorban, dan memiliki kemampuan awal bela negara. Mengutamakan kepentingan pribadi bukan salah satunya."
  },
  {
   "no": 16,
   "kategori": "TWK",
   "materi": "Bela Negara",
   "tipe": "PG",
   "teks": "Paham yang ingin mengganti Pancasila dengan ideologi lain merupakan ancaman nonmiliter di bidang ....",
   "opsi": [
    "ekonomi",
    "sosial budaya",
    "teknologi",
    "kesehatan",
    "ideologi"
   ],
   "kunci": 4,
   "pembahasan": "Upaya mengganti dasar negara adalah ancaman di bidang ideologi."
  },
  {
   "no": 17,
   "kategori": "TWK",
   "materi": "Bela Negara",
   "tipe": "PG",
   "teks": "Sistem pertahanan negara Indonesia disebut semesta karena melibatkan ....",
   "opsi": [
    "Hanya Tentara Nasional Indonesia",
    "Hanya warga di daerah perbatasan",
    "Hanya pemerintah pusat",
    "Hanya Kepolisian Negara",
    "Seluruh warga negara, wilayah, dan sumber daya nasional"
   ],
   "kunci": 4,
   "pembahasan": "Sistem pertahanan dan keamanan rakyat semesta melibatkan seluruh warga negara, wilayah, dan sumber daya nasional, dengan TNI dan Polri sebagai kekuatan utama."
  },
  {
   "no": 18,
   "kategori": "TWK",
   "materi": "Bela Negara",
   "tipe": "PG",
   "teks": "Kewajiban warga negara ikut serta dalam upaya pembelaan negara tercantum dalam UUD 1945 ....",
   "opsi": [
    "Pasal 28A",
    "Pasal 27 ayat (1)",
    "Pasal 31 ayat (1)",
    "Pasal 27 ayat (3)",
    "Pasal 33 ayat (3)"
   ],
   "kunci": 3,
   "pembahasan": "Pasal 27 ayat (3): setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara."
  },
  {
   "no": 19,
   "kategori": "TWK",
   "materi": "Empat Konsensus Kebangsaan",
   "tipe": "PG",
   "teks": "Pancasila dan UUD 1945 disahkan oleh PPKI pada tanggal ....",
   "opsi": [
    "17 Agustus 1945",
    "18 Agustus 1945",
    "22 Juni 1945",
    "1 Juni 1945",
    "29 Agustus 1945"
   ],
   "kunci": 1,
   "pembahasan": "Sehari setelah Proklamasi, tepatnya 18 Agustus 1945, PPKI mengesahkan UUD 1945 beserta Pembukaan yang memuat rumusan Pancasila."
  },
  {
   "no": 20,
   "kategori": "TWK",
   "materi": "Empat Konsensus Kebangsaan",
   "tipe": "PG",
   "teks": "Semboyan Bhinneka Tunggal Ika diambil dari kitab Sutasoma karya ....",
   "opsi": [
    "Mpu Prapanca",
    "Mpu Sindok",
    "Mpu Tantular",
    "Mpu Kanwa",
    "Mpu Panuluh"
   ],
   "kunci": 2,
   "pembahasan": "Kitab Sutasoma ditulis Mpu Tantular pada masa Majapahit. Prapanca menulis Negarakertagama."
  },
  {
   "no": 21,
   "kategori": "TWK",
   "materi": "Empat Konsensus Kebangsaan",
   "tipe": "PG",
   "teks": "Pembukaan UUD 1945 terdiri atas ... alinea.",
   "opsi": [
    "2",
    "3",
    "4",
    "5",
    "6"
   ],
   "kunci": 2,
   "pembahasan": "Pembukaan UUD 1945 terdiri atas empat alinea."
  },
  {
   "no": 22,
   "kategori": "TWK",
   "materi": "Empat Konsensus Kebangsaan",
   "tipe": "PG",
   "teks": "Menurut Pasal 1 ayat (1) UUD 1945, Indonesia adalah negara ....",
   "opsi": [
    "Kesatuan yang berbentuk republik",
    "Federal yang berbentuk republik",
    "Monarki konstitusional",
    "Serikat yang berbentuk kerajaan",
    "Persemakmuran"
   ],
   "kunci": 0,
   "pembahasan": "Pasal 1 ayat (1): Negara Indonesia ialah Negara Kesatuan yang berbentuk Republik (NKRI)."
  },
  {
   "no": 23,
   "kategori": "TWK",
   "materi": "Empat Konsensus Kebangsaan",
   "tipe": "PG",
   "teks": "Bunyi sila keempat Pancasila adalah ....",
   "opsi": [
    "Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan",
    "Persatuan Indonesia",
    "Kemanusiaan yang adil dan beradab",
    "Ketuhanan Yang Maha Esa",
    "Keadilan sosial bagi seluruh rakyat Indonesia"
   ],
   "kunci": 0,
   "pembahasan": "Sila keempat: Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan."
  },
  {
   "no": 24,
   "kategori": "TWK",
   "materi": "Empat Konsensus Kebangsaan",
   "tipe": "PG",
   "teks": "Semboyan Bhinneka Tunggal Ika dicantumkan dalam UUD 1945 pada ....",
   "opsi": [
    "Pasal 35",
    "Pasal 36",
    "Pasal 36A",
    "Pasal 36B",
    "Pasal 37"
   ],
   "kunci": 2,
   "pembahasan": "Pasal 36A: Lambang Negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika. Pasal 35 mengatur bendera, Pasal 36 bahasa negara, Pasal 36B lagu kebangsaan, dan Pasal 37 perubahan UUD."
  },
  {
   "no": 25,
   "kategori": "TWK",
   "materi": "Bahasa Indonesia",
   "tipe": "PG",
   "teks": "Kelompok kata yang semuanya baku adalah ....",
   "opsi": [
    "apotik, antri, praktek",
    "apotek, antre, praktik",
    "apotek, antri, praktek",
    "apotik, antre, praktik",
    "apotek, antri, praktik"
   ],
   "kunci": 1,
   "pembahasan": "Bentuk baku menurut KBBI: apotek, antre, dan praktik."
  },
  {
   "no": 26,
   "kategori": "TWK",
   "materi": "Bahasa Indonesia",
   "tipe": "PG",
   "teks": "Penulisan huruf kapital yang tepat terdapat pada kalimat ....",
   "opsi": [
    "Ibu membeli Beras di pasar.",
    "Dia beragama Islam dan berasal dari Suku Jawa.",
    "Kami berlibur ke pulau Bali pada bulan Juli.",
    "Kami berlibur ke Pulau bali pada Bulan Juli.",
    "Kami berlibur ke Pulau Bali pada bulan Juli."
   ],
   "kunci": 4,
   "pembahasan": "Unsur nama geografi ditulis dengan huruf kapital (Pulau Bali), nama bulan juga kapital (Juli), sedangkan kata umum bulan tetap huruf kecil. Pada pilihan lain, pulau, Beras, Suku, dan Bulan ditulis keliru."
  },
  {
   "no": 27,
   "kategori": "TWK",
   "materi": "Bahasa Indonesia",
   "tipe": "PG",
   "teks": "Kalimat yang efektif adalah ....",
   "opsi": [
    "Dia sudah mengerjakan tugas itu dengan baik.",
    "Banyak para siswa yang hadir dalam acara itu.",
    "Harga BBM naik menyebabkan para petani-petani mengeluh.",
    "Para hadirin-hadirin dimohon untuk berdiri.",
    "Mereka saling tolong-menolong satu sama lain."
   ],
   "kunci": 0,
   "pembahasan": "Kalimat efektif hemat dan tidak berlebihan. Para hadirin-hadirin, banyak para siswa, dan saling ... satu sama lain mengandung pemborosan kata (pleonasme)."
  },
  {
   "no": 28,
   "kategori": "TWK",
   "materi": "Bahasa Indonesia",
   "tipe": "PG",
   "teks": "Penulisan kata depan dan imbuhan di- yang tepat terdapat pada kalimat ....",
   "opsi": [
    "Ia tinggal dirumah nenek.",
    "Surat itu di kirim kemarin.",
    "Buku itu diletakkan di atas meja.",
    "Dia pergi kepasar.",
    "Saya di tolong tetangga."
   ],
   "kunci": 2,
   "pembahasan": "Di- sebagai kata depan ditulis terpisah (di atas), sedangkan di- sebagai imbuhan ditulis serangkai (diletakkan). Seharusnya di rumah, dikirim, ke pasar, dan ditolong."
  },
  {
   "no": 29,
   "kategori": "TWK",
   "materi": "Bahasa Indonesia",
   "tipe": "PG",
   "teks": "Kata berimbuhan yang penulisannya baku adalah ....",
   "opsi": [
    "mempengaruhi",
    "mensukseskan",
    "merubah",
    "mengetik",
    "menterjemahkan"
   ],
   "kunci": 3,
   "pembahasan": "Bentuk baku: memengaruhi, menyukseskan, mengubah, dan menerjemahkan. Mengetik sudah baku."
  },
  {
   "no": 30,
   "kategori": "TWK",
   "materi": "Bahasa Indonesia",
   "tipe": "PG",
   "teks": "Makna kata mitigasi adalah ....",
   "opsi": [
    "Penanganan korban setelah bencana",
    "Penyaluran bantuan dana bencana",
    "Penghentian terjadinya bencana",
    "Perkiraan waktu terjadinya bencana",
    "Serangkaian upaya mengurangi risiko bencana"
   ],
   "kunci": 4,
   "pembahasan": "Mitigasi adalah tindakan mengurangi risiko bencana, baik secara fisik maupun melalui penyadaran dan peningkatan kemampuan."
  },
  {
   "no": 31,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua ASN wajib menaati disiplin pegawai. Sebagian pegawai kontrak adalah ASN. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Sebagian ASN bukan pegawai kontrak dan tidak menaati disiplin",
    "Sebagian pegawai kontrak wajib menaati disiplin pegawai",
    "Semua yang menaati disiplin adalah pegawai kontrak",
    "Tidak ada pegawai kontrak yang wajib menaati disiplin",
    "Semua pegawai kontrak wajib menaati disiplin pegawai"
   ],
   "kunci": 1,
   "pembahasan": "Pegawai kontrak yang ASN termasuk dalam kelompok semua ASN, sehingga sebagian pegawai kontrak wajib menaati disiplin pegawai."
  },
  {
   "no": 32,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Tidak ada ASN yang boleh merangkap jabatan komisaris. Budi adalah ASN. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Budi tidak boleh merangkap jabatan komisaris",
    "Semua komisaris adalah ASN",
    "Budi boleh merangkap jabatan komisaris",
    "Sebagian ASN boleh menjadi komisaris",
    "Budi pasti seorang komisaris"
   ],
   "kunci": 0,
   "pembahasan": "Premis pertama berlaku untuk semua ASN. Karena Budi adalah ASN, Budi tidak boleh merangkap jabatan komisaris."
  },
  {
   "no": 33,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua pegawai yang disiplin mendapat penghargaan. Sebagian pegawai tidak mendapat penghargaan. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Tidak ada pegawai yang disiplin",
    "Semua pegawai mendapat penghargaan",
    "Sebagian pegawai disiplin tidak mendapat penghargaan",
    "Sebagian pegawai tidak disiplin",
    "Semua pegawai disiplin"
   ],
   "kunci": 3,
   "pembahasan": "Pegawai yang tidak mendapat penghargaan pasti tidak termasuk pegawai disiplin, sehingga sebagian pegawai tidak disiplin."
  },
  {
   "no": 34,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Jika hujan turun, jalanan basah. Jalanan tidak basah. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Hujan turun",
    "Hujan tidak turun",
    "Mungkin hujan turun",
    "Jalanan kering karena panas",
    "Hujan turun sebagian"
   ],
   "kunci": 1,
   "pembahasan": "Penarikan kesimpulan modus tollens: jika p maka q, tidak q, maka tidak p. Karena jalanan tidak basah, hujan tidak turun."
  },
  {
   "no": 35,
   "kategori": "TIU",
   "materi": "Verbal - Penalaran Induktif",
   "tipe": "PG",
   "teks": "Besi dipanaskan lalu memuai. Tembaga dipanaskan lalu memuai. Aluminium dipanaskan lalu memuai. Kesimpulan induktif yang paling tepat adalah ....",
   "opsi": [
    "Hanya besi, tembaga, dan aluminium yang memuai",
    "Logam tidak pernah menyusut",
    "Semua benda pasti memuai jika dipanaskan",
    "Pemanasan hanya berpengaruh pada logam berat",
    "Logam pada umumnya memuai jika dipanaskan"
   ],
   "kunci": 4,
   "pembahasan": "Penalaran induktif menarik generalisasi dari kasus khusus. Tiga contoh logam mendukung simpulan bahwa logam umumnya memuai saat dipanaskan, bukan semua benda."
  },
  {
   "no": 36,
   "kategori": "TIU",
   "materi": "Verbal - Penalaran Induktif",
   "tipe": "PG",
   "teks": "Peneliti mengambil sampel acak 1.000 pemilih dan 600 orang mendukung program A. Kesimpulan induktif yang paling kuat adalah ....",
   "opsi": [
    "Program A tidak didukung mayoritas",
    "Sebagian besar pemilih di populasi kemungkinan mendukung program A, sekitar 60 persen dengan margin kesalahan",
    "Sampel tidak dapat dipakai untuk menyimpulkan apa pun",
    "Tepat 600 ribu pemilih mendukung program A",
    "Seluruh pemilih pasti mendukung program A"
   ],
   "kunci": 1,
   "pembahasan": "Sampel acak yang cukup besar mendukung generalisasi probabilistik: sekitar 60 persen populasi mendukung, dengan margin kesalahan. Kata pasti dan tepat pada pilihan lain terlalu kuat."
  },
  {
   "no": 37,
   "kategori": "TIU",
   "materi": "Verbal - Penalaran Induktif",
   "tipe": "PG",
   "teks": "Setiap kali hujan deras turun di hulu, banjir terjadi di hilir keesokan harinya (diamati lima kali berturut-turut). Hari ini hujan deras di hulu. Dugaan induktif yang paling masuk akal adalah ....",
   "opsi": [
    "Hujan di hulu tidak berhubungan dengan banjir",
    "Besok kemungkinan besar banjir di hilir",
    "Besok pasti banjir di hilir tanpa kemungkinan lain",
    "Banjir hanya terjadi pada hari hujan di hilir",
    "Besok tidak akan banjir"
   ],
   "kunci": 1,
   "pembahasan": "Pola yang berulang menguatkan dugaan, tetapi induksi hanya menghasilkan kemungkinan, bukan kepastian. Jadi jawaban yang tepat adalah kemungkinan besar banjir."
  },
  {
   "no": 38,
   "kategori": "TIU",
   "materi": "Verbal - Penalaran Induktif",
   "tipe": "PG",
   "teks": "Dari pola 1 + 3 = 4, 3 + 5 = 8, 5 + 7 = 12, dugaan induktif nilai 21 + 23 adalah ....",
   "opsi": [
    "42",
    "43",
    "44",
    "45",
    "46"
   ],
   "kunci": 2,
   "pembahasan": "Jumlah dua bilangan ganjil berurutan selalu kelipatan 4 (4, 8, 12, ...). Untuk 21 + 23 = 44 = 4 x 11."
  },
  {
   "no": 39,
   "kategori": "TIU",
   "materi": "Verbal - Analitis",
   "tipe": "PG",
   "teks": "Lima orang P, Q, R, S, T duduk berjajar dari kiri ke kanan. P duduk paling kiri, R tepat di sebelah kanan P, S tepat di sebelah kiri T, dan Q duduk paling kanan. Siapa yang duduk di tengah?",
   "opsi": [
    "P",
    "Q",
    "R",
    "S",
    "T"
   ],
   "kunci": 3,
   "pembahasan": "Urutan kiri ke kanan: P, R, lalu pasangan S-T (S tepat di kiri T), terakhir Q. Jadi urutannya P, R, S, T, Q dan yang di tengah (posisi ke-3) adalah S."
  },
  {
   "no": 40,
   "kategori": "TIU",
   "materi": "Verbal - Analitis",
   "tipe": "PG",
   "teks": "Andi finis sebelum Beni. Cici finis setelah Beni. Dewi finis sebelum Andi. Siapa yang finis pertama?",
   "opsi": [
    "Andi",
    "Beni",
    "Cici",
    "Dewi",
    "Tidak dapat ditentukan"
   ],
   "kunci": 3,
   "pembahasan": "Urutan: Dewi sebelum Andi, Andi sebelum Beni, Beni sebelum Cici. Jadi urutan finis Dewi, Andi, Beni, Cici dan yang pertama adalah Dewi."
  },
  {
   "no": 41,
   "kategori": "TIU",
   "materi": "Verbal - Analitis",
   "tipe": "PG",
   "teks": "Empat guru, yaitu Rina, Sari, Tono, dan Udin, mengajar mata pelajaran berbeda: Matematika, Fisika, Kimia, dan Biologi. Rina tidak mengajar Matematika maupun Fisika. Sari mengajar Fisika. Tono tidak mengajar Kimia. Udin mengajar Matematika. Siapa yang mengajar Kimia?",
   "opsi": [
    "Rina",
    "Sari",
    "Tono",
    "Udin",
    "Tidak dapat ditentukan"
   ],
   "kunci": 0,
   "pembahasan": "Sari = Fisika dan Udin = Matematika. Sisa Kimia dan Biologi untuk Rina dan Tono. Karena Tono tidak mengajar Kimia, Tono = Biologi dan Rina = Kimia."
  },
  {
   "no": 42,
   "kategori": "TIU",
   "materi": "Verbal - Analitis",
   "tipe": "PG",
   "teks": "Empat rapat A, B, C, dan D dilaksanakan pada hari Senin sampai Kamis, satu rapat setiap hari. Rapat B pada hari Selasa. Rapat A dilaksanakan dua hari sebelum rapat C. Rapat D tidak dilaksanakan pada hari Senin. Rapat D dilaksanakan pada hari ....",
   "opsi": [
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat"
   ],
   "kunci": 3,
   "pembahasan": "Selasa untuk B. A dua hari sebelum C hanya mungkin Senin dan Rabu. Sisa hari adalah Kamis untuk D."
  },
  {
   "no": 43,
   "kategori": "TIU",
   "materi": "Numerik - Berhitung",
   "tipe": "PG",
   "teks": "Hasil dari 3/4 + 2/5 - 1/2 adalah ....",
   "opsi": [
    "11/20",
    "13/20",
    "15/20",
    "17/20",
    "19/20"
   ],
   "kunci": 1,
   "pembahasan": "Samakan penyebut menjadi 20: 3/4 = 15/20, 2/5 = 8/20, 1/2 = 10/20. Hasilnya (15 + 8 - 10)/20 = 13/20."
  },
  {
   "no": 44,
   "kategori": "TIU",
   "materi": "Numerik - Berhitung",
   "tipe": "PG",
   "teks": "Hasil dari 15 x 24 : 8 + 12 adalah ....",
   "opsi": [
    "37",
    "42",
    "47",
    "52",
    "57"
   ],
   "kunci": 4,
   "pembahasan": "15 x 24 = 360, lalu 360 : 8 = 45, kemudian 45 + 12 = 57."
  },
  {
   "no": 45,
   "kategori": "TIU",
   "materi": "Numerik - Berhitung",
   "tipe": "PG",
   "teks": "Hasil dari 0,25 x 3/5 + 0,15 adalah ....",
   "opsi": [
    "0,10",
    "0,20",
    "0,25",
    "0,30",
    "0,35"
   ],
   "kunci": 3,
   "pembahasan": "0,25 x 3/5 = 0,25 x 0,6 = 0,15. Jadi 0,15 + 0,15 = 0,30."
  },
  {
   "no": 46,
   "kategori": "TIU",
   "materi": "Numerik - Berhitung",
   "tipe": "PG",
   "teks": "Hasil dari (-12) + 8 x 3 - 20 : 4 adalah ....",
   "opsi": [
    "5",
    "7",
    "9",
    "11",
    "13"
   ],
   "kunci": 1,
   "pembahasan": "Kerjakan perkalian dan pembagian lebih dahulu: 8 x 3 = 24 dan 20 : 4 = 5. Maka -12 + 24 - 5 = 7."
  },
  {
   "no": 47,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 2, 3, 5, 8, 12, 17, ... adalah ....",
   "opsi": [
    "21",
    "22",
    "23",
    "24",
    "25"
   ],
   "kunci": 2,
   "pembahasan": "Selisih antarsuku: 1, 2, 3, 4, 5, lalu 6. Suku berikutnya 17 + 6 = 23."
  },
  {
   "no": 48,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 3, 6, 12, 24, 48, ... adalah ....",
   "opsi": [
    "72",
    "84",
    "90",
    "96",
    "108"
   ],
   "kunci": 3,
   "pembahasan": "Tiap suku dikalikan 2. Suku berikutnya 48 x 2 = 96."
  },
  {
   "no": 49,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 1, 4, 9, 16, 25, ... adalah ....",
   "opsi": [
    "32",
    "34",
    "36",
    "38",
    "40"
   ],
   "kunci": 2,
   "pembahasan": "Deret bilangan kuadrat: 1², 2², 3², 4², 5². Suku berikutnya 6² = 36."
  },
  {
   "no": 50,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 2, 5, 10, 17, 26, ... adalah ....",
   "opsi": [
    "37",
    "38",
    "39",
    "40",
    "41"
   ],
   "kunci": 0,
   "pembahasan": "Selisih antarsuku 3, 5, 7, 9, lalu 11. Suku berikutnya 26 + 11 = 37."
  },
  {
   "no": 51,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nP = 30% dari 150\nQ = 2/5 dari 100\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 0,
   "pembahasan": "P = 30% x 150 = 45. Q = 2/5 x 100 = 40. Karena 45 > 40, maka P > Q."
  },
  {
   "no": 52,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nP = 2/3 dari 90\nQ = 70% dari 100\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 1,
   "pembahasan": "P = 2/3 x 90 = 60. Q = 70% x 100 = 70. Karena 60 < 70, maka P < Q."
  },
  {
   "no": 53,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nP = 20% dari 350\nQ = 7/10 dari 100\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 2,
   "pembahasan": "P = 20% x 350 = 70. Q = 7/10 x 100 = 70. Karena keduanya 70, maka P = Q."
  },
  {
   "no": 54,
   "kategori": "TIU",
   "materi": "Numerik - Soal Cerita",
   "tipe": "PG",
   "teks": "Harga sebuah buku Rp12.000 dengan diskon 25 persen. Jika Rina membeli 8 buku, total yang harus dibayar adalah ....",
   "opsi": [
    "Rp60.000",
    "Rp68.000",
    "Rp72.000",
    "Rp76.000",
    "Rp80.000"
   ],
   "kunci": 2,
   "pembahasan": "Harga setelah diskon = 12.000 x 75 persen = Rp9.000. Untuk 8 buku: 8 x 9.000 = Rp72.000."
  },
  {
   "no": 55,
   "kategori": "TIU",
   "materi": "Numerik - Soal Cerita",
   "tipe": "PG",
   "teks": "Sebuah mobil menempuh 180 km dalam 2,5 jam. Dengan kecepatan yang sama, jarak yang ditempuh dalam 4 jam adalah ... km.",
   "opsi": [
    "260",
    "270",
    "280",
    "288",
    "300"
   ],
   "kunci": 3,
   "pembahasan": "Kecepatan = 180 : 2,5 = 72 km/jam. Jarak 4 jam = 72 x 4 = 288 km."
  },
  {
   "no": 56,
   "kategori": "TIU",
   "materi": "Numerik - Soal Cerita",
   "tipe": "PG",
   "teks": "Budi dapat menyelesaikan suatu pekerjaan dalam 6 hari, sedangkan Ani dalam 12 hari. Jika keduanya bekerja bersama, pekerjaan itu selesai dalam ... hari.",
   "opsi": [
    "3",
    "4",
    "5",
    "6",
    "8"
   ],
   "kunci": 1,
   "pembahasan": "Kecepatan bersama = 1/6 + 1/12 = 3/12 = 1/4 pekerjaan per hari, sehingga selesai dalam 4 hari."
  },
  {
   "no": 57,
   "kategori": "TIU",
   "materi": "Figural - Serial",
   "tipe": "PG",
   "teks": "Perhatikan pola berikut.\n↑ → ↓ ← ↑ → ↓ ?\nSimbol yang tepat untuk tanda tanya adalah ....",
   "opsi": [
    "↑",
    "→",
    "↓",
    "←",
    "↗"
   ],
   "kunci": 3,
   "pembahasan": "Pola berulang tiap empat simbol: ↑ → ↓ ←. Setelah ↑ → ↓ yang muncul berikutnya adalah ←."
  },
  {
   "no": 58,
   "kategori": "TIU",
   "materi": "Figural - Serial",
   "tipe": "PG",
   "teks": "Perhatikan pola berikut.\n▲ ▲ ■ ▲ ▲ ■ ▲ ▲ ?\nSimbol yang tepat untuk tanda tanya adalah ....",
   "opsi": [
    "▲",
    "■",
    "●",
    "◆",
    "▲▲"
   ],
   "kunci": 1,
   "pembahasan": "Pola berulang tiap tiga simbol: ▲ ▲ ■. Setelah dua ▲ berikutnya adalah ■."
  },
  {
   "no": 59,
   "kategori": "TIU",
   "materi": "Figural - Serial",
   "tipe": "PG",
   "teks": "Perhatikan pola berikut.\n● | ●● | ●●● | ●●●● | ?\nBentuk yang tepat untuk tanda tanya adalah ....",
   "opsi": [
    "●●●",
    "●●●●",
    "●●●●●",
    "●●●●●●",
    "○○○○○"
   ],
   "kunci": 2,
   "pembahasan": "Jumlah lingkaran bertambah satu pada tiap suku, sehingga suku berikutnya lima lingkaran."
  },
  {
   "no": 60,
   "kategori": "TIU",
   "materi": "Figural - Analogi",
   "tipe": "PG",
   "teks": "▲ : △ = ■ : ....",
   "opsi": [
    "■",
    "□",
    "◆",
    "◇",
    "●"
   ],
   "kunci": 1,
   "pembahasan": "Pada pasangan pertama, bangun padat berubah menjadi bangun yang sama dalam bentuk garis tepi. Maka ■ menjadi □."
  },
  {
   "no": 61,
   "kategori": "TIU",
   "materi": "Figural - Analogi",
   "tipe": "PG",
   "teks": "▲ : 3 = ■ : ....",
   "opsi": [
    "2",
    "3",
    "4",
    "5",
    "6"
   ],
   "kunci": 2,
   "pembahasan": "Angka menunjukkan jumlah sisi bangun. Segitiga memiliki 3 sisi, sehingga persegi memiliki 4 sisi."
  },
  {
   "no": 62,
   "kategori": "TIU",
   "materi": "Figural - Analogi",
   "tipe": "PG",
   "teks": "↑ : ↓ = → : ....",
   "opsi": [
    "↑",
    "↓",
    "→",
    "↗",
    "←"
   ],
   "kunci": 4,
   "pembahasan": "Panah ↓ adalah arah berlawanan dari ↑. Lawan arah → adalah ←."
  },
  {
   "no": 63,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks angka berikut.\nBaris 1: 2 | 4 | 8\nBaris 2: 3 | 6 | 12\nBaris 3: 5 | 10 | ?\nNilai yang menggantikan tanda tanya adalah ....",
   "opsi": [
    "15",
    "18",
    "20",
    "25",
    "30"
   ],
   "kunci": 2,
   "pembahasan": "Pada tiap baris, kolom 2 = 2 x kolom 1 dan kolom 3 = 2 x kolom 2 (4 x kolom 1). Baris 3: 5, 10, 20."
  },
  {
   "no": 64,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks simbol berikut.\nBaris 1: ■ | ■■ | ■■■\nBaris 2: ▲ | ▲▲ | ▲▲▲\nBaris 3: ● | ●● | ?\nSimbol yang tepat untuk tanda tanya adalah ....",
   "opsi": [
    "●",
    "●●",
    "●●●",
    "●●●●",
    "▲▲▲"
   ],
   "kunci": 2,
   "pembahasan": "Setiap baris memakai satu jenis simbol dengan jumlah bertambah 1, 2, 3 dari kiri ke kanan. Baris 3 menggunakan lingkaran, jadi kolom 3 berisi tiga lingkaran."
  },
  {
   "no": 65,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks angka berikut.\nBaris 1: 1 | 2 | 3\nBaris 2: 4 | 5 | 9\nBaris 3: 6 | 7 | ?\nNilai yang menggantikan tanda tanya adalah ....",
   "opsi": [
    "10",
    "11",
    "12",
    "13",
    "14"
   ],
   "kunci": 3,
   "pembahasan": "Pada tiap baris, kolom 3 = kolom 1 + kolom 2 (1 + 2 = 3, 4 + 5 = 9). Baris 3: 6 + 7 = 13."
  },
  {
   "no": 66,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Sepuluh menit sebelum layanan tutup, seorang warga datang dan berkasnya kurang satu dokumen. Sikap Anda ....",
   "opsi": [
    "Menolak melayani dan menutup loket lebih awal",
    "Menjelaskan dokumen yang kurang beserta persyaratan lengkap dan jam layanan besok",
    "Menyampaikan kekurangannya lalu mempersilakan warga mengurus sendiri tanpa arahan",
    "Menjelaskan dokumen yang kurang dan mencarikan solusi, misalnya memakai salinan digital, agar berkas dapat diproses hari itu",
    "Meminta warga kembali besok tanpa penjelasan"
   ],
   "skor": [
    1,
    4,
    3,
    5,
    2
   ],
   "pembahasan": "Pelayanan terbaik adalah proaktif mencari solusi dalam batas aturan (5), disusul penjelasan lengkap (4)."
  },
  {
   "no": 67,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Antrean layanan panjang dan seorang lansia terlihat berdiri kelelahan. Sikap Anda ....",
   "opsi": [
    "Mengabaikan karena semua pengunjung harus antre",
    "Tetap melayani sesuai urutan antrean tanpa perlakuan khusus",
    "Meminta petugas lain membantu tanpa memeriksa kondisi beliau",
    "Menyarankan lansia datang di hari lain yang lebih sepi",
    "Mengarahkan lansia ke kursi atau jalur prioritas dan memastikan beliau dilayani dengan ramah sesuai prosedur"
   ],
   "skor": [
    1,
    4,
    3,
    2,
    5
   ],
   "pembahasan": "Mengarahkan lansia ke jalur prioritas dengan ramah dan tetap sesuai prosedur adalah sikap paling empatik (5). Mengabaikan kebutuhan pelanggan paling buruk (1)."
  },
  {
   "no": 68,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Seorang warga yang bingung mengisi formulir layanan meminta bantuan Anda saat Anda sedang mengerjakan laporan. Sikap Anda ....",
   "opsi": [
    "Mengabaikan warga karena pekerjaan Anda lebih penting",
    "Menyuruh warga membaca petunjuk yang tertempel di dinding",
    "Menghentikan sebentar pekerjaan, membantu warga mengisi formulir dengan sabar, lalu melanjutkan laporan",
    "Meminta warga menunggu sebentar sampai laporan selesai, lalu membantunya",
    "Mengarahkan warga ke petugas lain yang sedang tidak sibuk"
   ],
   "skor": [
    1,
    2,
    5,
    4,
    3
   ],
   "pembahasan": "Pelayanan publik mengutamakan kebutuhan warga yang sedang membutuhkan bantuan dengan sikap ramah dan sabar."
  },
  {
   "no": 69,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Warga mengeluh karena proses permohonan layanan lebih lama dari standar pelayanan yang dijanjikan. Sikap Anda ....",
   "opsi": [
    "Meminta maaf, memeriksa penyebab keterlambatan, menyampaikan perkiraan waktu selesai, dan mempercepat prosesnya sesuai aturan",
    "Menjelaskan bahwa keterlambatan adalah hal biasa",
    "Menyalahkan warga tanpa memeriksa berkasnya",
    "Menyarankan warga mengajukan keluhan tertulis ke bagian pengaduan",
    "Meminta maaf dan menjelaskan bahwa permohonan sedang diproses"
   ],
   "skor": [
    5,
    2,
    1,
    3,
    4
   ],
   "pembahasan": "Menanggapi keluhan dengan permintaan maaf, mencari penyebab, dan memberi kepastian waktu menunjukkan pelayanan yang responsif."
  },
  {
   "no": 70,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Seorang warga penyandang disabilitas datang ke loket layanan di lantai dua yang tidak memiliki lift. Sikap Anda ....",
   "opsi": [
    "Meminta warga datang kembali setelah lift tersedia",
    "Menemui warga di lantai satu, melayaninya di sana, lalu mengusulkan perbaikan akses kepada atasan",
    "Meminta rekan membantu warga naik dengan aman, lalu melayaninya",
    "Meminta warga mengutus keluarganya tanpa memberi bantuan",
    "Menyarankan warga memakai layanan daring dan menjelaskan caranya secara singkat"
   ],
   "skor": [
    1,
    5,
    4,
    2,
    3
   ],
   "pembahasan": "Pelayanan yang inklusif berarti menyesuaikan layanan dengan kebutuhan warga dan memperbaiki hambatan akses."
  },
  {
   "no": 71,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Anda menerima telepon dari warga yang menanyakan persyaratan layanan yang bukan wewenang unit Anda. Sikap Anda ....",
   "opsi": [
    "Memberi tahu nama unit yang berwenang",
    "Menutup telepon karena bukan urusan Anda",
    "Menjelaskan bahwa itu bukan wewenang unit Anda, lalu menyambungkan atau memberi kontak unit yang berwenang dengan ramah",
    "Menjawab sebisanya berdasarkan perkiraan",
    "Mengatakan tidak tahu lalu menutup telepon"
   ],
   "skor": [
    4,
    1,
    5,
    3,
    2
   ],
   "pembahasan": "Memastikan warga mendapat informasi dari unit yang tepat menunjukkan pelayanan tanpa pamrih dan bertanggung jawab."
  },
  {
   "no": 72,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Pada jam sibuk, pengunjung yang datang belakangan meminta dilayani lebih dulu dengan alasan terburu-buru, padahal bukan kategori prioritas. Sikap Anda ....",
   "opsi": [
    "Menyuruhnya bertanya kepada atasan",
    "Menjelaskan dengan santun bahwa layanan sesuai nomor antrean, sambil menawarkan layanan daring jika ia terburu-buru",
    "Melayaninya lebih dulu agar tidak ribut",
    "Menjelaskan bahwa layanan sesuai nomor antrean",
    "Melayaninya sebentar agar tidak marah lalu kembali ke antrean"
   ],
   "skor": [
    2,
    5,
    1,
    4,
    3
   ],
   "pembahasan": "Pelayanan harus adil dan konsisten pada aturan antrean, tetapi tetap ramah dan menawarkan alternatif."
  },
  {
   "no": 73,
   "kategori": "TKP",
   "materi": "Pelayanan Publik",
   "tipe": "TKP",
   "teks": "Anda menemukan kesalahan penulisan nama pada dokumen warga yang sudah dicetak oleh rekan Anda. Sikap Anda ....",
   "opsi": [
    "Segera memberi tahu rekan dan warga, memperbaiki dokumen sesuai prosedur, dan memastikan dokumen benar sebelum diserahkan",
    "Memperbaiki dokumen diam-diam sebelum diserahkan",
    "Menyerahkan dokumen dan menyarankan warga mengajukan revisi jika diperlukan",
    "Menyerahkan dokumen karena kesalahannya kecil",
    "Menyembunyikan dokumen agar rekan tidak ditegur"
   ],
   "skor": [
    5,
    4,
    3,
    2,
    1
   ],
   "pembahasan": "Kualitas layanan dijaga dengan memperbaiki kesalahan secara transparan dan sesuai prosedur sebelum dokumen sampai ke warga."
  },
  {
   "no": 74,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Dalam proyek lintas unit, unit lain lambat mengirim data yang Anda butuhkan. Sikap Anda ....",
   "opsi": [
    "Menyalahkan unit tersebut dalam rapat",
    "Mengirim pengingat tertulis resmi dengan tembusan kepada atasan",
    "Menunggu sambil mengerjakan bagian lain",
    "Menghubungi langsung, menjelaskan urgensi, menawarkan bantuan, dan menyepakati tenggat",
    "Memakai data lama tanpa konfirmasi"
   ],
   "skor": [
    1,
    4,
    3,
    5,
    2
   ],
   "pembahasan": "Kolaborasi aktif dengan komunikasi langsung dan solusi bersama paling mendukung tujuan organisasi."
  },
  {
   "no": 75,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Rekan dari instansi lain meminta informasi yang termasuk informasi publik di unit Anda. Sikap Anda ....",
   "opsi": [
    "Menunda dengan alasan sibuk",
    "Mengarahkan dia ke bagian humas tanpa penjelasan",
    "Menolak karena bukan instansi sendiri",
    "Memberikan informasi dan menyarankan dia mengajukan permintaan resmi tertulis berikutnya",
    "Memberikan informasi sesuai kewenangan serta membuka kanal komunikasi untuk kerja sama berikutnya"
   ],
   "skor": [
    2,
    3,
    1,
    4,
    5
   ],
   "pembahasan": "Membangun hubungan kerja antarinstansi dengan tetap menghormati kewenangan adalah sikap terbaik."
  },
  {
   "no": 76,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Anda ditugaskan menyusun laporan bersama rekan dari divisi lain yang gaya kerjanya sangat berbeda. Sikap Anda ....",
   "opsi": [
    "Meminta diganti dengan rekan lain",
    "Mengerjakan bagian sendiri dengan baik dan menyerahkannya tepat waktu",
    "Mengajak berdiskusi, menyepakati pembagian tugas dan cara berkomunikasi, lalu saling memberi masukan secara berkala",
    "Mengerjakan seluruh laporan sendiri",
    "Meminta atasan menentukan pembagian tugas"
   ],
   "skor": [
    1,
    4,
    5,
    2,
    3
   ],
   "pembahasan": "Kolaborasi yang baik dibangun lewat komunikasi, kesepakatan peran, dan saling memberi masukan."
  },
  {
   "no": 77,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Anda mengetahui instansi lain memiliki data yang dibutuhkan unit Anda, tetapi belum pernah bekerja sama. Sikap Anda ....",
   "opsi": [
    "Meminta rekan yang mengenal pegawai instansi itu untuk menanyakannya",
    "Mengajukan permintaan resmi dan membangun komunikasi dengan instansi tersebut untuk kerja sama berkelanjutan",
    "Mencari data serupa dari internet tanpa memastikan keabsahannya",
    "Mengabaikan karena belum pernah bekerja sama",
    "Mengajukan permintaan data secara resmi kepada instansi tersebut"
   ],
   "skor": [
    3,
    5,
    2,
    1,
    4
   ],
   "pembahasan": "Membangun jejaring dengan instansi lain melalui jalur resmi mendukung tujuan organisasi secara berkelanjutan."
  },
  {
   "no": 78,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Dalam rapat koordinasi, dua unit berselisih tentang pembagian tanggung jawab kegiatan. Sikap Anda sebagai peserta rapat ....",
   "opsi": [
    "Meninggalkan rapat",
    "Menunggu keputusan pimpinan rapat",
    "Mendukung unit yang lebih dekat dengan Anda",
    "Menawarkan diri menjadi penengah",
    "Mengusulkan agar kedua pihak merujuk pada tugas dan fungsi masing-masing, lalu mencari kesepakatan demi tujuan organisasi"
   ],
   "skor": [
    1,
    3,
    2,
    4,
    5
   ],
   "pembahasan": "Perbedaan diselesaikan dengan mengacu pada aturan dan tujuan bersama, bukan keberpihakan."
  },
  {
   "no": 79,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Rekan satu tim Anda sering tidak hadir pada pertemuan koordinasi sehingga pekerjaan tim terhambat. Sikap Anda ....",
   "opsi": [
    "Berbicara baik-baik dengan rekan itu untuk mengetahui kendalanya dan mencari solusi bersama",
    "Melaporkannya kepada atasan",
    "Mengerjakan bagiannya tanpa bicara kepadanya",
    "Membicarakannya dengan rekan lain",
    "Mengingatkannya lewat pesan sebelum setiap pertemuan"
   ],
   "skor": [
    5,
    3,
    2,
    1,
    4
   ],
   "pembahasan": "Menyelesaikan masalah kerja sama secara langsung dan empatik lebih membangun daripada menghindar atau membicarakan di belakang."
  },
  {
   "no": 80,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Anda diminta mewakili unit dalam forum bersama masyarakat dan organisasi mitra. Sikap Anda ....",
   "opsi": [
    "Hadir tetapi hanya mendengarkan",
    "Hadir dan menyampaikan paparan unit",
    "Mengirim rekan lain pada menit terakhir",
    "Mempersiapkan diri, aktif mendengarkan masukan, dan menindaklanjuti kesepakatan forum bersama unit",
    "Tidak hadir tanpa kabar"
   ],
   "skor": [
    3,
    4,
    2,
    5,
    1
   ],
   "pembahasan": "Peran aktif dan tindak lanjut hasil forum memperkuat kolaborasi dengan pihak luar."
  },
  {
   "no": 81,
   "kategori": "TKP",
   "materi": "Jejaring Kerja",
   "tipe": "TKP",
   "teks": "Mitra eksternal Anda terlambat memenuhi kewajiban yang diperlukan untuk menyelesaikan proyek. Sikap Anda ....",
   "opsi": [
    "Menghubunginya untuk memahami hambatan, membantu mencari solusi, dan menyepakati ulang jadwal secara tertulis",
    "Mengakhiri kerja sama secara sepihak",
    "Melaporkannya kepada atasan tanpa menghubungi lebih dulu",
    "Menunda proyek tanpa berkomunikasi",
    "Mengirim surat pengingat resmi"
   ],
   "skor": [
    5,
    1,
    3,
    2,
    4
   ],
   "pembahasan": "Menjaga hubungan kerja dengan komunikasi, solusi bersama, dan kesepakatan tertulis lebih efektif daripada menyalahkan atau memutus kerja sama."
  },
  {
   "no": 82,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Tim Anda mengundang makan bersama dalam perayaan adat yang berbeda dari budaya Anda. Sikap Anda ....",
   "opsi": [
    "Hadir sebentar untuk menjaga hubungan baik",
    "Menolak dan mengkritik acara tersebut",
    "Tidak hadir tanpa kabar",
    "Tidak hadir tetapi menyampaikan ucapan selamat",
    "Hadir, menghormati tata cara yang berlaku, dan ikut sesuai batas keyakinan pribadi"
   ],
   "skor": [
    4,
    1,
    2,
    3,
    5
   ],
   "pembahasan": "Menghargai keberagaman berarti hadir dan menghormati, tanpa memaksakan diri melanggar keyakinan."
  },
  {
   "no": 83,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Rekan baru berlogat daerah ditertawakan oleh beberapa pegawai. Sikap Anda ....",
   "opsi": [
    "Melaporkan ke atasan tanpa menegur atau menenangkan rekan tersebut",
    "Mendekati rekan baru dan membuatnya nyaman",
    "Ikut tertawa agar diterima kelompok",
    "Menegur dengan santun dan mengajak semua menghargai perbedaan, lalu menyapa rekan baru itu",
    "Diam karena tidak ingin ikut campur"
   ],
   "skor": [
    3,
    4,
    1,
    5,
    2
   ],
   "pembahasan": "Menghargai keberagaman perlu ditunjukkan dengan tindakan nyata mencegah perundungan."
  },
  {
   "no": 84,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Anda mengatur jadwal rapat tim yang beranggotakan orang berkeyakinan berbeda, dan sebagian sedang berpuasa. Sikap Anda ....",
   "opsi": [
    "Menjadwalkan rapat tepat pada jam makan siang",
    "Berdiskusi dengan seluruh anggota lalu menyesuaikan jam dan durasi rapat serta menyediakan waktu istirahat",
    "Meminta yang berpuasa mengikuti jadwal tanpa kompromi",
    "Menyesuaikan jam rapat tanpa menanyakan pendapat anggota",
    "Tetap memakai jadwal semula sambil menyampaikan permintaan maaf"
   ],
   "skor": [
    2,
    5,
    1,
    4,
    3
   ],
   "pembahasan": "Menghargai keberagaman berarti mendengar dan mengakomodasi kebutuhan semua anggota."
  },
  {
   "no": 85,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Pada kegiatan bakti sosial, warga setempat meminta peserta memakai pakaian adat daerah mereka yang belum pernah Anda kenakan. Sikap Anda ....",
   "opsi": [
    "Menolak hadir",
    "Memakai pakaian rapi biasa lalu meminta maaf",
    "Mencari tahu maknanya, mengenakannya dengan hormat, dan mengikuti kegiatan dengan antusias",
    "Menertawakan pakaian itu saat mencobanya",
    "Mengenakannya karena diminta"
   ],
   "skor": [
    1,
    3,
    5,
    2,
    4
   ],
   "pembahasan": "Menghormati adat setempat ditunjukkan dengan memahami dan mengikuti tradisi secara tulus."
  },
  {
   "no": 86,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Rekan baru dari luar daerah kesulitan memahami bahasa daerah yang dipakai di kantor. Sikap Anda ....",
   "opsi": [
    "Menjelaskan arti istilah saat ia bertanya",
    "Menyindirnya karena tidak paham",
    "Membiarkan ia belajar sendiri",
    "Membicarakan logatnya dengan rekan lain",
    "Memakai bahasa Indonesia dalam percakapan bersama, membantu mengenalkan istilah setempat, dan mengajaknya bergabung dalam kegiatan tim"
   ],
   "skor": [
    4,
    1,
    3,
    2,
    5
   ],
   "pembahasan": "Membangun hubungan sosial yang positif berarti menyambut dan membantu rekan baru beradaptasi."
  },
  {
   "no": 87,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Warga sekitar menolak rencana kegiatan unit Anda karena dianggap bertentangan dengan adat setempat. Sikap Anda ....",
   "opsi": [
    "Mengundang tokoh adat untuk pertemuan sebelum kegiatan",
    "Tetap menjalankan kegiatan karena sudah direncanakan",
    "Menemui tokoh adat, mendengarkan keberatan mereka, dan menyesuaikan rencana kegiatan bersama",
    "Menganggap keberatan warga tidak penting",
    "Meneruskan keberatan warga kepada atasan"
   ],
   "skor": [
    4,
    2,
    5,
    1,
    3
   ],
   "pembahasan": "Dialog dengan tokoh adat dan penyesuaian rencana menjaga keharmonisan dengan masyarakat."
  },
  {
   "no": 88,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Seorang rekan melontarkan lelucon yang merendahkan suku tertentu sehingga ada rekan yang tersinggung. Sikap Anda ....",
   "opsi": [
    "Menegur dengan santun secara pribadi, mengingatkan pentingnya saling menghormati, lalu menenangkan rekan yang tersinggung",
    "Melaporkan kejadian itu kepada atasan",
    "Ikut tertawa agar suasana cair",
    "Menghindari rekan tersebut",
    "Menegur rekan itu dengan santun"
   ],
   "skor": [
    5,
    3,
    1,
    2,
    4
   ],
   "pembahasan": "Mencegah perundungan berbasis suku dengan teguran santun dan memulihkan perasaan rekan yang tersinggung menunjukkan sikap menghargai keberagaman."
  },
  {
   "no": 89,
   "kategori": "TKP",
   "materi": "Sosial Budaya",
   "tipe": "TKP",
   "teks": "Anda bertugas di daerah dengan kebiasaan yang berbeda dari daerah asal, misalnya cara menyapa dan berpakaian. Sikap Anda ....",
   "opsi": [
    "Tetap memakai kebiasaan daerah asal sambil menghormati orang lain",
    "Mengeluh kepada teman kantor",
    "Menyebut kebiasaan setempat kuno",
    "Mempelajari kebiasaan setempat, menyesuaikan diri dengan menghormatinya, dan bergaul dengan warga",
    "Menyesuaikan diri seperlunya saat bekerja"
   ],
   "skor": [
    3,
    2,
    1,
    5,
    4
   ],
   "pembahasan": "Menghargai latar belakang sosial budaya berarti belajar dan menyesuaikan diri dengan lingkungan baru."
  },
  {
   "no": 90,
   "kategori": "TKP",
   "materi": "Adaptasi terhadap Perkembangan TIK",
   "tipe": "TKP",
   "teks": "Kantor Anda menerapkan aplikasi pelaporan baru dan Anda kesulitan memakainya. Sikap Anda ....",
   "opsi": [
    "Menolak dan tetap memakai cara manual",
    "Mengikuti pelatihan, berlatih, bertanya bila perlu, lalu membantu rekan yang kesulitan",
    "Mempelajari sendiri lewat panduan penggunaan",
    "Menunggu sampai ada instruksi lebih lanjut",
    "Meminta rekan mengerjakan bagian Anda di aplikasi"
   ],
   "skor": [
    1,
    5,
    4,
    2,
    3
   ],
   "pembahasan": "Adaptasi TIK menuntut kemauan belajar aktif dan berbagi pengetahuan."
  },
  {
   "no": 91,
   "kategori": "TKP",
   "materi": "Adaptasi terhadap Perkembangan TIK",
   "tipe": "TKP",
   "teks": "Anda menerima pesan berisi tautan mencurigakan yang mengatasnamakan pimpinan dan meminta Anda segera mengisi data. Sikap Anda ....",
   "opsi": [
    "Tidak membuka tautan, memverifikasi ke pimpinan atau unit TI, lalu melaporkannya",
    "Mengisi data karena atas nama pimpinan",
    "Bertanya kepada rekan apakah mereka menerima pesan serupa",
    "Membuka tautan hanya untuk melihat isinya",
    "Tidak membuka tautan dan menghapus pesan"
   ],
   "skor": [
    5,
    1,
    3,
    2,
    4
   ],
   "pembahasan": "Pemanfaatan TIK harus bijak dan etis, termasuk waspada terhadap phishing dan melapor ke pihak berwenang."
  },
  {
   "no": 92,
   "kategori": "TKP",
   "materi": "Adaptasi terhadap Perkembangan TIK",
   "tipe": "TKP",
   "teks": "Kantor Anda mulai memakai sistem persuratan elektronik, sedangkan Anda terbiasa dengan surat kertas. Sikap Anda ....",
   "opsi": [
    "Meminta rekan mengetikkan surat Anda ke sistem",
    "Mengikuti pelatihan, memakai sistem baru dalam pekerjaan sehari-hari, dan membantu rekan yang masih kesulitan",
    "Memakai sistem baru setelah mempelajari panduannya",
    "Menolak memakai dan tetap memakai surat kertas",
    "Memakai sistem baru hanya jika diwajibkan atasan"
   ],
   "skor": [
    2,
    5,
    4,
    1,
    3
   ],
   "pembahasan": "Adaptasi terhadap TIK ditunjukkan dengan kemauan belajar, memakai, dan berbagi pengetahuan."
  },
  {
   "no": 93,
   "kategori": "TKP",
   "materi": "Adaptasi terhadap Perkembangan TIK",
   "tipe": "TKP",
   "teks": "Anda ingin menyimpan dokumen kantor berisi data pribadi warga di penyimpanan daring pribadi agar mudah diakses dari rumah. Sikap Anda ....",
   "opsi": [
    "Mengunggah beberapa berkas yang menurut Anda tidak penting",
    "Mengunggah dengan kata sandi yang kuat",
    "Tidak melakukannya, memakai penyimpanan resmi kantor yang aman, dan mengikuti kebijakan keamanan informasi",
    "Mengunggah semua berkas tanpa pengamanan",
    "Meminta izin atasan sebelum mengunggah"
   ],
   "skor": [
    2,
    3,
    5,
    1,
    4
   ],
   "pembahasan": "Pemanfaatan TIK harus mematuhi prinsip etis dan keamanan data pribadi warga."
  },
  {
   "no": 94,
   "kategori": "TKP",
   "materi": "Adaptasi terhadap Perkembangan TIK",
   "tipe": "TKP",
   "teks": "Aplikasi layanan yang Anda kelola tiba-tiba error saat banyak warga mengaksesnya. Sikap Anda ....",
   "opsi": [
    "Menunggu sampai sistem pulih sendiri",
    "Menutup layanan tanpa pemberitahuan",
    "Meminta warga datang kembali besok",
    "Menghubungi tim teknis lalu menunggu perbaikan",
    "Segera menghubungi tim teknis, menginformasikan kendala kepada warga, dan menyiapkan layanan manual sementara"
   ],
   "skor": [
    2,
    1,
    3,
    4,
    5
   ],
   "pembahasan": "Respons cepat dan alternatif layanan menjaga kepercayaan warga saat sistem bermasalah."
  },
  {
   "no": 95,
   "kategori": "TKP",
   "materi": "Adaptasi terhadap Perkembangan TIK",
   "tipe": "TKP",
   "teks": "Anda diminta membuat paparan dengan perangkat lunak presentasi baru yang belum pernah Anda pakai, dengan tenggat tiga hari. Sikap Anda ....",
   "opsi": [
    "Memakai perangkat lunak lama untuk menyelesaikan paparan tepat waktu",
    "Meminta rekan membuatkan paparan",
    "Meminta tenggat diperpanjang tanpa mencoba",
    "Mempelajari fitur dasarnya lewat tutorial, berlatih, dan bertanya kepada rekan yang mahir agar paparan selesai tepat waktu",
    "Menolak tugas"
   ],
   "skor": [
    4,
    3,
    2,
    5,
    1
   ],
   "pembahasan": "Kesediaan mempelajari teknologi baru secara mandiri menunjukkan adaptasi yang baik."
  },
  {
   "no": 96,
   "kategori": "TKP",
   "materi": "Adaptasi terhadap Perkembangan TIK",
   "tipe": "TKP",
   "teks": "Anda melihat rekan membagikan kata sandi akun kantornya kepada orang lain agar pekerjaan lebih cepat. Sikap Anda ....",
   "opsi": [
    "Membiarkan karena itu urusannya",
    "Meminta kata sandi itu juga",
    "Melaporkan langsung kepada atasan tanpa mengingatkan",
    "Mengingatkan rekan tersebut",
    "Mengingatkan rekan tentang risiko keamanan, meminta mengganti kata sandi, dan melapor kepada unit TI jika terulang"
   ],
   "skor": [
    2,
    1,
    3,
    4,
    5
   ],
   "pembahasan": "Penggunaan TIK secara etis menuntut menjaga keamanan akun dan mengingatkan pelanggaran dengan baik."
  },
  {
   "no": 97,
   "kategori": "TKP",
   "materi": "Profesionalisme",
   "tipe": "TKP",
   "teks": "Tenggat laporan besok, dan Anda menemukan kesalahan data yang Anda input kemarin. Sikap Anda ....",
   "opsi": [
    "Membiarkan karena sudah terlanjur dan tenggat mepet",
    "Memperbaiki data, memberi tahu atasan tentang koreksinya, dan menyelesaikan laporan tepat waktu",
    "Memperbaiki data dan menyelesaikan laporan tanpa memberi tahu siapa pun",
    "Menyalahkan sistem jika kesalahan ditemukan",
    "Menyelesaikan laporan dengan catatan bahwa ada kemungkinan kesalahan"
   ],
   "skor": [
    2,
    5,
    4,
    1,
    3
   ],
   "pembahasan": "Profesional bertanggung jawab atas pekerjaannya, transparan, dan tetap tepat waktu."
  },
  {
   "no": 98,
   "kategori": "TKP",
   "materi": "Profesionalisme",
   "tipe": "TKP",
   "teks": "Atasan memberi tugas di luar bidang Anda dengan tenggat yang singkat. Sikap Anda ....",
   "opsi": [
    "Mengerjakan seadanya tanpa bertanya",
    "Menolak tugas karena bukan bidang Anda",
    "Mempelajari bidangnya, berkonsultasi dengan rekan yang ahli, dan menyelesaikan tugas sesuai tenggat",
    "Menyampaikan keterbatasan kepada atasan dan meminta tugas dialihkan",
    "Menyelesaikan sebisanya lalu meminta rekan memeriksa hasilnya"
   ],
   "skor": [
    2,
    1,
    5,
    3,
    4
   ],
   "pembahasan": "Profesional berarti mau belajar, berkonsultasi, dan bertanggung jawab menyelesaikan tugas tepat waktu."
  },
  {
   "no": 99,
   "kategori": "TKP",
   "materi": "Profesionalisme",
   "tipe": "TKP",
   "teks": "Anda memimpin kegiatan dan seorang anggota tim melakukan kesalahan yang berpotensi menunda kegiatan. Sikap Anda ....",
   "opsi": [
    "Melaporkan kesalahan itu kepada atasan",
    "Memperbaiki sendiri kesalahan itu",
    "Membiarkan kesalahan itu",
    "Membantu memperbaiki kesalahan, mencari penyebabnya bersama tim, dan mengatur ulang rencana agar kegiatan tetap tepat waktu",
    "Menegur anggota itu di depan seluruh tim"
   ],
   "skor": [
    3,
    4,
    1,
    5,
    2
   ],
   "pembahasan": "Pemimpin profesional mencari solusi bersama tim dan belajar dari kesalahan tanpa mempermalukan anggota."
  },
  {
   "no": 100,
   "kategori": "TKP",
   "materi": "Profesionalisme",
   "tipe": "TKP",
   "teks": "Anda mendapat tawaran pekerjaan sampingan yang dapat mengganggu jam dinas. Sikap Anda ....",
   "opsi": [
    "Menolak atau meminta izin tertulis sesuai aturan, dan memastikan tugas utama tidak terganggu",
    "Menerima dan mengerjakannya di luar jam dinas tanpa memberi tahu atasan",
    "Menerima dan mengerjakannya sesekali saat jam kerja",
    "Menolak karena khawatir mengganggu tugas utama",
    "Menerima dan mengerjakannya sepenuhnya saat jam kerja"
   ],
   "skor": [
    5,
    3,
    2,
    4,
    1
   ],
   "pembahasan": "ASN profesional mendahulukan tugas utama dan mematuhi aturan tentang pekerjaan di luar jabatan."
  },
  {
   "no": 101,
   "kategori": "TKP",
   "materi": "Profesionalisme",
   "tipe": "TKP",
   "teks": "Atasan meminta laporan selesai hari ini, padahal jam kerja hampir habis dan data belum lengkap. Sikap Anda ....",
   "opsi": [
    "Menyerahkan laporan seadanya tanpa memeriksa",
    "Meminta rekan menyelesaikannya",
    "Berusaha melengkapi data secepatnya dan menyelesaikan laporan hari itu; bila tidak memungkinkan, menyampaikannya kepada atasan beserta usulan waktu penyelesaian",
    "Menyelesaikan laporan besok pagi tanpa memberi tahu atasan",
    "Menyelesaikan laporan dengan data yang ada dan mencatat bagian yang belum lengkap"
   ],
   "skor": [
    1,
    2,
    5,
    3,
    4
   ],
   "pembahasan": "Profesionalisme berarti bertanggung jawab pada tenggat dan berkomunikasi terbuka bila ada kendala."
  },
  {
   "no": 102,
   "kategori": "TKP",
   "materi": "Profesionalisme",
   "tipe": "TKP",
   "teks": "Atasan mengubah prioritas pekerjaan secara mendadak sehingga rencana kerja Anda berantakan. Sikap Anda ....",
   "opsi": [
    "Tetap mengikuti rencana awal",
    "Melaksanakan perubahan setelah menyampaikan keberatan secara sopan",
    "Mengeluh kepada rekan lain",
    "Melaksanakan perubahan dengan terpaksa",
    "Memahami alasan perubahan, menyusun ulang prioritas, dan melaksanakannya dengan komitmen"
   ],
   "skor": [
    2,
    4,
    1,
    3,
    5
   ],
   "pembahasan": "Profesional bersikap fleksibel dan berkomitmen pada kepentingan organisasi."
  },
  {
   "no": 103,
   "kategori": "TKP",
   "materi": "Profesionalisme",
   "tipe": "TKP",
   "teks": "Rekan kerja mengkritik hasil pekerjaan Anda yang dianggap kurang teliti. Sikap Anda ....",
   "opsi": [
    "Membalas dengan mengkritik rekan tersebut",
    "Meminta rekan menunjukkan bukti kesalahannya",
    "Mengabaikan karena merasa sudah benar",
    "Mendengarkan, memeriksa kembali pekerjaan, memperbaikinya, dan berterima kasih atas masukannya",
    "Memperbaiki pekerjaan setelah memeriksa kritik tersebut"
   ],
   "skor": [
    1,
    3,
    2,
    5,
    4
   ],
   "pembahasan": "Terbuka terhadap kritik dan memperbaiki diri adalah ciri profesionalisme."
  },
  {
   "no": 104,
   "kategori": "TKP",
   "materi": "Anti Radikalisme",
   "tipe": "TKP",
   "teks": "Rekan kerja mengajak Anda bergabung dengan kelompok yang menolak Pancasila dan menyebarkan kebencian terhadap kelompok lain. Sikap Anda ....",
   "opsi": [
    "Menolak dengan tegas, menjelaskan alasannya, dan melaporkan kepada pihak berwenang sesuai prosedur",
    "Bergabung agar hubungan kerja tetap baik",
    "Mendengarkan dulu karena penasaran",
    "Menolak halus tanpa menjelaskan alasan",
    "Menolak dengan tegas lalu menjauhi rekan tersebut"
   ],
   "skor": [
    5,
    1,
    2,
    3,
    4
   ],
   "pembahasan": "ASN menolak segala bentuk paksaan kehendak dan intoleransi serta bertindak bijak sesuai aturan."
  },
  {
   "no": 105,
   "kategori": "TKP",
   "materi": "Anti Radikalisme",
   "tipe": "TKP",
   "teks": "Di grup pesan keluarga beredar ajakan yang memecah belah kelompok tertentu dan sumber informasinya tidak jelas. Sikap Anda ....",
   "opsi": [
    "Tidak menyebarkan dan melaporkan akun penyebarnya ke platform",
    "Tidak menyebarkan, memeriksa kebenarannya lewat sumber tepercaya, lalu mengingatkan anggota grup dengan santun",
    "Membalas dengan ujaran kebencian",
    "Mengabaikannya tanpa menyebarkan",
    "Meneruskannya ke grup lain agar semua waspada"
   ],
   "skor": [
    4,
    5,
    1,
    3,
    2
   ],
   "pembahasan": "Menyaring dan mengklarifikasi informasi serta mengingatkan dengan santun mencerminkan sikap anti radikal dan toleran."
  },
  {
   "no": 106,
   "kategori": "TKP",
   "materi": "Anti Radikalisme",
   "tipe": "TKP",
   "teks": "Anda mengetahui seorang rekan sering menyebarkan konten yang menghasut kebencian terhadap pemerintah dan kelompok agama tertentu. Sikap Anda ....",
   "opsi": [
    "Mengingatkan dengan baik tentang bahayanya, dan melaporkan kepada atasan atau pihak berwenang bila ia tidak berhenti",
    "Membiarkannya karena bukan urusan Anda",
    "Melaporkan kepada atasan tanpa mengingatkan terlebih dahulu",
    "Ikut membagikan konten itu",
    "Mengingatkan rekan tersebut dengan baik"
   ],
   "skor": [
    5,
    2,
    3,
    1,
    4
   ],
   "pembahasan": "ASN menolak ujaran kebencian dan bertindak bijak: mengingatkan lebih dulu, lalu melapor bila diperlukan."
  },
  {
   "no": 107,
   "kategori": "TKP",
   "materi": "Anti Radikalisme",
   "tipe": "TKP",
   "teks": "Seorang kenalan mengajak Anda ke pengajian tertutup yang menyatakan hanya kelompoknya yang benar dan menolak dasar negara. Sikap Anda ....",
   "opsi": [
    "Menolak ajakan dengan santun",
    "Ikut bergabung",
    "Menolak ajakan dengan santun, menyampaikan sikap Anda terhadap Pancasila, dan melapor bila ada indikasi bahaya",
    "Datang sekali untuk melihat",
    "Menghindar tanpa menjawab"
   ],
   "skor": [
    4,
    1,
    5,
    2,
    3
   ],
   "pembahasan": "Menolak paham yang bertentangan dengan dasar negara dan menjaga diri dari pengaruh intoleransi adalah sikap anti radikalisme."
  },
  {
   "no": 108,
   "kategori": "TKP",
   "materi": "Anti Radikalisme",
   "tipe": "TKP",
   "teks": "Di media sosial Anda menemukan unggahan yang menyalahkan satu suku atas suatu peristiwa dan dibanjiri komentar kebencian. Sikap Anda ....",
   "opsi": [
    "Tidak ikut berkomentar dan melaporkan unggahan tersebut",
    "Tidak ikut berkomentar kebencian, melaporkan unggahan ke platform, dan membagikan informasi yang meluruskan",
    "Tidak ikut berkomentar dan meninggalkannya",
    "Ikut menulis komentar kebencian",
    "Menyukai unggahan itu"
   ],
   "skor": [
    4,
    5,
    3,
    1,
    2
   ],
   "pembahasan": "Menolak kekerasan verbal dan menyebarkan informasi yang benar menjaga persatuan."
  },
  {
   "no": 109,
   "kategori": "TKP",
   "materi": "Anti Radikalisme",
   "tipe": "TKP",
   "teks": "Pada diskusi kantor, sebagian rekan mengejek teman mereka karena pilihan politiknya berbeda. Sikap Anda ....",
   "opsi": [
    "Ikut mengejek",
    "Diam dan ikut tersenyum",
    "Mengalihkan topik pembicaraan",
    "Mengingatkan bahwa perbedaan pilihan adalah hak setiap orang, mengajak berdiskusi santun, dan menjaga netralitas sebagai ASN",
    "Menjauh dari diskusi tersebut"
   ],
   "skor": [
    1,
    2,
    4,
    5,
    3
   ],
   "pembahasan": "Menerima perbedaan ideologi dan pilihan politik serta menjaga netralitas ASN adalah wujud sikap anti radikalisme."
  },
  {
   "no": 110,
   "kategori": "TKP",
   "materi": "Anti Radikalisme",
   "tipe": "TKP",
   "teks": "Anda diminta menjadi panitia kegiatan kebersamaan lintas agama yang diselenggarakan kantor. Sikap Anda ....",
   "opsi": [
    "Menerima dan melaksanakan tugas sesuai pembagian",
    "Menerima tetapi meminta tugas yang ringan",
    "Menolak dengan alasan kesibukan",
    "Menolak dan menyindir kegiatan tersebut karena melibatkan agama lain",
    "Menerima dengan senang hati, ikut merencanakan kegiatan yang menghormati semua pihak, dan mengajak partisipasi rekan"
   ],
   "skor": [
    4,
    3,
    2,
    1,
    5
   ],
   "pembahasan": "Partisipasi aktif dalam kegiatan lintas agama menunjukkan penerimaan terhadap perbedaan."
  },
  {
   "no": 111,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua pegawai rajin. Semua yang rajin disayang atasan. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua pegawai disayang atasan",
    "Sebagian pegawai tidak disayang atasan",
    "Semua yang disayang atasan adalah pegawai",
    "Tidak ada pegawai yang rajin",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 0,
   "pembahasan": "Pegawai termasuk kelompok rajin, dan kelompok rajin termasuk yang disayang atasan, sehingga semua pegawai disayang atasan. Pilihan yang membalik arah premis tidak dapat disimpulkan."
  },
  {
   "no": 112,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua atlet sehat. Tidak ada orang sehat yang perokok berat. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Sebagian atlet perokok berat",
    "Tidak ada atlet yang perokok berat",
    "Semua perokok berat adalah atlet",
    "Semua atlet perokok berat",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 1,
   "pembahasan": "Atlet termasuk kelompok sehat, sedangkan kelompok sehat tidak beririsan dengan perokok berat. Jadi tidak ada atlet yang perokok berat."
  },
  {
   "no": 113,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua dokter berpendidikan tinggi. Sebagian pejabat adalah dokter. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua pejabat berpendidikan tinggi",
    "Sebagian pejabat berpendidikan tinggi",
    "Semua dokter adalah pejabat",
    "Tidak ada pejabat yang berpendidikan tinggi",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 1,
   "pembahasan": "Pejabat yang berstatus dokter otomatis berpendidikan tinggi. Karena hanya sebagian pejabat yang dokter, kesimpulannya juga hanya sebagian pejabat."
  },
  {
   "no": 114,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua mahasiswa rajin belajar. Sebagian orang yang rajin belajar adalah atlet. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Sebagian mahasiswa adalah atlet",
    "Sebagian atlet adalah mahasiswa",
    "Semua atlet adalah mahasiswa",
    "Tidak ada mahasiswa yang menjadi atlet",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 4,
   "pembahasan": "Atlet yang rajin belajar bisa saja berada di luar kelompok mahasiswa, sehingga hubungan antara mahasiswa dan atlet tidak pasti. Kesimpulan tidak dapat ditarik."
  },
  {
   "no": 115,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Sebagian guru adalah penulis. Sebagian penulis adalah pelukis. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Sebagian guru adalah pelukis",
    "Semua guru adalah pelukis",
    "Sebagian pelukis bukan guru",
    "Tidak ada guru yang menjadi pelukis",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 4,
   "pembahasan": "Dua premis berawalan \"sebagian\" tidak menghasilkan kesimpulan pasti, karena penulis yang guru dan penulis yang pelukis bisa jadi orang yang berbeda."
  },
  {
   "no": 116,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Jika pegawai terlambat, tunjangannya dipotong. Tunjangan Budi tidak dipotong. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Budi terlambat",
    "Budi mungkin terlambat",
    "Budi pegawai yang rajin",
    "Budi tidak terlambat",
    "Tunjangan semua pegawai dipotong"
   ],
   "kunci": 3,
   "pembahasan": "Penarikan kesimpulan modus tollens: jika p maka q, tidak q, maka tidak p. Karena tunjangan Budi tidak dipotong, Budi tidak terlambat."
  },
  {
   "no": 117,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Jika rajin belajar maka lulus ujian. Jika lulus ujian maka mendapat beasiswa. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Jika mendapat beasiswa maka rajin belajar",
    "Jika rajin belajar maka mendapat beasiswa",
    "Jika tidak lulus ujian maka rajin belajar",
    "Jika tidak rajin belajar maka tidak mendapat beasiswa",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 1,
   "pembahasan": "Silogisme hipotetis: jika p maka q dan jika q maka r, maka jika p maka r. Kebalikan dan invers dari pernyataan tidak pasti benar."
  },
  {
   "no": 118,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Jika harga naik maka permintaan turun. Permintaan turun. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Harga naik",
    "Harga turun",
    "Harga tidak naik",
    "Harga tetap",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 4,
   "pembahasan": "Terjadinya q belum tentu berarti p terjadi. Permintaan bisa turun karena sebab lain, sehingga kesimpulan tidak dapat ditarik."
  },
  {
   "no": 119,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua burung bertelur. Tidak ada hewan bertelur yang menyusui. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua burung menyusui",
    "Sebagian burung menyusui",
    "Tidak ada burung yang menyusui",
    "Semua hewan bertelur adalah burung",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 2,
   "pembahasan": "Burung termasuk kelompok hewan bertelur, sedangkan kelompok itu tidak beririsan dengan hewan menyusui. Jadi tidak ada burung yang menyusui."
  },
  {
   "no": 120,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua PNS wajib disiplin. Sebagian warga adalah PNS. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua warga wajib disiplin",
    "Sebagian warga wajib disiplin",
    "Tidak ada warga yang wajib disiplin",
    "Semua PNS adalah warga",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 1,
   "pembahasan": "Warga yang berstatus PNS pasti wajib disiplin, sehingga sebagian warga wajib disiplin."
  },
  {
   "no": 121,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Berapakah nilai x? (1) x + 5 = 12. (2) 2x = 14.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 3,
   "pembahasan": "Pernyataan (1) menghasilkan x = 7. Pernyataan (2) juga menghasilkan x = 7. Masing-masing cukup."
  },
  {
   "no": 122,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Apakah bilangan n genap? (1) n habis dibagi 2. (2) n merupakan bilangan bulat.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 0,
   "pembahasan": "Bilangan yang habis dibagi 2 merupakan bilangan genap. Pernyataan (1) saja cukup."
  },
  {
   "no": 123,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Berapakah umur Andi? (1) Andi 5 tahun lebih tua dari Budi. (2) Umur Budi 20 tahun.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 2,
   "pembahasan": "Kedua pernyataan bersama-sama menghasilkan umur Andi 25 tahun."
  },
  {
   "no": 124,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Apakah x lebih besar dari 10? (1) x = 15. (2) x > 12.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 3,
   "pembahasan": "Masing-masing pernyataan secara mandiri memastikan x lebih besar dari 10."
  },
  {
   "no": 125,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Berapakah luas persegi panjang? (1) Panjangnya 8 cm. (2) Lebarnya 5 cm.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 2,
   "pembahasan": "Luas diperoleh dari panjang dikalikan lebar, yaitu 8 × 5 = 40 cm persegi."
  },
  {
   "no": 126,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Apakah a positif? (1) a² = 25. (2) a > 0.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 1,
   "pembahasan": "Pernyataan (1) memungkinkan a = 5 atau -5. Pernyataan (2) langsung memastikan a positif."
  },
  {
   "no": 127,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Berapakah rata-rata tiga bilangan? (1) Jumlah ketiga bilangan 30. (2) Banyak bilangan tersebut 3.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 2,
   "pembahasan": "Kedua pernyataan menghasilkan rata-rata 30 dibagi 3, yaitu 10."
  },
  {
   "no": 128,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Apakah segitiga ABC sama sisi? (1) Ketiga sudutnya sama besar. (2) Salah satu sisinya 6 cm.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 0,
   "pembahasan": "Segitiga dengan ketiga sudut sama besar memiliki ketiga sisi sama panjang. Pernyataan (1) cukup."
  },
  {
   "no": 129,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Berapakah nilai y? (1) y² = 49. (2) y merupakan bilangan negatif.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 2,
   "pembahasan": "Pernyataan (1) menghasilkan y = 7 atau -7. Pernyataan (2) menentukan y negatif. Jadi y = -7."
  },
  {
   "no": 130,
   "kategori": "TIU",
   "materi": "Kecukupan Data",
   "tipe": "PG",
   "teks": "Apakah jumlah dua bilangan genap? (1) Kedua bilangan ganjil. (2) Selisih kedua bilangan genap.",
   "opsi": [
    "Pernyataan (1) saja cukup",
    "Pernyataan (2) saja cukup",
    "Kedua pernyataan bersama-sama cukup, tetapi masing-masing tidak cukup",
    "Masing-masing pernyataan sendiri-sendiri cukup",
    "Kedua pernyataan tidak cukup"
   ],
   "kunci": 0,
   "pembahasan": "Jumlah dua bilangan ganjil selalu genap. Pernyataan (1) saja cukup."
  },
  {
   "no": 131,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Urutan",
   "tipe": "PG",
   "teks": "Lima orang A, B, C, D, dan E berbaris. E berada sebelum A, A berada sebelum C, dan D berada sebelum B. Manakah pernyataan yang pasti benar?",
   "opsi": [
    "A berada sebelum B",
    "E berada sebelum C",
    "D berada sebelum A",
    "B berada sebelum C",
    "C berada sebelum E"
   ],
   "kunci": 1,
   "pembahasan": "Karena E berada sebelum A dan A berada sebelum C, maka E pasti berada sebelum C."
  },
  {
   "no": 132,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Penjadwalan",
   "tipe": "PG",
   "teks": "Empat kegiatan P, Q, R, dan S dijadwalkan masing-masing satu hari dari Senin sampai Kamis. P harus sebelum Q, Q harus sebelum R, dan S dijadwalkan pada hari Senin. Pada hari apakah Q dilaksanakan?",
   "opsi": [
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Tidak dapat ditentukan"
   ],
   "kunci": 2,
   "pembahasan": "Karena S menempati Senin, urutan P, Q, dan R adalah Selasa, Rabu, dan Kamis. Jadi Q dilaksanakan pada Rabu."
  },
  {
   "no": 133,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Peringkat",
   "tipe": "PG",
   "teks": "Dalam suatu perlombaan, N memperoleh nilai lebih tinggi daripada K. K lebih tinggi daripada L, sedangkan L lebih tinggi daripada M. Siapakah yang memperoleh peringkat pertama?",
   "opsi": [
    "K",
    "L",
    "M",
    "N",
    "Tidak dapat ditentukan"
   ],
   "kunci": 3,
   "pembahasan": "Urutan nilai adalah N, K, L, kemudian M. Dengan demikian N menempati peringkat pertama."
  },
  {
   "no": 134,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Posisi",
   "tipe": "PG",
   "teks": "Empat orang Y, W, X, dan Z duduk berjajar. Y tepat di sebelah kiri W, X tepat di sebelah kanan W, dan Z tepat di sebelah kanan X. Siapakah yang duduk paling kiri?",
   "opsi": [
    "W",
    "X",
    "Y",
    "Z",
    "Tidak dapat ditentukan"
   ],
   "kunci": 2,
   "pembahasan": "Susunan dari kiri ke kanan adalah Y, W, X, Z. Jadi Y berada paling kiri."
  },
  {
   "no": 135,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Pengelompokan",
   "tipe": "PG",
   "teks": "Sebuah tim terdiri atas tiga orang yang dipilih dari A, B, C, D, dan E. A dan B tidak boleh dipilih bersama. Jika D dipilih, C wajib dipilih. Apabila A dan D sudah dipilih, siapa orang ketiga yang harus dipilih?",
   "opsi": [
    "B",
    "C",
    "D",
    "E",
    "Tidak dapat ditentukan"
   ],
   "kunci": 1,
   "pembahasan": "Karena D dipilih, C wajib dipilih. A dan D sudah menjadi anggota tim, sehingga anggota ketiga adalah C."
  },
  {
   "no": 136,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Hubungan Urutan",
   "tipe": "PG",
   "teks": "Empat pekerjaan H, F, G, dan J harus diselesaikan dengan ketentuan H sebelum F, F sebelum G, dan G sebelum J. Pekerjaan K dilakukan setelah F. Pekerjaan manakah yang pasti dilakukan sebelum F?",
   "opsi": [
    "H",
    "K",
    "G",
    "J",
    "F"
   ],
   "kunci": 0,
   "pembahasan": "Ketentuan secara langsung menyatakan H harus dilakukan sebelum F. K justru dilakukan setelah F."
  },
  {
   "no": 137,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Peringkat",
   "tipe": "PG",
   "teks": "Nilai T lebih tinggi daripada V. Nilai V lebih tinggi daripada R. Nilai R lebih tinggi daripada S, dan S lebih tinggi daripada U. Siapakah yang berada pada peringkat kedua?",
   "opsi": [
    "T",
    "V",
    "R",
    "S",
    "U"
   ],
   "kunci": 1,
   "pembahasan": "Urutan peringkat adalah T, V, R, S, dan U. Dengan demikian V berada pada peringkat kedua."
  },
  {
   "no": 138,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Penjadwalan",
   "tipe": "PG",
   "teks": "Tiga kegiatan A, B, dan C dilaksanakan pada pagi, siang, dan malam, masing-masing satu kegiatan. C dilaksanakan sebelum A, sedangkan A dilaksanakan sebelum B. Kegiatan apakah yang dilaksanakan malam hari?",
   "opsi": [
    "A",
    "B",
    "C",
    "A dan B",
    "Tidak dapat ditentukan"
   ],
   "kunci": 1,
   "pembahasan": "Urutannya adalah C pada pagi hari, A pada siang hari, dan B pada malam hari."
  },
  {
   "no": 139,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Susunan",
   "tipe": "PG",
   "teks": "Empat buku W, X, Y, dan Z disusun berjajar pada rak. Z berada sebelum W, W berada sebelum X, dan X berada sebelum Y. Buku manakah yang berada paling kanan?",
   "opsi": [
    "W",
    "X",
    "Z",
    "Y",
    "Tidak dapat ditentukan"
   ],
   "kunci": 3,
   "pembahasan": "Urutan buku adalah Z, W, X, dan Y. Jadi Y berada paling kanan."
  },
  {
   "no": 140,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Urutan Kegiatan",
   "tipe": "PG",
   "teks": "Lima pekerjaan M, N, O, P, dan Q memiliki ketentuan: M sebelum N, O sebelum N, N sebelum P, dan P sebelum Q. Pekerjaan manakah yang pasti dilakukan tepat sebelum Q?",
   "opsi": [
    "M",
    "N",
    "O",
    "P",
    "Q"
   ],
   "kunci": 3,
   "pembahasan": "Ketentuan menyatakan P harus dilakukan sebelum Q. Karena yang ditanyakan adalah pekerjaan tepat sebelum Q dalam urutan lima pekerjaan tersebut, P menjadi pekerjaan terakhir sebelum Q."
  },
  {
   "no": 141,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Dokter : Pasien memiliki hubungan yang sama dengan ....",
   "opsi": [
    "Petani : Sawah",
    "Guru : Murid",
    "Nelayan : Laut",
    "Sopir : Jalan",
    "Koki : Dapur"
   ],
   "kunci": 1,
   "pembahasan": "Dokter memberikan pelayanan kepada pasien, sebagaimana guru memberikan pengajaran kepada murid."
  },
  {
   "no": 142,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Termometer : Suhu memiliki hubungan yang sama dengan ....",
   "opsi": [
    "Jam : Waktu",
    "Timbangan : Panjang",
    "Kompas : Cahaya",
    "Speedometer : Kecepatan",
    "Barometer : Berat"
   ],
   "kunci": 3,
   "pembahasan": "Termometer digunakan untuk mengukur suhu, sedangkan speedometer digunakan untuk mengukur kecepatan."
  },
  {
   "no": 143,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Akar : Pohon memiliki hubungan yang sama dengan ....",
   "opsi": [
    "Fondasi : Bangunan",
    "Atap : Genteng",
    "Daun : Bunga",
    "Pintu : Rumah",
    "Roda : Jalan"
   ],
   "kunci": 0,
   "pembahasan": "Akar menopang pohon, sebagaimana fondasi menopang bangunan."
  },
  {
   "no": 144,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Api : Panas memiliki hubungan yang sama dengan ....",
   "opsi": [
    "Batu : Keras",
    "Matahari : Bulan",
    "Es : Dingin",
    "Air : Mengalir",
    "Angin : Bertiup"
   ],
   "kunci": 2,
   "pembahasan": "Panas merupakan sifat khas api, sedangkan dingin merupakan sifat khas es."
  },
  {
   "no": 145,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Penulis : Novel memiliki hubungan yang sama dengan ....",
   "opsi": [
    "Dokter : Rumah sakit",
    "Petani : Padi",
    "Penyanyi : Mikrofon",
    "Pembaca : Buku",
    "Pelukis : Lukisan"
   ],
   "kunci": 4,
   "pembahasan": "Penulis menghasilkan novel, sebagaimana pelukis menghasilkan lukisan."
  },
  {
   "no": 146,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Benih : Tanaman memiliki hubungan yang sama dengan ....",
   "opsi": [
    "Tanah : Kebun",
    "Telur : Anak ayam",
    "Daun : Ranting",
    "Air : Sungai",
    "Pupuk : Tanah"
   ],
   "kunci": 1,
   "pembahasan": "Benih dapat berkembang menjadi tanaman, sebagaimana telur dapat berkembang menjadi anak ayam."
  },
  {
   "no": 147,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Kilometer digunakan untuk mengukur jarak, sebagaimana kilogram digunakan untuk mengukur ....",
   "opsi": [
    "Suhu",
    "Waktu",
    "Kecepatan",
    "Massa",
    "Volume"
   ],
   "kunci": 3,
   "pembahasan": "Kilometer merupakan satuan jarak, sedangkan kilogram merupakan satuan massa."
  },
  {
   "no": 148,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Nahkoda : Kapal memiliki hubungan yang sama dengan ....",
   "opsi": [
    "Pilot : Pesawat",
    "Masinis : Stasiun",
    "Petani : Sawah",
    "Dokter : Obat",
    "Penumpang : Terminal"
   ],
   "kunci": 0,
   "pembahasan": "Nahkoda bertugas mengemudikan kapal, sebagaimana pilot bertugas menerbangkan pesawat."
  },
  {
   "no": 149,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Perpustakaan : Buku memiliki hubungan yang sama dengan ....",
   "opsi": [
    "Sekolah : Guru",
    "Rumah : Keluarga",
    "Pasar : Pedagang",
    "Kantor : Pegawai",
    "Museum : Benda bersejarah"
   ],
   "kunci": 4,
   "pembahasan": "Perpustakaan merupakan tempat penyimpanan dan koleksi buku, sedangkan museum merupakan tempat penyimpanan dan koleksi benda bersejarah."
  },
  {
   "no": 150,
   "kategori": "TIU",
   "materi": "Analogi dan Perbandingan",
   "tipe": "PG",
   "teks": "Haus : Minum memiliki hubungan yang sama dengan ....",
   "opsi": [
    "Mengantuk : Bangun",
    "Lelah : Bekerja",
    "Lapar : Makan",
    "Sedih : Menangis",
    "Panas : Berlari"
   ],
   "kunci": 2,
   "pembahasan": "Minum merupakan tindakan untuk mengatasi rasa haus, sebagaimana makan merupakan tindakan untuk mengatasi rasa lapar."
  },
  {
   "no": 151,
   "kategori": "TIU",
   "materi": "Aritmetika - Perbandingan",
   "tipe": "PG",
   "teks": "Perbandingan uang Andi dan Budi adalah 3 : 5. Jika jumlah uang mereka Rp640.000, berapakah uang Andi?",
   "opsi": [
    "Rp180.000",
    "Rp200.000",
    "Rp220.000",
    "Rp240.000",
    "Rp260.000"
   ],
   "kunci": 3,
   "pembahasan": "Jumlah bagian 8. Satu bagian Rp80.000. Uang Andi = 3 × Rp80.000 = Rp240.000."
  },
  {
   "no": 152,
   "kategori": "TIU",
   "materi": "Aritmetika - Persentase",
   "tipe": "PG",
   "teks": "Harga barang Rp250.000 mendapat diskon 20%, kemudian diskon tambahan 10% dari harga setelah diskon pertama. Berapa harga akhirnya?",
   "opsi": [
    "Rp175.000",
    "Rp180.000",
    "Rp185.000",
    "Rp190.000",
    "Rp200.000"
   ],
   "kunci": 1,
   "pembahasan": "Setelah diskon pertama: Rp200.000. Setelah diskon kedua: 90% × Rp200.000 = Rp180.000."
  },
  {
   "no": 153,
   "kategori": "TIU",
   "materi": "Aritmetika - Kecepatan",
   "tipe": "PG",
   "teks": "Kendaraan menempuh jarak 180 km selama 3 jam dengan kecepatan tetap. Berapakah kecepatannya?",
   "opsi": [
    "45 km/jam",
    "50 km/jam",
    "55 km/jam",
    "60 km/jam",
    "65 km/jam"
   ],
   "kunci": 3,
   "pembahasan": "Kecepatan = 180 ÷ 3 = 60 km/jam."
  },
  {
   "no": 154,
   "kategori": "TIU",
   "materi": "Aritmetika - Rata-rata",
   "tipe": "PG",
   "teks": "Rata-rata lima peserta adalah 17. Empat nilai adalah 12, 15, 18, dan 20. Berapakah nilai kelima?",
   "opsi": [
    "18",
    "19",
    "20",
    "21",
    "22"
   ],
   "kunci": 2,
   "pembahasan": "Jumlah nilai = 5 × 17 = 85. Nilai kelima = 85 - 65 = 20."
  },
  {
   "no": 155,
   "kategori": "TIU",
   "materi": "Aritmetika - Produktivitas",
   "tipe": "PG",
   "teks": "Delapan pekerja menyelesaikan pekerjaan dalam 15 hari. Jika kemampuan sama, berapa hari diperlukan 12 pekerja?",
   "opsi": [
    "8 hari",
    "9 hari",
    "10 hari",
    "11 hari",
    "12 hari"
   ],
   "kunci": 2,
   "pembahasan": "Total pekerjaan = 8 × 15 = 120 hari-orang. Waktu = 120 ÷ 12 = 10 hari."
  },
  {
   "no": 156,
   "kategori": "TIU",
   "materi": "Aritmetika - Pecahan",
   "tipe": "PG",
   "teks": "Berapakah hasil dari 3/4 × 160 ditambah 20% × 100?",
   "opsi": [
    "120",
    "130",
    "140",
    "150",
    "160"
   ],
   "kunci": 2,
   "pembahasan": "3/4 × 160 = 120 dan 20% × 100 = 20. Jumlahnya 140."
  },
  {
   "no": 157,
   "kategori": "TIU",
   "materi": "Aritmetika - Perbandingan Umur",
   "tipe": "PG",
   "teks": "Perbandingan umur kakak dan adik adalah 7 : 4. Selisih umur mereka 15 tahun. Berapa umur adik?",
   "opsi": [
    "15 tahun",
    "18 tahun",
    "20 tahun",
    "21 tahun",
    "24 tahun"
   ],
   "kunci": 2,
   "pembahasan": "Selisih bagian 3 = 15 tahun. Satu bagian 5 tahun. Umur adik = 4 × 5 = 20 tahun."
  },
  {
   "no": 158,
   "kategori": "TIU",
   "materi": "Aritmetika - Persentase",
   "tipe": "PG",
   "teks": "Harga barang setelah naik 25% menjadi Rp200.000. Berapakah harga sebelum kenaikan?",
   "opsi": [
    "Rp140.000",
    "Rp150.000",
    "Rp160.000",
    "Rp170.000",
    "Rp180.000"
   ],
   "kunci": 2,
   "pembahasan": "Harga akhir 125% dari harga awal. Harga awal = Rp200.000 ÷ 1,25 = Rp160.000."
  },
  {
   "no": 159,
   "kategori": "TIU",
   "materi": "Aritmetika - Perbandingan Campuran",
   "tipe": "PG",
   "teks": "Perbandingan sirup dan air adalah 2 : 3. Jika jumlah minuman 40 liter, berapa liter sirup?",
   "opsi": [
    "12 liter",
    "14 liter",
    "16 liter",
    "18 liter",
    "20 liter"
   ],
   "kunci": 2,
   "pembahasan": "Jumlah bagian 5. Satu bagian 8 liter. Sirup = 2 × 8 = 16 liter."
  },
  {
   "no": 160,
   "kategori": "TIU",
   "materi": "Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Diketahui x = 3/5 dari 100 dan y = 40% dari 150. Hubungan yang benar adalah ....",
   "opsi": [
    "x lebih besar daripada y",
    "x lebih kecil daripada y",
    "x sama dengan y",
    "x dua kali y",
    "Hubungan tidak dapat ditentukan"
   ],
   "kunci": 2,
   "pembahasan": "x = 60 dan y = 60. Jadi x sama dengan y."
  },
  {
   "no": 161,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nP = 25% dari 80\nQ = 3/5 dari 35\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 1,
   "pembahasan": "P = 25% x 80 = 20. Q = 3/5 x 35 = 21. Karena 20 < 21, maka P < Q."
  },
  {
   "no": 162,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nP = 0,75\nQ = 3/4\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 2,
   "pembahasan": "3/4 = 3 : 4 = 0,75. Kedua nilai sama, maka P = Q."
  },
  {
   "no": 163,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nP = 15% dari 200\nQ = 20% dari 120\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 0,
   "pembahasan": "P = 15% x 200 = 30. Q = 20% x 120 = 24. Karena 30 > 24, maka P > Q."
  },
  {
   "no": 164,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nP = 2⁵\nQ = 5²\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 0,
   "pembahasan": "P = 2⁵ = 32. Q = 5² = 25. Karena 32 > 25, maka P > Q. Hati-hati, bilangan pokok dan pangkat jangan tertukar."
  },
  {
   "no": 165,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nP = √144 + √81\nQ = √(144 + 81)\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 0,
   "pembahasan": "P = 12 + 9 = 21. Q = √225 = 15. Karena 21 > 15, maka P > Q. Akar dari jumlah tidak sama dengan jumlah akar."
  },
  {
   "no": 166,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nx adalah bilangan real.\nP = x²\nQ = x\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 4,
   "pembahasan": "Jika x = 2, maka P = 4 dan Q = 2, jadi P > Q. Jika x = 0,5, maka P = 0,25 dan Q = 0,5, jadi P < Q. Hasilnya berubah-ubah, maka hubungan tidak dapat ditentukan."
  },
  {
   "no": 167,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nP = 3/8\nQ = 5/12\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 1,
   "pembahasan": "Samakan penyebut dengan KPK 24. P = 9/24 dan Q = 10/24. Karena 9/24 < 10/24, maka P < Q."
  },
  {
   "no": 168,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nBaju seharga Rp80.000 diskon 20%. Celana seharga Rp64.000 tanpa diskon.\nP = Harga baju setelah diskon\nQ = Harga celana\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 2,
   "pembahasan": "Harga baju = 80.000 x 80% = Rp64.000. Harga celana juga Rp64.000. Maka P = Q."
  },
  {
   "no": 169,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\na + b = 10 dan a > b > 0.\nP = a\nQ = 5\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 0,
   "pembahasan": "Jika a = b, maka a = 5. Karena a > b, a harus lebih dari 5. Maka P > Q."
  },
  {
   "no": 170,
   "kategori": "TIU",
   "materi": "Numerik - Perbandingan Kuantitatif",
   "tipe": "PG",
   "teks": "Perhatikan dua besaran berikut.\nx adalah bilangan positif.\nP = x + 1/x\nQ = 2\nHubungan antara P dan Q yang benar adalah ....",
   "opsi": [
    "P > Q",
    "P < Q",
    "P = Q",
    "P = 2Q",
    "Hubungan P dan Q tidak dapat ditentukan"
   ],
   "kunci": 4,
   "pembahasan": "Jika x = 1, maka P = 2, jadi P = Q. Jika x = 2, maka P = 2,5, jadi P > Q. Hasilnya berubah-ubah, maka hubungan tidak dapat ditentukan."
  },
  {
   "no": 171,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua pegawai rajin. Semua yang rajin disiplin. Semua yang disiplin mendapat penghargaan. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua pegawai mendapat penghargaan",
    "Semua yang mendapat penghargaan adalah pegawai",
    "Sebagian pegawai tidak disiplin",
    "Tidak ada pegawai yang rajin",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 0,
   "pembahasan": "Rangkai berurutan: pegawai rajin, rajin disiplin, disiplin dapat penghargaan. Jadi semua pegawai mendapat penghargaan. Pilihan B membalik arah, itu salah."
  },
  {
   "no": 172,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua guru adalah sarjana. Semua sarjana berpendidikan. Tidak ada orang berpendidikan yang buta huruf. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua guru buta huruf",
    "Sebagian guru buta huruf",
    "Tidak ada guru yang buta huruf",
    "Semua orang buta huruf adalah guru",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 2,
   "pembahasan": "Guru sarjana, sarjana berpendidikan, jadi semua guru berpendidikan. Karena tidak ada yang berpendidikan buta huruf, tidak ada guru yang buta huruf."
  },
  {
   "no": 173,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua dokter adalah sarjana. Semua sarjana berpendidikan tinggi. Sebagian pejabat adalah dokter. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua pejabat berpendidikan tinggi",
    "Sebagian pejabat berpendidikan tinggi",
    "Semua sarjana adalah dokter",
    "Tidak ada pejabat yang berpendidikan tinggi",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 1,
   "pembahasan": "Dokter sarjana, sarjana berpendidikan tinggi, jadi dokter berpendidikan tinggi. Sebagian pejabat adalah dokter, maka sebagian pejabat berpendidikan tinggi. Hanya sebagian, bukan semua."
  },
  {
   "no": 174,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Sebagian guru adalah penulis. Semua penulis suka membaca buku. Semua yang suka membaca buku berwawasan luas. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua guru berwawasan luas",
    "Semua yang berwawasan luas adalah guru",
    "Tidak ada guru yang berwawasan luas",
    "Sebagian guru berwawasan luas",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 3,
   "pembahasan": "Penulis suka membaca buku, pembaca buku berwawasan luas, jadi semua penulis berwawasan luas. Karena sebagian guru adalah penulis, sebagian guru berwawasan luas."
  },
  {
   "no": 175,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua pegawai magang adalah peserta pelatihan. Sebagian relawan adalah pegawai magang. Tidak ada peserta pelatihan yang menerima uang lembur. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Sebagian relawan tidak menerima uang lembur",
    "Semua relawan menerima uang lembur",
    "Semua peserta pelatihan adalah relawan",
    "Tidak ada relawan yang menjadi peserta pelatihan",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 0,
   "pembahasan": "Pegawai magang masuk kelompok peserta pelatihan, yang tidak menerima lembur. Relawan yang magang berarti tidak menerima lembur, maka sebagian relawan tidak menerima uang lembur."
  },
  {
   "no": 176,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua dosen berpendidikan S2. Tidak ada orang berpendidikan S2 yang berpendidikan terakhir SMA. Semua penjaga warung di desa itu berpendidikan terakhir SMA. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Semua dosen adalah penjaga warung",
    "Sebagian dosen adalah penjaga warung",
    "Tidak ada dosen yang menjadi penjaga warung",
    "Semua penjaga warung berpendidikan S2",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 2,
   "pembahasan": "Dosen berpendidikan S2, kelompok S2 terpisah dari lulusan SMA, dan penjaga warung termasuk lulusan SMA. Maka dosen dan penjaga warung tidak bersinggungan."
  },
  {
   "no": 177,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Semua mahasiswa adalah peserta seminar. Semua peserta seminar mendapat sertifikat. Sebagian karyawan mendapat sertifikat. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Sebagian karyawan adalah mahasiswa",
    "Semua karyawan mendapat sertifikat",
    "Sebagian mahasiswa adalah karyawan",
    "Tidak ada karyawan yang mengikuti seminar",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 4,
   "pembahasan": "Jebakan! Mahasiswa pasti dapat sertifikat, tetapi karyawan yang dapat sertifikat belum tentu mahasiswa. Hubungan karyawan dengan mahasiswa tidak pasti."
  },
  {
   "no": 178,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Jika hujan turun maka sungai meluap. Jika sungai meluap maka jalan tergenang. Jika jalan tergenang maka lalu lintas macet. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Jika lalu lintas macet maka hujan turun",
    "Jika hujan turun maka lalu lintas macet",
    "Jika jalan tidak tergenang maka sungai meluap",
    "Jika hujan tidak turun maka lalu lintas tidak macet",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 1,
   "pembahasan": "Rangkai jika maka berurutan: hujan, sungai meluap, jalan tergenang, macet. Jadi jika hujan turun maka lalu lintas macet. Kebalikan dan invers tidak pasti benar."
  },
  {
   "no": 179,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Jika Andi rajin belajar maka nilainya bagus. Jika nilai Andi bagus maka ia lulus seleksi. Andi tidak lulus seleksi. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Andi rajin belajar",
    "Andi rajin belajar tetapi nilainya buruk",
    "Andi nilainya bagus tetapi tidak rajin belajar",
    "Andi tidak rajin belajar",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 3,
   "pembahasan": "Rangkai: rajin belajar maka lulus seleksi. Andi tidak lulus, jadi dengan kontraposisi, Andi tidak rajin belajar."
  },
  {
   "no": 180,
   "kategori": "TIU",
   "materi": "Verbal - Silogisme",
   "tipe": "PG",
   "teks": "Jika Rina lembur maka laporan selesai. Jika laporan selesai maka atasan puas. Atasan puas. Kesimpulan yang tepat adalah ....",
   "opsi": [
    "Rina lembur",
    "Rina tidak lembur",
    "Laporan sudah selesai",
    "Laporan belum selesai",
    "Tidak dapat disimpulkan"
   ],
   "kunci": 4,
   "pembahasan": "Jebakan! Atasan puas belum tentu karena Rina lembur, bisa karena sebab lain. Jadi tidak dapat disimpulkan."
  },
  {
   "no": 181,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Urutan",
   "tipe": "PG",
   "teks": "Lima pegawai (Ani, Bayu, Cindy, Doni, Eka) berdiri antre satu baris.\nAni berdiri di depan Bayu.\nCindy berdiri tepat di belakang Doni.\nEka berdiri paling belakang.\nBayu berdiri di depan Doni.\nSiapa yang berdiri di urutan ketiga dari depan?",
   "opsi": [
    "Ani",
    "Bayu",
    "Cindy",
    "Doni",
    "Eka"
   ],
   "kunci": 3,
   "pembahasan": "Eka paling belakang, urutan kelima. Ani di depan Bayu, Bayu di depan Doni, dan Cindy tepat di belakang Doni. Jadi urutannya Ani, Bayu, Doni, Cindy, Eka. Urutan ketiga adalah Doni."
  },
  {
   "no": 182,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Penjadwalan",
   "tipe": "PG",
   "teks": "Lima kegiatan (rapat, pelatihan, audit, survei, laporan) dijadwalkan Senin sampai Jumat, satu kegiatan per hari.\nRapat pada hari Senin.\nPelatihan pada hari terakhir.\nLaporan tidak pada hari Rabu maupun Kamis.\nSurvei tepat sehari setelah audit.\nSurvei dilaksanakan pada hari ....",
   "opsi": [
    "Senin",
    "Selasa",
    "Rabu",
    "Kamis",
    "Jumat"
   ],
   "kunci": 3,
   "pembahasan": "Rapat Senin dan pelatihan Jumat. Laporan bukan Rabu atau Kamis, maka laporan Selasa. Tersisa Rabu dan Kamis untuk audit dan survei. Survei sehari setelah audit, jadi audit Rabu dan survei Kamis."
  },
  {
   "no": 183,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Pengelompokan",
   "tipe": "PG",
   "teks": "Dari enam pegawai (Ratih, Sinta, Tono, Umar, Vina, Wati) akan dipilih tiga orang untuk tim.\nJika Ratih dipilih, maka Sinta harus dipilih.\nTono dan Umar tidak boleh dipilih bersamaan.\nVina hanya boleh dipilih jika Tono dipilih.\nSusunan tim yang memenuhi semua syarat adalah ....",
   "opsi": [
    "Ratih, Tono, Umar",
    "Ratih, Umar, Wati",
    "Sinta, Tono, Vina",
    "Sinta, Umar, Vina",
    "Tono, Umar, Wati"
   ],
   "kunci": 2,
   "pembahasan": "Uji tiap pilihan. A dan E memuat Tono bersama Umar. B memuat Ratih tanpa Sinta. D memuat Vina tanpa Tono. Hanya C yang memenuhi semua syarat."
  },
  {
   "no": 184,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Posisi",
   "tipe": "PG",
   "teks": "Lima divisi (P, Q, R, S, T) menempati lantai 1 sampai 5, satu divisi per lantai.\nT di lantai 1.\nQ tepat di atas T.\nR tepat di atas S.\nP berada di lantai lebih rendah daripada R.\nDivisi yang menempati lantai paling atas adalah ....",
   "opsi": [
    "P",
    "Q",
    "R",
    "S",
    "T"
   ],
   "kunci": 2,
   "pembahasan": "T lantai 1 dan Q lantai 2. Sisa lantai 3, 4, 5 untuk P, R, S. R tepat di atas S, dan P lebih rendah dari R. Maka P lantai 3, S lantai 4, R lantai 5. Yang paling atas adalah R."
  },
  {
   "no": 185,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Pengelompokan",
   "tipe": "PG",
   "teks": "Enam pegawai (Andi, Budi, Citra, Dedi, Eko, Fani) dibagi ke Ruang 1 dan Ruang 2, masing-masing tiga orang.\nAndi di Ruang 1, tetapi tidak satu ruang dengan Budi.\nCitra dan Dedi satu ruang.\nEko tidak satu ruang dengan Citra.\nFani tidak satu ruang dengan Budi.\nPegawai yang berada di Ruang 1 adalah ....",
   "opsi": [
    "Andi, Budi, Citra",
    "Andi, Citra, Dedi",
    "Andi, Eko, Fani",
    "Andi, Dedi, Eko",
    "Andi, Budi, Fani"
   ],
   "kunci": 2,
   "pembahasan": "Budi pasti di Ruang 2. Jika Citra dan Dedi di Ruang 1, maka Ruang 2 berisi Budi, Eko, Fani. Itu melanggar syarat Fani. Maka Citra dan Dedi di Ruang 2 bersama Budi. Ruang 1 berisi Andi, Eko, Fani."
  },
  {
   "no": 186,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Peringkat",
   "tipe": "PG",
   "teks": "Lima anak (Ayu, Bela, Citra, Dian, Eni) memiliki usia berbeda.\nAyu lebih tua daripada Bela.\nCitra lebih muda daripada Bela.\nDian lebih tua daripada Ayu.\nEni lebih muda daripada Citra.\nAnak yang usianya tepat di tengah adalah ....",
   "opsi": [
    "Ayu",
    "Bela",
    "Citra",
    "Dian",
    "Eni"
   ],
   "kunci": 1,
   "pembahasan": "Susun dari tertua: Dian, Ayu, Bela, Citra, Eni. Urutan ketiga dari lima adalah Bela, jadi Bela berada tepat di tengah."
  },
  {
   "no": 187,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Penjadwalan",
   "tipe": "PG",
   "teks": "Empat pegawai (Rani, Sari, Tono, Umar) piket satu orang per hari, Senin sampai Kamis.\nRani tidak piket hari Senin.\nSari piket sebelum Tono.\nUmar piket hari Selasa.\nRani piket tepat sehari setelah Tono.\nSiapa yang piket hari Kamis?",
   "opsi": [
    "Rani",
    "Sari",
    "Tono",
    "Umar",
    "Tidak dapat ditentukan"
   ],
   "kunci": 0,
   "pembahasan": "Umar hari Selasa. Senin tidak boleh Rani, dan tidak boleh Tono karena Sari harus sebelum Tono. Maka Senin adalah Sari. Rabu Tono dan Kamis Rani, karena Rani tepat setelah Tono."
  },
  {
   "no": 188,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Susunan",
   "tipe": "PG",
   "teks": "Lima keluarga (K, L, M, N, O) tinggal di rumah nomor 1 sampai 5 dari kiri ke kanan.\nO tinggal di rumah nomor 5.\nN tinggal tepat di sebelah kiri M.\nL tinggal di sebelah kiri M, dan K di sebelah kiri L (tidak harus berdampingan).\nPernyataan yang benar adalah ....",
   "opsi": [
    "K tinggal di rumah nomor 2",
    "L tinggal tepat di sebelah kiri N",
    "M tinggal di rumah nomor 3",
    "N tinggal di rumah nomor 4",
    "K tinggal tepat di sebelah kiri M"
   ],
   "kunci": 1,
   "pembahasan": "O nomor 5. K dan L ada sebelum M, dan N tepat sebelum M. Urutan satu sampai lima adalah K, L, N, M, O. Maka L tepat di sebelah kiri N, itu pilihan B."
  },
  {
   "no": 189,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Pengelompokan",
   "tipe": "PG",
   "teks": "Ana, Bima, Cici, dan Dedi berprofesi berbeda: dokter, guru, jaksa, dan perawat.\nAna bukan dokter dan bukan guru.\nBima bukan jaksa dan bukan perawat.\nCici bukan dokter dan bukan jaksa.\nDedi bukan guru dan bukan perawat.\nPerawat itu bukan Cici.\nSiapa yang berprofesi sebagai jaksa?",
   "opsi": [
    "Ana",
    "Bima",
    "Cici",
    "Dedi",
    "Tidak dapat ditentukan"
   ],
   "kunci": 3,
   "pembahasan": "Cici bukan dokter, jaksa, dan perawat, maka Cici guru. Bima bukan jaksa atau perawat, guru sudah terpakai, maka Bima dokter. Dedi bukan guru atau perawat, dokter sudah terpakai, maka Dedi jaksa. Ana perawat."
  },
  {
   "no": 190,
   "kategori": "TIU",
   "materi": "Penalaran Analitis - Pengelompokan",
   "tipe": "PG",
   "teks": "Dari enam orang (Gita, Hadi, Intan, Joko, Kiki, Lina) dipilih tiga orang untuk tim tugas.\nGita dan Hadi harus dipilih bersama, atau keduanya tidak dipilih.\nIntan tidak boleh bersama Joko.\nKiki tidak boleh bersama Lina.\nLina terpilih.\nDua anggota lain dalam tim adalah ....",
   "opsi": [
    "Gita dan Intan",
    "Gita dan Hadi",
    "Hadi dan Joko",
    "Intan dan Joko",
    "Intan dan Kiki"
   ],
   "kunci": 1,
   "pembahasan": "Lina terpilih, maka Kiki tidak. Intan dan Joko tidak boleh bersama, dan Gita atau Hadi tidak boleh sendirian. Jika Lina ditemani Intan atau Joko saja, ada satu kursi yang tidak memenuhi syarat. Satu-satunya pilihan: Gita dan Hadi."
  },
  {
   "no": 191,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 3, 7, 11, 15, 19, ... adalah ....",
   "opsi": [
    "22",
    "23",
    "24",
    "25",
    "27"
   ],
   "kunci": 1,
   "pembahasan": "Selisih antar suku selalu 4, yaitu deret aritmetika. Suku berikutnya: 19 ditambah 4 sama dengan 23."
  },
  {
   "no": 192,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 2, 6, 18, 54, ... adalah ....",
   "opsi": [
    "108",
    "144",
    "150",
    "162",
    "216"
   ],
   "kunci": 3,
   "pembahasan": "Setiap suku dikali 3, yaitu deret geometri. Setelah 54, suku berikutnya 54 dikali 3 sama dengan 162."
  },
  {
   "no": 193,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 1, 2, 4, 7, 11, 16, ... adalah ....",
   "opsi": [
    "20",
    "21",
    "22",
    "23",
    "24"
   ],
   "kunci": 2,
   "pembahasan": "Selisih antar suku naik satu demi satu: 1, 2, 3, 4, 5, lalu 6. Suku berikutnya 16 ditambah 6 sama dengan 22."
  },
  {
   "no": 194,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 1, 4, 9, 16, 25, ... adalah ....",
   "opsi": [
    "36",
    "37",
    "40",
    "42",
    "49"
   ],
   "kunci": 0,
   "pembahasan": "Ini bilangan kuadrat: 1 kuadrat, 2 kuadrat, 3 kuadrat, 4 kuadrat, 5 kuadrat. Berikutnya 6 kuadrat sama dengan 36."
  },
  {
   "no": 195,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 1, 1, 2, 3, 5, 8, 13, ... adalah ....",
   "opsi": [
    "20",
    "21",
    "22",
    "26",
    "34"
   ],
   "kunci": 1,
   "pembahasan": "Ini deret Fibonacci: tiap suku adalah jumlah dua suku sebelumnya. 8 ditambah 13 sama dengan 21."
  },
  {
   "no": 196,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 2, 5, 4, 8, 6, 11, 8, ... adalah ....",
   "opsi": [
    "10",
    "11",
    "12",
    "13",
    "14"
   ],
   "kunci": 4,
   "pembahasan": "Pisahkan suku ganjil dan genap. Posisi ganjil: 2, 4, 6, 8, bertambah dua. Posisi genap: 5, 8, 11, bertambah tiga, jadi suku berikutnya 14."
  },
  {
   "no": 197,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 2, 3, 5, 7, 11, 13, 17, ... adalah ....",
   "opsi": [
    "18",
    "19",
    "20",
    "21",
    "23"
   ],
   "kunci": 1,
   "pembahasan": "Ini bilangan prima berurutan: 2, 3, 5, 7, 11, 13, 17. Bilangan prima berikutnya adalah 19."
  },
  {
   "no": 198,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 1, 8, 27, 64, 125, ... adalah ....",
   "opsi": [
    "150",
    "196",
    "216",
    "225",
    "343"
   ],
   "kunci": 2,
   "pembahasan": "Ini bilangan kubik: 1, 2, 3, 4, 5 dipangkatkan tiga. Berikutnya 6 pangkat tiga sama dengan 216."
  },
  {
   "no": 199,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 5, 10, 9, 18, 17, 34, ... adalah ....",
   "opsi": [
    "30",
    "32",
    "33",
    "35",
    "36"
   ],
   "kunci": 2,
   "pembahasan": "Polanya dikali 2 lalu dikurangi 1, bergantian. 5 jadi 10, jadi 9, jadi 18, jadi 17, jadi 34, lalu dikurangi 1 menjadi 33."
  },
  {
   "no": 200,
   "kategori": "TIU",
   "materi": "Numerik - Deret Angka",
   "tipe": "PG",
   "teks": "Lanjutan deret 1, 3, 7, 15, 31, ... adalah ....",
   "opsi": [
    "47",
    "55",
    "62",
    "63",
    "64"
   ],
   "kunci": 3,
   "pembahasan": "Setiap suku dikali 2 lalu ditambah 1. 31 dikali 2 sama dengan 62, ditambah 1 sama dengan 63."
  },
  {
   "no": 201,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,20 76,65 24,65' fill='#2563eb'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='80,50 35,76 35,24' fill='#2563eb'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,80 24,35 76,35' fill='#2563eb'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='80,50 35,76 35,24' fill='#16a34a'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,80 24,35 76,35' fill='#16a34a'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='20,50 65,24 65,76' fill='#16a34a'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,80 24,35 76,35' fill='#ea580c'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='20,50 65,24 65,76' fill='#ea580c'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,20 76,65 24,65' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,80 24,35 76,35' fill='#ea580c'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,20 76,65 24,65' fill='#ea580c'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='20,50 65,24 65,76' fill='#ea580c'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='80,50 35,76 35,24' fill='#ea580c'/></svg>"
   ],
   "kunci": 2,
   "pembahasan": "Pada setiap kolom, segitiga berputar sembilan puluh derajat searah jarum jam. Baris ketiga dimulai dari segitiga menghadap bawah, lalu menghadap kiri, sehingga berikutnya menghadap atas. Warna segitiga sama dalam satu baris, yaitu jingga. Jadi jawabannya segitiga jingga menghadap atas."
  },
  {
   "no": 202,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='21' fill='#2563eb'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='29' cy='50' r='15' fill='#2563eb'/><circle cx='71' cy='50' r='15' fill='#2563eb'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='27.5' cy='67.5' r='15' fill='#2563eb'/><circle cx='72.5' cy='67.5' r='15' fill='#2563eb'/><circle cx='50' cy='30' r='15' fill='#2563eb'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='67.1,32.9 67.1,67.1 32.9,67.1 32.9,32.9' fill='#16a34a'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='41.2,37.8 41.2,62.2 16.8,62.2 16.8,37.8' fill='#16a34a'/><polygon points='83.2,37.8 83.2,62.2 58.8,62.2 58.8,37.8' fill='#16a34a'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='39.7,55.3 39.7,79.7 15.3,79.7 15.3,55.3' fill='#16a34a'/><polygon points='84.7,55.3 84.7,79.7 60.3,79.7 60.3,55.3' fill='#16a34a'/><polygon points='62.2,17.8 62.2,42.2 37.8,42.2 37.8,17.8' fill='#16a34a'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,29 68.2,60.5 31.8,60.5' fill='#ea580c'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='29,35 42,57.5 16,57.5' fill='#ea580c'/><polygon points='71,35 84,57.5 58,57.5' fill='#ea580c'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='27.5,52.5 40.5,75 14.5,75' fill='#ea580c'/><polygon points='72.5,52.5 85.5,75 59.5,75' fill='#ea580c'/><polygon points='50,15 63,37.5 37,37.5' fill='#ea580c'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='29,35 42,57.5 16,57.5' fill='#ea580c'/><polygon points='71,35 84,57.5 58,57.5' fill='#ea580c'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='39.7,55.3 39.7,79.7 15.3,79.7 15.3,55.3' fill='#16a34a'/><polygon points='84.7,55.3 84.7,79.7 60.3,79.7 60.3,55.3' fill='#16a34a'/><polygon points='62.2,17.8 62.2,42.2 37.8,42.2 37.8,17.8' fill='#16a34a'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='29,16.5 39.8,35.2 18.2,35.3' fill='#ea580c'/><polygon points='71,16.5 81.8,35.2 60.2,35.3' fill='#ea580c'/><polygon points='29,58.5 39.8,77.2 18.2,77.2' fill='#ea580c'/><polygon points='71,58.5 81.8,77.2 60.2,77.2' fill='#ea580c'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='27.5' cy='67.5' r='15' fill='#2563eb'/><circle cx='72.5' cy='67.5' r='15' fill='#2563eb'/><circle cx='50' cy='30' r='15' fill='#2563eb'/></svg>"
   ],
   "kunci": 0,
   "pembahasan": "Jumlah gambar bertambah satu pada setiap kolom: satu, dua, lalu tiga. Jenis dan warna gambar tetap dalam satu baris. Baris ketiga berisi segitiga jingga, jadi kotak kosong diisi tiga segitiga jingga."
  },
  {
   "no": 203,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='29' fill='none' stroke='#2563eb' stroke-width='2.4' stroke-linejoin='round'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><clipPath id='m203c01h0'><rect x='0' y='0' width='50' height='100'/></clipPath><circle cx='50' cy='50' r='29' fill='#2563eb' clip-path='url(#m203c01h0)'/><circle cx='50' cy='50' r='29' fill='none' stroke='#2563eb' stroke-width='2.4' stroke-linejoin='round'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='29' fill='#2563eb'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='73.6,26.4 73.6,73.6 26.4,73.6 26.4,26.4' fill='none' stroke='#16a34a' stroke-width='2.4' stroke-linejoin='round'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><clipPath id='m203c11h0'><rect x='0' y='0' width='50' height='100'/></clipPath><polygon points='73.6,26.4 73.6,73.6 26.4,73.6 26.4,26.4' fill='#16a34a' clip-path='url(#m203c11h0)'/><polygon points='73.6,26.4 73.6,73.6 26.4,73.6 26.4,26.4' fill='none' stroke='#16a34a' stroke-width='2.4' stroke-linejoin='round'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='73.6,26.4 73.6,73.6 26.4,73.6 26.4,26.4' fill='#16a34a'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,16.7 83.3,50 50,83.3 16.7,50' fill='none' stroke='#dc2626' stroke-width='2.4' stroke-linejoin='round'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><clipPath id='m203c21h0'><rect x='0' y='0' width='50' height='100'/></clipPath><polygon points='50,16.7 83.3,50 50,83.3 16.7,50' fill='#dc2626' clip-path='url(#m203c21h0)'/><polygon points='50,16.7 83.3,50 50,83.3 16.7,50' fill='none' stroke='#dc2626' stroke-width='2.4' stroke-linejoin='round'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><clipPath id='m203o0h0'><rect x='0' y='0' width='50' height='100'/></clipPath><polygon points='50,16.7 83.3,50 50,83.3 16.7,50' fill='#dc2626' clip-path='url(#m203o0h0)'/><polygon points='50,16.7 83.3,50 50,83.3 16.7,50' fill='none' stroke='#dc2626' stroke-width='2.4' stroke-linejoin='round'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,16.7 83.3,50 50,83.3 16.7,50' fill='none' stroke='#dc2626' stroke-width='2.4' stroke-linejoin='round'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='73.6,26.4 73.6,73.6 26.4,73.6 26.4,26.4' fill='#dc2626'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,16.7 83.3,50 50,83.3 16.7,50' fill='#dc2626'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='29' fill='#dc2626'/></svg>"
   ],
   "kunci": 3,
   "pembahasan": "Isi gambar berubah pada setiap kolom: hanya garis tepi, setengah terisi, lalu terisi penuh. Bentuk dan warna tetap dalam satu baris. Baris ketiga adalah belah ketupat merah, jadi jawabannya belah ketupat merah yang terisi penuh."
  },
  {
   "no": 204,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,37.5 60.8,43.8 60.8,56.2 50,62.5 39.2,56.3 39.2,43.8' fill='#7e22ce'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,29 68.2,39.5 68.2,60.5 50,71 31.8,60.5 31.8,39.5' fill='#7e22ce'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,20 76,35 76,65 50,80 24,65 24,35' fill='#7e22ce'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,37.5 53.3,45.4 61.9,46.1 55.3,51.7 57.3,60.1 50,55.6 42.7,60.1 44.7,51.7 38.1,46.1 46.7,45.4' fill='#ea580c'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,29 55.6,42.4 70,43.5 59,52.9 62.3,67 50,59.5 37.7,67 41,52.9 30,43.5 44.4,42.4' fill='#ea580c'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,20 57.9,39.1 78.5,40.7 62.8,54.2 67.6,74.3 50,63.5 32.4,74.3 37.2,54.2 21.5,40.7 42.1,39.1' fill='#ea580c'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='45.8,37.5 54.2,37.5 54.2,45.8 62.5,45.8 62.5,54.2 54.2,54.2 54.2,62.5 45.8,62.5 45.8,54.2 37.5,54.2 37.5,45.8 45.8,45.8' fill='#2563eb'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='42.9,29 57.1,29 57.1,42.9 71,42.9 71,57.1 57.1,57.1 57.1,71 42.9,71 42.9,57.1 29,57.1 29,42.9 42.9,42.9' fill='#2563eb'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='42.9,29 57.1,29 57.1,42.9 71,42.9 71,57.1 57.1,57.1 57.1,71 42.9,71 42.9,57.1 29,57.1 29,42.9 42.9,42.9' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='39.8,20 60.2,20 60.2,39.8 80,39.8 80,60.2 60.2,60.2 60.2,80 39.8,80 39.8,60.2 20,60.2 20,39.8 39.8,39.8' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='45.8,37.5 54.2,37.5 54.2,45.8 62.5,45.8 62.5,54.2 54.2,54.2 54.2,62.5 45.8,62.5 45.8,54.2 37.5,54.2 37.5,45.8 45.8,45.8' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,20 57.9,39.1 78.5,40.7 62.8,54.2 67.6,74.3 50,63.5 32.4,74.3 37.2,54.2 21.5,40.7 42.1,39.1' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,20 76,35 76,65 50,80 24,65 24,35' fill='#2563eb'/></svg>"
   ],
   "kunci": 1,
   "pembahasan": "Ukuran gambar membesar pada setiap kolom: kecil, sedang, lalu besar. Bentuk dan warna tetap dalam satu baris. Baris ketiga berisi tanda tambah biru, jadi jawabannya tanda tambah biru ukuran besar."
  },
  {
   "no": 205,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='25' r='11' fill='#2563eb'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='75' cy='75' r='11' fill='#2563eb'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='25' r='11' fill='#2563eb'/><circle cx='75' cy='75' r='11' fill='#2563eb'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='75' cy='25' r='11' fill='#2563eb'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='75' r='11' fill='#2563eb'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='75' cy='25' r='11' fill='#2563eb'/><circle cx='25' cy='75' r='11' fill='#2563eb'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='25' r='11' fill='#2563eb'/><circle cx='75' cy='25' r='11' fill='#2563eb'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='75' r='11' fill='#2563eb'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='25' r='11' fill='#2563eb'/><circle cx='75' cy='25' r='11' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='25' r='11' fill='#2563eb'/><circle cx='25' cy='75' r='11' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='25' r='11' fill='#2563eb'/><circle cx='75' cy='25' r='11' fill='#2563eb'/><circle cx='75' cy='75' r='11' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='25' r='11' fill='#2563eb'/><circle cx='75' cy='25' r='11' fill='#2563eb'/><circle cx='25' cy='75' r='11' fill='#2563eb'/><circle cx='75' cy='75' r='11' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='25' cy='25' r='11' fill='#2563eb'/><circle cx='75' cy='25' r='11' fill='#2563eb'/><circle cx='25' cy='75' r='11' fill='#2563eb'/></svg>"
   ],
   "kunci": 4,
   "pembahasan": "Kotak ketiga pada setiap baris adalah gabungan kotak pertama dan kotak kedua. Pada baris ketiga, kotak pertama punya titik kiri atas dan kanan atas, sedangkan kotak kedua punya titik kiri bawah. Gabungannya tiga titik: kiri atas, kanan atas, dan kiri bawah."
  },
  {
   "no": 206,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,15.2 34.8,34.8 15.2,34.8 15.2,15.2' fill='#16a34a'/><polygon points='84.8,15.2 84.8,34.8 65.2,34.8 65.2,15.2' fill='#16a34a'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='84.8,15.2 84.8,34.8 65.2,34.8 65.2,15.2' fill='#16a34a'/><polygon points='34.8,65.2 34.8,84.8 15.2,84.8 15.2,65.2' fill='#16a34a'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,15.2 34.8,34.8 15.2,34.8 15.2,15.2' fill='#16a34a'/><polygon points='34.8,65.2 34.8,84.8 15.2,84.8 15.2,65.2' fill='#16a34a'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,15.2 34.8,34.8 15.2,34.8 15.2,15.2' fill='#16a34a'/><polygon points='84.8,65.2 84.8,84.8 65.2,84.8 65.2,65.2' fill='#16a34a'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='84.8,15.2 84.8,34.8 65.2,34.8 65.2,15.2' fill='#16a34a'/><polygon points='84.8,65.2 84.8,84.8 65.2,84.8 65.2,65.2' fill='#16a34a'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,15.2 34.8,34.8 15.2,34.8 15.2,15.2' fill='#16a34a'/><polygon points='84.8,15.2 84.8,34.8 65.2,34.8 65.2,15.2' fill='#16a34a'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,65.2 34.8,84.8 15.2,84.8 15.2,65.2' fill='#16a34a'/><polygon points='84.8,65.2 84.8,84.8 65.2,84.8 65.2,65.2' fill='#16a34a'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,15.2 34.8,34.8 15.2,34.8 15.2,15.2' fill='#16a34a'/><polygon points='34.8,65.2 34.8,84.8 15.2,84.8 15.2,65.2' fill='#16a34a'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,15.2 34.8,34.8 15.2,34.8 15.2,15.2' fill='#16a34a'/><polygon points='34.8,65.2 34.8,84.8 15.2,84.8 15.2,65.2' fill='#16a34a'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,15.2 34.8,34.8 15.2,34.8 15.2,15.2' fill='#16a34a'/><polygon points='84.8,65.2 84.8,84.8 65.2,84.8 65.2,65.2' fill='#16a34a'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,65.2 34.8,84.8 15.2,84.8 15.2,65.2' fill='#16a34a'/><polygon points='84.8,65.2 84.8,84.8 65.2,84.8 65.2,65.2' fill='#16a34a'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,15.2 34.8,34.8 15.2,34.8 15.2,15.2' fill='#16a34a'/><polygon points='34.8,65.2 34.8,84.8 15.2,84.8 15.2,65.2' fill='#16a34a'/><polygon points='84.8,65.2 84.8,84.8 65.2,84.8 65.2,65.2' fill='#16a34a'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='34.8,65.2 34.8,84.8 15.2,84.8 15.2,65.2' fill='#16a34a'/></svg>"
   ],
   "kunci": 1,
   "pembahasan": "Pada kotak ketiga, persegi kecil yang sama pada kotak pertama dan kedua dihapus, sedangkan yang berbeda dipertahankan. Pada baris ketiga, kotak pertama punya kiri bawah dan kanan bawah, kotak kedua punya kiri bawah dan kiri atas. Kiri bawah muncul dua kali sehingga hilang. Tersisa kanan bawah dan kiri atas."
  },
  {
   "no": 207,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='27.5' fill='#dc2626'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='72.4,27.6 72.4,72.4 27.6,72.4 27.6,27.6' fill='#16a34a'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,22.5 73.8,63.8 26.2,63.8' fill='#2563eb'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='72.4,27.6 72.4,72.4 27.6,72.4 27.6,27.6' fill='#2563eb'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,22.5 73.8,63.8 26.2,63.8' fill='#dc2626'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='27.5' fill='#16a34a'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,22.5 73.8,63.8 26.2,63.8' fill='#16a34a'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='27.5' fill='#2563eb'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='27.5' fill='#dc2626'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='72.4,27.6 72.4,72.4 27.6,72.4 27.6,27.6' fill='#16a34a'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='72.4,27.6 72.4,72.4 27.6,72.4 27.6,27.6' fill='#dc2626'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='72.4,27.6 72.4,72.4 27.6,72.4 27.6,27.6' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,22.5 73.8,63.8 26.2,63.8' fill='#dc2626'/></svg>"
   ],
   "kunci": 2,
   "pembahasan": "Setiap bentuk dan setiap warna muncul tepat satu kali pada tiap baris dan tiap kolom. Pada baris ketiga sudah ada segitiga hijau dan lingkaran biru. Bentuk yang belum muncul adalah persegi, dan warna yang belum muncul adalah merah. Jadi jawabannya persegi merah."
  },
  {
   "no": 208,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='50' y2='27.5' stroke='#1e293b' stroke-width='5'/><polygon points='50,17 58.5,30 41.5,30' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='65.9' y2='34.1' stroke='#1e293b' stroke-width='5'/><polygon points='73.3,26.7 70.2,41.9 58.1,29.8' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='72.5' y2='50' stroke='#1e293b' stroke-width='5'/><polygon points='83,50 70,58.5 70,41.5' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='65.9' y2='34.1' stroke='#1e293b' stroke-width='5'/><polygon points='73.3,26.7 70.2,41.9 58.1,29.8' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='72.5' y2='50' stroke='#1e293b' stroke-width='5'/><polygon points='83,50 70,58.5 70,41.5' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='65.9' y2='65.9' stroke='#1e293b' stroke-width='5'/><polygon points='73.3,73.3 58.1,70.2 70.2,58.1' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='72.5' y2='50' stroke='#1e293b' stroke-width='5'/><polygon points='83,50 70,58.5 70,41.5' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='65.9' y2='65.9' stroke='#1e293b' stroke-width='5'/><polygon points='73.3,73.3 58.1,70.2 70.2,58.1' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='65.9' y2='65.9' stroke='#1e293b' stroke-width='5'/><polygon points='73.3,73.3 58.1,70.2 70.2,58.1' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='34.1' y2='65.9' stroke='#1e293b' stroke-width='5'/><polygon points='26.7,73.3 29.8,58.1 41.9,70.2' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='27.5' y2='50' stroke='#1e293b' stroke-width='5'/><polygon points='17,50 30,41.5 30,58.5' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='72.5' y2='50' stroke='#1e293b' stroke-width='5'/><polygon points='83,50 70,58.5 70,41.5' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='40' fill='none' stroke='#1e293b' stroke-width='2'/><line x1='50' y1='50' x2='50' y2='72.5' stroke='#1e293b' stroke-width='5'/><polygon points='50,83 41.5,70 58.5,70' fill='#1e293b'/><circle cx='50' cy='50' r='3.5' fill='#1e293b'/></svg>"
   ],
   "kunci": 4,
   "pembahasan": "Jarum berputar searah jarum jam sebesar empat puluh lima derajat pada setiap kolom, dan setiap baris dimulai empat puluh lima derajat lebih jauh dari baris sebelumnya. Baris ketiga: menunjuk ke kanan, lalu menunjuk ke kanan bawah, lalu menunjuk lurus ke bawah. Jadi jawabannya jarum menunjuk ke bawah."
  },
  {
   "no": 209,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,21 75.1,64.5 24.9,64.5' fill='#2563eb'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='70.5,29.5 70.5,70.5 29.5,70.5 29.5,29.5' fill='#2563eb'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,21 77.6,41 67,73.5 33,73.5 22.4,41' fill='#2563eb'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='70.5,29.5 70.5,70.5 29.5,70.5 29.5,29.5' fill='#2563eb'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,21 77.6,41 67,73.5 33,73.5 22.4,41' fill='#2563eb'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,21 75.1,35.5 75.1,64.5 50,79 24.9,64.5 24.9,35.5' fill='#2563eb'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,21 77.6,41 67,73.5 33,73.5 22.4,41' fill='#2563eb'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,21 75.1,35.5 75.1,64.5 50,79 24.9,64.5 24.9,35.5' fill='#2563eb'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,21 72.7,31.9 78.3,56.5 62.6,76.1 37.4,76.1 21.7,56.5 27.3,31.9' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,21 75.1,35.5 75.1,64.5 50,79 24.9,64.5 24.9,35.5' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='61.1,23.2 76.8,38.9 76.8,61.1 61.1,76.8 38.9,76.8 23.2,61.1 23.2,38.9 38.9,23.2' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><polygon points='50,21 77.6,41 67,73.5 33,73.5 22.4,41' fill='#2563eb'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><circle cx='50' cy='50' r='29' fill='#2563eb'/></svg>"
   ],
   "kunci": 0,
   "pembahasan": "Jumlah sisi bertambah satu pada setiap kolom, dan setiap baris dimulai dengan jumlah sisi satu lebih banyak dari baris sebelumnya. Baris pertama: segitiga, persegi, segi lima. Baris ketiga: segi lima, segi enam, lalu segi tujuh. Jadi jawabannya segi tujuh."
  },
  {
   "no": 210,
   "kategori": "TIU",
   "materi": "Figural - Penalaran Matriks",
   "tipe": "PG",
   "teks": "Perhatikan matriks gambar berikut. Gambar manakah yang tepat menggantikan tanda tanya?<svg xmlns='http://www.w3.org/2000/svg' viewBox='-2 -2 320 320' width='100%' style='display:block;max-width:300px;margin:10px auto;height:auto'><g transform='translate(0,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='22.5' cy='22.5' r='10' fill='#dc2626'/></g><g transform='translate(108,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='77.5' cy='22.5' r='10' fill='#dc2626'/></g><g transform='translate(216,0)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='77.5' cy='77.5' r='10' fill='#dc2626'/></g><g transform='translate(0,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='77.5' cy='22.5' r='10' fill='#dc2626'/></g><g transform='translate(108,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='77.5' cy='77.5' r='10' fill='#dc2626'/></g><g transform='translate(216,108)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='22.5' cy='77.5' r='10' fill='#dc2626'/></g><g transform='translate(0,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='77.5' cy='77.5' r='10' fill='#dc2626'/></g><g transform='translate(108,216)'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='22.5' cy='77.5' r='10' fill='#dc2626'/></g><g transform='translate(216,216)'><rect width='100' height='100' rx='8' fill='#e2e8f0' stroke='#0284c7' stroke-width='3'/><text x='50' y='72' text-anchor='middle' font-size='64' font-weight='700' font-family='sans-serif' fill='#0284c7'>?</text></g></svg>",
   "opsi": [
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='77.5' cy='22.5' r='10' fill='#dc2626'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='77.5' cy='77.5' r='10' fill='#dc2626'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='22.5' cy='77.5' r='10' fill='#dc2626'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='22.5' cy='22.5' r='10' fill='#dc2626'/></svg>",
    "<svg xmlns='http://www.w3.org/2000/svg' viewBox='-1 -1 102 102' width='64' height='64' style='vertical-align:middle;max-width:100%'><rect width='100' height='100' rx='8' fill='#f1f5f9' stroke='#94a3b8' stroke-width='1.5'/><rect x='8' y='8' width='84' height='84' fill='none' stroke='#1e293b' stroke-width='1.4'/><circle cx='50' cy='50' r='10' fill='#dc2626'/></svg>"
   ],
   "kunci": 3,
   "pembahasan": "Titik berpindah satu sudut searah jarum jam pada setiap kolom, dengan urutan kiri atas, kanan atas, kanan bawah, kiri bawah, lalu kembali ke kiri atas. Baris ketiga dimulai dari kanan bawah, lalu pindah ke kiri bawah, sehingga berikutnya titik berada di kiri atas."
  }
 ]
};
