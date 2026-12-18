## Menghitung digit periksa yang hilang

Pilih format nomor lengkap. Tempel satu pengenal per baris, termasuk nol di depan. Misalnya, pilih **GTIN-13 (EAN-13) / GLN** dan masukkan `400638133393`. Kalkulator menambahkan `1` sehingga menjadi `4006381333931`. Masukkan nomor lengkap untuk memeriksa digit terakhirnya.

Nomor 12 digit dapat berupa UPC-A lengkap atau 12 digit pertama EAN-13. Format yang dipilih menentukan operasinya. Periksa setiap format secara terpisah jika daftar berisi berbagai format.

## Format GS1 mana yang harus dipilih?

- **GTIN-8 (EAN-8)**: 7 digit dan satu digit periksa. UPC-E terkompresi memakai aturan berbeda.
- **GTIN-12 (UPC-A)**: 11 digit dan satu digit periksa.
- **GTIN-13 (EAN-13)** dan **GLN**: 12 digit dan satu digit periksa. GLN mengidentifikasi pihak atau lokasi.
- **GTIN-14**: 13 digit dan satu digit periksa, sering untuk satu kotak produk.
- **SSCC**: 17 digit dan satu digit periksa untuk unit logistik seperti palet. Jangan sertakan pengenal aplikasi `(00)`.

## Cara kerja digit periksa GS1

Mulai dari digit paling kanan **sebelum** digit periksa, kalikan secara bergantian dengan 3 dan 1, lalu jumlahkan hasilnya. Untuk `400638133393`, jumlahnya 89. Tambahkan 1 untuk mencapai 90, kelipatan sepuluh berikutnya. Jika jumlah sudah berakhir dengan nol, digit periksanya 0.

Ketidakcocokan bisa berasal dari posisi mana pun. Bandingkan seluruh nomor dengan sumber sebelum mengubahnya. Checksum yang benar tidak membuktikan bahwa GS1 menerbitkan nomor tersebut atau bahwa nomor itu milik perusahaan tertentu.

Saat menempelkan hasil ke spreadsheet, format kolom tujuan sebagai teks agar nol di depan dan nomor panjang tetap terjaga. Gunakan [Pembuat Barcode](/id/tools/barcode-generator/) untuk membuat barcode atau [Parser Barcode GS1](/id/tools/gs1-barcode-parser/) untuk memisahkan bidang dari hasil pemindaian.
