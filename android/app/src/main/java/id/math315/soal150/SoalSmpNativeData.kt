package id.math315.soal150

enum class SoalSmpNativeTipe {
    PILIHAN_GANDA,
    MCMA,
    BENAR_SALAH
}

enum class Elemen {
    BILANGAN,
    ALJABAR,
    GEOMETRI_PENGUKURAN,
    DATA_PELUANG
}

data class SoalSmpNativePernyataan(
    val teks: String,
    val benar: Boolean
)

data class SoalSmpNativeItem(
    val id: String,
    val elemen: Elemen,
    val subelemen: String,
    val jenjang: String = "SMP",
    val varian: Int = 2,
    val pertanyaan: String,
    val tipe: SoalSmpNativeTipe,
    val pilihan: List<String> = emptyList(),
    val jawabanIndex: Int = -1,
    val jawabanMulti: Set<Int> = emptySet(),
    val pernyataan: List<SoalSmpNativePernyataan> = emptyList(),
    val pembahasan: String
)

object SoalSmpNativeData {

    val daftarSoal = listOf(

        // BILANGAN: 8 SOAL

        SoalSmpNativeItem(
            id = "smp_bilangan_001",
            elemen = Elemen.BILANGAN,
            subelemen = "pecahan",
            pertanyaan = "Hasil dari 3/4 + 2/3 adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("1 1/12", "1 5/12", "1 7/12", "2 1/12"),
            jawabanIndex = 1,
            pembahasan = "Samakan penyebut: 3/4 = 9/12 dan 2/3 = 8/12. Jumlahnya 17/12 = 1 5/12."
        ),

        SoalSmpNativeItem(
            id = "smp_bilangan_002",
            elemen = Elemen.BILANGAN,
            subelemen = "perbandingan",
            pertanyaan = "Perbandingan uang Andi dan Budi adalah 3 : 5. Jika jumlah uang mereka Rp64.000, berapa uang Budi?",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("Rp24.000", "Rp32.000", "Rp40.000", "Rp48.000"),
            jawabanIndex = 2,
            pembahasan = "Jumlah bagian = 3 + 5 = 8. Uang Budi = 5/8 × Rp64.000 = Rp40.000."
        ),

        SoalSmpNativeItem(
            id = "smp_bilangan_003",
            elemen = Elemen.BILANGAN,
            subelemen = "persen",
            pertanyaan = "Sebuah tas berharga Rp200.000 mendapat diskon 15%. Pernyataan manakah yang benar?",
            tipe = SoalSmpNativeTipe.MCMA,
            pilihan = listOf(
                "Diskon sebesar Rp30.000",
                "Harga setelah diskon Rp170.000",
                "Harga setelah diskon Rp185.000",
                "Diskon sama dengan 1/5 harga awal"
            ),
            jawabanMulti = setOf(0, 1),
            pembahasan = "15% × Rp200.000 = Rp30.000. Harga akhir = Rp200.000 - Rp30.000 = Rp170.000."
        ),

        SoalSmpNativeItem(
            id = "smp_bilangan_004",
            elemen = Elemen.BILANGAN,
            subelemen = "bilangan_bulat",
            pertanyaan = "Nilai dari (-8) + 15 - (-4) adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("3", "7", "11", "19"),
            jawabanIndex = 2,
            pembahasan = "(-8) + 15 - (-4) = -8 + 15 + 4 = 11."
        ),

        SoalSmpNativeItem(
            id = "smp_bilangan_005",
            elemen = Elemen.BILANGAN,
            subelemen = "faktor_kelipatan",
            pertanyaan = "Manakah bilangan yang merupakan faktor dari 36?",
            tipe = SoalSmpNativeTipe.MCMA,
            pilihan = listOf("4", "5", "6", "9"),
            jawabanMulti = setOf(0, 2, 3),
            pembahasan = "36 habis dibagi 4, 6, dan 9. Bilangan 5 bukan faktor 36."
        ),

        SoalSmpNativeItem(
            id = "smp_bilangan_006",
            elemen = Elemen.BILANGAN,
            subelemen = "kpk_fpb",
            pertanyaan = "KPK dari 12 dan 18 adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("24", "30", "36", "72"),
            jawabanIndex = 2,
            pembahasan = "12 = 2² × 3 dan 18 = 2 × 3². KPK = 2² × 3² = 36."
        ),

        SoalSmpNativeItem(
            id = "smp_bilangan_007",
            elemen = Elemen.BILANGAN,
            subelemen = "bilangan_rasional",
            pertanyaan = "Tentukan benar atau salah untuk pernyataan berikut.",
            tipe = SoalSmpNativeTipe.BENAR_SALAH,
            pernyataan = listOf(
                SoalSmpNativePernyataan("0,75 sama dengan 3/4.", true),
                SoalSmpNativePernyataan("Bilangan prima genap hanya 2.", true),
                SoalSmpNativePernyataan("1 merupakan bilangan prima.", false)
            ),
            pembahasan = "0,75 = 3/4. Bilangan prima genap hanya 2. Bilangan 1 bukan bilangan prima."
        ),

        SoalSmpNativeItem(
            id = "smp_bilangan_008",
            elemen = Elemen.BILANGAN,
            subelemen = "perbandingan_senilai",
            pertanyaan = "Sebuah kendaraan menempuh 120 km dalam 3 jam. Jika kecepatannya tetap, jarak dalam 5 jam adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("150 km", "180 km", "200 km", "240 km"),
            jawabanIndex = 2,
            pembahasan = "Kecepatan = 120 ÷ 3 = 40 km/jam. Dalam 5 jam jarak = 40 × 5 = 200 km."
        ),

        // ALJABAR: 8 SOAL

        SoalSmpNativeItem(
            id = "smp_aljabar_001",
            elemen = Elemen.ALJABAR,
            subelemen = "persamaan_linear",
            pertanyaan = "Jika 3x + 5 = 20, nilai x adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("3", "4", "5", "6"),
            jawabanIndex = 2,
            pembahasan = "3x + 5 = 20, sehingga 3x = 15 dan x = 5."
        ),

        SoalSmpNativeItem(
            id = "smp_aljabar_002",
            elemen = Elemen.ALJABAR,
            subelemen = "bentuk_aljabar",
            pertanyaan = "Bentuk sederhana dari 4a + 3b - 2a + 5b adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("2a + 8b", "6a + 8b", "2a - 2b", "8a + 2b"),
            jawabanIndex = 0,
            pembahasan = "Gabungkan suku sejenis: 4a - 2a = 2a dan 3b + 5b = 8b."
        ),

        SoalSmpNativeItem(
            id = "smp_aljabar_003",
            elemen = Elemen.ALJABAR,
            subelemen = "substitusi",
            pertanyaan = "Diketahui x = 2 dan y = 3. Pernyataan yang benar adalah ...",
            tipe = SoalSmpNativeTipe.MCMA,
            pilihan = listOf(
                "x + y = 5",
                "2x + y = 7",
                "xy = 6",
                "x² + y = 8"
            ),
            jawabanMulti = setOf(0, 1, 2),
            pembahasan = "x + y = 5, 2x + y = 7, xy = 6, sedangkan x² + y = 4 + 3 = 7, bukan 8."
        ),

        SoalSmpNativeItem(
            id = "smp_aljabar_004",
            elemen = Elemen.ALJABAR,
            subelemen = "bentuk_aljabar",
            pertanyaan = "Hasil dari 2(3x - 4) + 5 adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("6x - 3", "6x - 8", "5x + 1", "6x + 3"),
            jawabanIndex = 0,
            pembahasan = "Gunakan sifat distributif: 2(3x - 4) + 5 = 6x - 8 + 5 = 6x - 3."
        ),

        SoalSmpNativeItem(
            id = "smp_aljabar_005",
            elemen = Elemen.ALJABAR,
            subelemen = "persamaan_linear",
            pertanyaan = "Jika 2x - 7 = 13, nilai 3x adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("20", "25", "30", "35"),
            jawabanIndex = 2,
            pembahasan = "2x - 7 = 13, maka 2x = 20 dan x = 10. Jadi 3x = 30."
        ),

        SoalSmpNativeItem(
            id = "smp_aljabar_006",
            elemen = Elemen.ALJABAR,
            subelemen = "bentuk_aljabar",
            pertanyaan = "Tentukan benar atau salah untuk pernyataan berikut.",
            tipe = SoalSmpNativeTipe.BENAR_SALAH,
            pernyataan = listOf(
                SoalSmpNativePernyataan("2a + 3a = 5a.", true),
                SoalSmpNativePernyataan("x × x = 2x.", false),
                SoalSmpNativePernyataan("Jika x = 4, maka 2x + 1 = 9.", true)
            ),
            pembahasan = "2a + 3a = 5a. Perkalian x × x = x², bukan 2x. Jika x = 4, maka 2(4) + 1 = 9."
        ),

        SoalSmpNativeItem(
            id = "smp_aljabar_007",
            elemen = Elemen.ALJABAR,
            subelemen = "persamaan_linear",
            pertanyaan = "Harga 2 buku dan 1 pensil adalah Rp13.000. Jika harga sebuah buku Rp5.000, harga sebuah pensil adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("Rp2.000", "Rp3.000", "Rp4.000", "Rp5.000"),
            jawabanIndex = 1,
            pembahasan = "Harga pensil = Rp13.000 - 2 × Rp5.000 = Rp3.000."
        ),

        SoalSmpNativeItem(
            id = "smp_aljabar_008",
            elemen = Elemen.ALJABAR,
            subelemen = "persamaan_linear",
            pertanyaan = "Manakah persamaan yang memiliki solusi x = 3?",
            tipe = SoalSmpNativeTipe.MCMA,
            pilihan = listOf(
                "x + 2 = 5",
                "2x = 6",
                "3x - 1 = 8",
                "x - 4 = 1"
            ),
            jawabanMulti = setOf(0, 1, 2),
            pembahasan = "Untuk x = 3, tiga persamaan pertama benar. Persamaan x - 4 = 1 menghasilkan x = 5."
        ),

        // GEOMETRI DAN PENGUKURAN: 8 SOAL

        SoalSmpNativeItem(
            id = "smp_geometri_001",
            elemen = Elemen.GEOMETRI_PENGUKURAN,
            subelemen = "keliling_bangun_datar",
            pertanyaan = "Sebuah persegi memiliki panjang sisi 9 cm. Kelilingnya adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("18 cm", "27 cm", "36 cm", "81 cm"),
            jawabanIndex = 2,
            pembahasan = "Keliling persegi = 4 × sisi = 4 × 9 = 36 cm."
        ),

        SoalSmpNativeItem(
            id = "smp_geometri_002",
            elemen = Elemen.GEOMETRI_PENGUKURAN,
            subelemen = "luas_bangun_datar",
            pertanyaan = "Luas segitiga dengan alas 12 cm dan tinggi 8 cm adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("40 cm²", "48 cm²", "64 cm²", "96 cm²"),
            jawabanIndex = 1,
            pembahasan = "Luas segitiga = 1/2 × alas × tinggi = 1/2 × 12 × 8 = 48 cm²."
        ),

        SoalSmpNativeItem(
            id = "smp_geometri_003",
            elemen = Elemen.GEOMETRI_PENGUKURAN,
            subelemen = "luas_keliling",
            pertanyaan = "Sebuah persegi panjang memiliki panjang 10 cm dan lebar 6 cm. Pernyataan yang benar adalah ...",
            tipe = SoalSmpNativeTipe.MCMA,
            pilihan = listOf(
                "Luasnya 60 cm²",
                "Kelilingnya 32 cm",
                "Diagonalnya 12 cm",
                "Luasnya 16 cm²"
            ),
            jawabanMulti = setOf(0, 1),
            pembahasan = "Luas = 10 × 6 = 60 cm². Keliling = 2(10 + 6) = 32 cm. Diagonalnya bukan 12 cm."
        ),

        SoalSmpNativeItem(
            id = "smp_geometri_004",
            elemen = Elemen.GEOMETRI_PENGUKURAN,
            subelemen = "volume_bangun_ruang",
            pertanyaan = "Volume kubus dengan panjang rusuk 5 cm adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("25 cm³", "75 cm³", "100 cm³", "125 cm³"),
            jawabanIndex = 3,
            pembahasan = "Volume kubus = rusuk³ = 5 × 5 × 5 = 125 cm³."
        ),

        SoalSmpNativeItem(
            id = "smp_geometri_005",
            elemen = Elemen.GEOMETRI_PENGUKURAN,
            subelemen = "sudut_bangun_datar",
            pertanyaan = "Tentukan benar atau salah untuk pernyataan berikut.",
            tipe = SoalSmpNativeTipe.BENAR_SALAH,
            pernyataan = listOf(
                SoalSmpNativePernyataan("Jumlah sudut dalam segitiga adalah 180°.", true),
                SoalSmpNativePernyataan("Persegi memiliki empat sisi sama panjang.", true),
                SoalSmpNativePernyataan("Lingkaran memiliki empat titik sudut.", false)
            ),
            pembahasan = "Jumlah sudut segitiga 180°. Persegi memiliki empat sisi sama panjang. Lingkaran tidak memiliki titik sudut."
        ),

        SoalSmpNativeItem(
            id = "smp_geometri_006",
            elemen = Elemen.GEOMETRI_PENGUKURAN,
            subelemen = "volume_bangun_ruang",
            pertanyaan = "Sebuah balok berukuran panjang 8 cm, lebar 4 cm, dan tinggi 3 cm. Volumenya adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("48 cm³", "64 cm³", "96 cm³", "120 cm³"),
            jawabanIndex = 2,
            pembahasan = "Volume balok = panjang × lebar × tinggi = 8 × 4 × 3 = 96 cm³."
        ),

        SoalSmpNativeItem(
            id = "smp_geometri_007",
            elemen = Elemen.GEOMETRI_PENGUKURAN,
            subelemen = "satuan_panjang",
            pertanyaan = "Panjang sebuah pita 2,5 meter. Pernyataan yang benar adalah ...",
            tipe = SoalSmpNativeTipe.MCMA,
            pilihan = listOf(
                "Sama dengan 250 cm",
                "Sama dengan 2.500 mm",
                "Sama dengan 25 cm",
                "Sama dengan 0,0025 km"
            ),
            jawabanMulti = setOf(0, 1, 3),
            pembahasan = "2,5 m = 250 cm = 2.500 mm = 0,0025 km."
        ),

        SoalSmpNativeItem(
            id = "smp_geometri_008",
            elemen = Elemen.GEOMETRI_PENGUKURAN,
            subelemen = "satuan_pengukuran",
            pertanyaan = "Tentukan benar atau salah untuk pernyataan berikut.",
            tipe = SoalSmpNativeTipe.BENAR_SALAH,
            pernyataan = listOf(
                SoalSmpNativePernyataan("1 jam = 60 menit.", true),
                SoalSmpNativePernyataan("3 kilogram = 300 gram.", false),
                SoalSmpNativePernyataan("1 liter = 1.000 mililiter.", true)
            ),
            pembahasan = "1 jam = 60 menit. 3 kg = 3.000 gram. 1 liter = 1.000 mililiter."
        ),

        // DATA DAN PELUANG: 6 SOAL

        SoalSmpNativeItem(
            id = "smp_data_001",
            elemen = Elemen.DATA_PELUANG,
            subelemen = "rata_rata",
            pertanyaan = "Data nilai lima siswa adalah 6, 7, 8, 8, dan 10. Rata-ratanya adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("7", "7,5", "7,8", "8"),
            jawabanIndex = 2,
            pembahasan = "Rata-rata = (6 + 7 + 8 + 8 + 10) ÷ 5 = 39 ÷ 5 = 7,8."
        ),

        SoalSmpNativeItem(
            id = "smp_data_002",
            elemen = Elemen.DATA_PELUANG,
            subelemen = "pemusatan_data",
            pertanyaan = "Data jumlah buku yang dibaca siswa: Ani 4, Budi 6, Cici 6, Dodi 8. Pernyataan yang benar adalah ...",
            tipe = SoalSmpNativeTipe.MCMA,
            pilihan = listOf(
                "Jumlah seluruh buku adalah 24",
                "Modus data adalah 6",
                "Rata-rata data adalah 7",
                "Nilai tertinggi adalah 8"
            ),
            jawabanMulti = setOf(0, 1, 3),
            pembahasan = "Jumlah = 24, modus = 6, rata-rata = 24 ÷ 4 = 6, bukan 7, dan nilai tertinggi = 8."
        ),

        SoalSmpNativeItem(
            id = "smp_data_003",
            elemen = Elemen.DATA_PELUANG,
            subelemen = "median",
            pertanyaan = "Median dari data 3, 5, 7, 8, 12 adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("5", "7", "8", "12"),
            jawabanIndex = 1,
            pembahasan = "Data sudah berurutan. Karena ada lima data, median adalah nilai tengah, yaitu 7."
        ),

        SoalSmpNativeItem(
            id = "smp_data_004",
            elemen = Elemen.DATA_PELUANG,
            subelemen = "pemusatan_data",
            pertanyaan = "Tentukan benar atau salah untuk pernyataan berikut.",
            tipe = SoalSmpNativeTipe.BENAR_SALAH,
            pernyataan = listOf(
                SoalSmpNativePernyataan("Modus adalah nilai yang paling sering muncul.", true),
                SoalSmpNativePernyataan("Median selalu sama dengan rata-rata.", false),
                SoalSmpNativePernyataan("Jangkauan = nilai terbesar - nilai terkecil.", true)
            ),
            pembahasan = "Modus adalah nilai dengan frekuensi terbanyak. Median tidak selalu sama dengan rata-rata. Jangkauan adalah selisih nilai terbesar dan terkecil."
        ),

        SoalSmpNativeItem(
            id = "smp_data_005",
            elemen = Elemen.DATA_PELUANG,
            subelemen = "peluang",
            pertanyaan = "Sebuah dadu bersisi enam dilempar sekali. Peluang muncul angka genap adalah ...",
            tipe = SoalSmpNativeTipe.PILIHAN_GANDA,
            pilihan = listOf("1/6", "1/3", "1/2", "2/3"),
            jawabanIndex = 2,
            pembahasan = "Angka genap adalah 2, 4, dan 6. Peluang = 3/6 = 1/2."
        ),

        SoalSmpNativeItem(
            id = "smp_data_006",
            elemen = Elemen.DATA_PELUANG,
            subelemen = "peluang",
            pertanyaan = "Sebuah kantong berisi 3 bola merah, 2 bola biru, dan 5 bola kuning. Tentukan benar atau salah.",
            tipe = SoalSmpNativeTipe.BENAR_SALAH,
            pernyataan = listOf(
                SoalSmpNativePernyataan("Jumlah seluruh bola adalah 10.", true),
                SoalSmpNativePernyataan("Peluang mengambil bola biru adalah 1/5.", true),
                SoalSmpNativePernyataan("Peluang mengambil bola merah lebih besar daripada bola kuning.", false)
            ),
            pembahasan = "Jumlah bola = 3 + 2 + 5 = 10. Peluang biru = 2/10 = 1/5. Peluang merah 3/10 lebih kecil daripada peluang kuning 5/10."
        )
    )
}