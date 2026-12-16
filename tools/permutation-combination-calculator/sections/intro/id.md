## Kapan urutan penting?

Masukkan jumlah item berbeda **n** dan jumlah yang ingin dipilih **r**. Kedua hasil diperbarui saat mengetik. Untuk memilih, tanyakan apakah menukar dua item terpilih mengubah hasil.

- **Kombinasi (nCr).** Pilih 3 orang dari 10 untuk tim. Tiga orang yang sama membentuk satu tim dalam urutan apa pun. Ada **120** tim yang mungkin.
- **Permutasi (nPr).** Berikan emas, perak, dan perunggu kepada 3 dari 10 orang yang sama. Menukar emas dan perak mengubah hasil. Ada **720** susunan podium yang mungkin.

Tanpa pengulangan, tempat pertama memiliki 10 pilihan, kedua 9, dan ketiga 8. Hasilnya `10 × 9 × 8 = 720`. Setiap tim muncul dalam `3! = 6` urutan, sehingga pembagian dengan 6 menghasilkan 120. Secara umum, `nPr = n! / (n − r)!` dan `nCr = nPr / r!`. Tanda seru menyatakan faktorial, dengan `0! = 1`.

## Bagaimana jika item dapat dipilih lebih dari sekali?

Aktifkan **Izinkan pengulangan** untuk memakai item lagi. Kode tiga digit menggunakan angka 0 hingga 9 memiliki `10³ = 1000` kemungkinan, termasuk 000. Untuk pilihan berurutan rumusnya `n^r`. Untuk pilihan tak berurutan, seperti tiga sendok es krim dari sepuluh rasa, gunakan `C(n + r − 1, r)`. Hasilnya `C(12, 3) = 220` kombinasi rasa.

Memilih nol item menghasilkan satu kemungkinan, yaitu pilihan kosong. Semua hasil adalah bilangan bulat tepat. Salin salah satu jumlah untuk mempertahankan setiap digit. Untuk menghitung probabilitas sejumlah keberhasilan tertentu dalam percobaan independen, gunakan opsi binomial di [Kalkulator Distribusi Probabilitas](/id/tools/probability-distribution-calculator/).
