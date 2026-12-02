## Cara melukis pohon kebergantungan bagi sesuatu ayat

Mulakan dengan contoh atau masukkan ayat dengan ruang antara token, termasuk tanda baca. Pilih **Gunakan token** untuk memulakan anotasi baharu. Setiap baris mewakili satu token. Anak panah menghala dari token induk ke token yang bergantung padanya dan dilabel dengan nama hubungan. Pohon dikemas kini semasa anda menyunting baris.

## Memilih token induk dan hubungan kebergantungan

Dalam contoh `She reads books .`, `reads` ialah akar. Pilih `reads` sebagai induk bagi `She` dan masukkan `nsubj` untuk hubungan subjek. Pilih `reads` sebagai induk bagi `books` dan masukkan `obj` untuk hubungan objek. Gunakan `punct` untuk tanda baca. Pohon kebergantungan asas yang lengkap mempunyai satu akar dan setiap token lain bersambung ke akar melalui rantaian induknya.

## Menggunakan semula pohon kebergantungan dalam CoNLL-U atau SVG

Pilih **Import CoNLL-U** untuk menampal satu ayat yang telah dianotasi. Penyunting mengemas kini lajur `HEAD` dan `DEPREL` pada baris perkataan serta mengekalkan medan dan komen lain dalam fail yang dimuat turun. Pilih **Muat turun CoNLL-U** untuk menggunakan semula anotasi yang lengkap atau **Muat turun SVG** untuk memasukkan rajah ke dalam lembaran kerja, slaid atau dokumen. Rujuk [panduan format Universal Dependencies](https://universaldependencies.org/format.html) untuk mengetahui fungsi kesemua sepuluh lajur.
