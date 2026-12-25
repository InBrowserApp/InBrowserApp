## Cara membaca jadual ASCII

Cari `A` atau masukkan kod perpuluhan `65`, heksadesimal `0x41`, perlapanan `0o101` atau perduaan `0b01000001` untuk mencari aksara yang sama. Carian satu huruf membezakan huruf besar dan huruf kecil. Kod untuk huruf kecil `a` ialah 97. Kod untuk digit `7` ialah 55, manakala kod 7 mewakili BEL.

ASCII menggunakan tujuh bit. Lajur perduaan memaparkan sifar tambahan di hadapan supaya setiap nilai ditunjukkan sebagai satu bait. Untuk rentetan yang lebih panjang, gunakan [Penukar Teks kepada Perduaan](/ms/tools/text-to-binary-converter/).

## Tab, ruang dan penamat baris

Kod 0–31 dan 127 (DEL) mewakili aksara yang tidak boleh dicetak. Julat aksara yang boleh dicetak bermula dengan ruang (32) dan berakhir dengan `~` (126). Tab mendatar (HT) ialah satu aksara dengan kod 9 walaupun paparannya kelihatan seperti beberapa ruang.

Unix menggunakan LF (10) sebagai penamat baris. Teks Windows biasanya menggunakan CR (13) diikuti oleh LF (10). Apabila anda menyalin baris jadual, aksara ini dan ruang dipaparkan dalam bentuk singkatan supaya kodnya dapat dilihat.

## Bagaimana pula dengan kod yang melebihi 127?

Tiada satu jadual ASCII lanjutan yang digunakan oleh semua sistem. Bait 0x80 mewakili simbol euro dalam Windows-1252. Dalam UTF-8, simbol yang sama memerlukan tiga bait, iaitu `E2 82 AC`. UTF-8 mengekalkan kesemua 128 nilai asal ASCII.
