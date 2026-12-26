## Cara mengekstrak angka dari teks

Tempel teks dari lembar kerja, daftar produk, atau pesan. **Deretan angka** mengambil setiap rangkaian digit yang berurutan, termasuk di tengah kata. Misalnya, `A007 B12 A007` menghasilkan `007`, `12`, dan `007` pada baris terpisah. Aktifkan **Hapus duplikat** untuk menyimpan hanya kemunculan pertama dari setiap hasil yang persis sama. Kode `007` dan `7` tetap berbeda.

## Mempertahankan tanda dan angka desimal

Pilih **Titik desimal** untuk `-1,234.50` atau **Koma desimal** untuk `-1.234,50`. Tanda baca lainnya dapat memisahkan ribuan dalam kelompok tiga digit. Spasi memisahkan bilangan. Dalam mode titik desimal, `1,234` dihitung sebagai satu bilangan. Untuk mendapat dua bilangan, tulis `1, 234` atau pilih deretan angka.

Tanda tepat sebelum bilangan dipertahankan kecuali jika ada huruf atau digit tepat sebelum tanda itu. Misalnya, `A-12` menghasilkan `12` dan `3-5` menghasilkan `3` serta `5`. Tanggal, pecahan, dan notasi ilmiah tidak ditafsirkan secara khusus. Jadi, `2e3` menghasilkan `2` dan `3`. Gunakan [Ekstraktor Nomor Telepon](../phone-number-extractor/) agar nomor telepon tetap utuh.

## Menyalin kolom atau mengunduh berkas teks

Daftar mempertahankan digit, pemisah, dan urutan asli. Atur format kolom tujuan menjadi teks sebelum menempelkan hasil agar nol di depan dan ID panjang tetap utuh. Gunakan [Konverter Daftar dengan Pemisah Koma](../comma-separated-list-converter/) untuk menyusun hasil dalam satu baris. Semua proses berlangsung di peramban.
