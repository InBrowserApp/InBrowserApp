## Tukar teks kepada perduaan dan sebaliknya

Taip dalam mana-mana medan. Teks menjadi urutan bait UTF-8 yang ditulis sebagai sifar dan satu. Tampal rentetan perduaan untuk menyahkod ke arah sebaliknya. Gunakan **Buang ruang** untuk rentetan berterusan atau **Kumpulkan bait** untuk blok lapan bit. Penukaran berlaku dalam pelayar anda.

Contohnya, `Hi` menjadi `01001000 01101001`. Bait pertama ialah 72 dalam perpuluhan, kod ASCII untuk `H`. Yang kedua ialah 105, kod untuk `i`. Kekalkan sifar di hadapan supaya setiap bait mempunyai lapan bit.

## Berapa bit dalam satu aksara?

Setiap aksara ASCII menggunakan satu bait dalam UTF-8. Aksara Unicode lain mungkin memerlukan lebih banyak. Contohnya, `é` menjadi `11000011 10101001` dan `😀` memerlukan empat bait, atau 32 bit. Satu simbol yang kelihatan juga boleh mengandungi beberapa titik kod Unicode.

Ruang dalam teks ialah data dan menjadi `00100000`. Ruang, tab dan pemisah baris dalam medan perduaan ialah pemisah yang diabaikan semasa penyahkodan. Mengedit teks menormalkan pemisah baris CRLF dan CR kepada LF.

## Mengapa rentetan perduaan gagal dinyahkod?

Pastikan bilangan bit ialah gandaan lapan dan bait membentuk UTF-8 yang sah. Contohnya, `11111111` ialah bait lengkap tetapi tidak boleh muncul dalam teks UTF-8. Penukar memproses sehingga 65,536 bait sekali gus.

Untuk menukar nombor seperti `72` kepada asas dua, gunakan [Penukar Asas Nombor](/ms/tools/number-base-converter/). Di sini teks `72` ialah dua aksara, jadi hasilnya `00110111 00110010`. Untuk perwakilan teks bait yang lebih padat, cuba [Base64](/ms/tools/base64-encoder-decoder/).
