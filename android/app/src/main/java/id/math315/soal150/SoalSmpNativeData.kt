
package id.math315.soal150

data class SoalSmpNativeItem(
    val pertanyaan: String,
    val pilihan: List<String>,
    val jawabanIndex: Int,
    val pembahasan: String
)

object SoalSmpNativeData {

    val daftarSoal = listOf(

        SoalSmpNativeItem(
            pertanyaan = "Hasil dari 25 + 17 adalah ...",
            pilihan = listOf("40", "41", "42", "43"),
            jawabanIndex = 2,
            pembahasan = "25 + 17 = 25 + 10 + 7 = 42."
        ),

        SoalSmpNativeItem(
            pertanyaan = "Hasil dari 8 × 7 adalah ...",
            pilihan = listOf("54", "56", "58", "64"),
            jawabanIndex = 1,
            pembahasan = "8 × 7 = 56."
        ),

        SoalSmpNativeItem(
            pertanyaan = "Hasil dari 144 ÷ 12 adalah ...",
            pilihan = listOf("10", "11", "12", "13"),
            jawabanIndex = 2,
            pembahasan = "144 ÷ 12 = 12."
        ),

        SoalSmpNativeItem(
            pertanyaan = "Hasil dari 3² + 4² adalah ...",
            pilihan = listOf("7", "12", "20", "25"),
            jawabanIndex = 3,
            pembahasan = "3² = 9 dan 4² = 16. Jadi 9 + 16 = 25."
        ),

        SoalSmpNativeItem(
            pertanyaan = "Jika x + 8 = 15, nilai x adalah ...",
            pilihan = listOf("5", "6", "7", "8"),
            jawabanIndex = 2,
            pembahasan = "x + 8 = 15, maka x = 15 - 8 = 7."
        ),

        SoalSmpNativeItem(
            pertanyaan = "Hasil dari 5 × (12 - 4) adalah ...",
            pilihan = listOf("30", "35", "40", "45"),
            jawabanIndex = 2,
            pembahasan = "Kerjakan dalam kurung dahulu: 12 - 4 = 8. Kemudian 5 × 8 = 40."
        ),

        SoalSmpNativeItem(
            pertanyaan = "Bentuk sederhana dari 3a + 5a adalah ...",
            pilihan = listOf("8", "8a", "15a", "2a"),
            jawabanIndex = 1,
            pembahasan = "Suku sejenis dijumlahkan: 3a + 5a = 8a."
        ),

        SoalSmpNativeItem(
            pertanyaan = "Hasil dari ¾ + ¼ adalah ...",
            pilihan = listOf("½", "¾", "1", "2"),
            jawabanIndex = 2,
            pembahasan = "Penyebut sama, jadi ¾ + ¼ = 4/4 = 1."
        ),

        SoalSmpNativeItem(
            pertanyaan = "Sebuah persegi memiliki sisi 6 cm. Kelilingnya adalah ...",
            pilihan = listOf("12 cm", "18 cm", "24 cm", "36 cm"),
            jawabanIndex = 2,
            pembahasan = "Keliling persegi = 4 × sisi = 4 × 6 = 24 cm."
        ),

        SoalSmpNativeItem(
            pertanyaan = "Jika 2x = 18, nilai x adalah ...",
            pilihan = listOf("6", "7", "8", "9"),
            jawabanIndex = 3,
            pembahasan = "2x = 18, maka x = 18 ÷ 2 = 9."
        )
    )
}
