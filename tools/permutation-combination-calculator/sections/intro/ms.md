## Bilakah susunan penting?

Masukkan bilangan item berbeza **n** dan bilangan yang hendak dipilih **r**. Kedua-dua kiraan dikemas kini semasa menaip. Untuk memilih, tanyakan sama ada menukar dua item terpilih mengubah hasil.

- **Gabungan (nCr).** Pilih 3 orang daripada 10 untuk satu pasukan. Tiga orang yang sama membentuk satu pasukan dalam apa-apa susunan. Terdapat **120** pasukan yang mungkin.
- **Pilih atur (nPr).** Berikan emas, perak dan gangsa kepada 3 daripada 10 orang yang sama. Menukar emas dan perak mengubah hasil. Terdapat **720** susunan podium yang mungkin.

Tanpa pengulangan, tempat pertama mempunyai 10 pilihan, kedua 9 dan ketiga 8. Ini memberikan `10 × 9 × 8 = 720`. Setiap pasukan muncul dalam `3! = 6` susunan, jadi pembahagian dengan 6 memberikan 120. Secara umum, `nPr = n! / (n − r)!` dan `nCr = nPr / r!`. Tanda seru menandakan faktorial, dengan `0! = 1`.

## Bagaimana jika item boleh dipilih lebih daripada sekali?

Hidupkan **Benarkan pengulangan** untuk menggunakan item semula. Kod tiga digit menggunakan angka 0 hingga 9 mempunyai `10³ = 1000` kemungkinan, termasuk 000. Untuk pilihan tersusun rumusnya `n^r`. Untuk pilihan tidak tersusun, seperti tiga skop aiskrim daripada sepuluh perisa, gunakan `C(n + r − 1, r)`. Ini memberikan `C(12, 3) = 220` gabungan perisa.

Memilih sifar item memberikan satu kemungkinan, iaitu pilihan kosong. Semua hasil ialah integer tepat. Salin mana-mana bilangan untuk mengekalkan setiap digit. Untuk mengira kebarangkalian bilangan kejayaan tertentu dalam percubaan bebas, gunakan pilihan binomial dalam [Kalkulator Taburan Kebarangkalian](/ms/tools/probability-distribution-calculator/).
