## Cara memecah berkas menjadi beberapa bagian

Pilih satu berkas di **Pecah berkas** dan tentukan ukuran maksimum bagian. Berkas 250 MiB yang dipecah dengan ukuran 100 MiB menghasilkan dua bagian 100 MiB dan satu bagian 50 MiB. Unduh bagian satu per satu, atau gunakan **Unduh bagian sebagai ZIP** untuk menyimpannya bersama. Ekstrak ZIP untuk mendapatkan bagian terpisah yang akan dikirim.

## Cara menggabungkan bagian berkas bernomor

Buka **Gabungkan bagian** dan pilih semua bagian dari satu berkas. Alat membaca nomor bagian dari nama berkas dan mengurutkannya secara numerik. Alat mendukung nama seperti `backup.bin.part001-of-003` dan akhiran nomor sederhana seperti `backup.bin.001`. Setelah lengkap, pilih **Unduh berkas gabungan** untuk mendapatkan kembali `backup.bin`.

## Periksa kelengkapan bagian

Pertahankan setiap nama berkas yang dihasilkan beserta nomor dan jumlah totalnya. Dalam set tiga bagian, `backup.bin.part001-of-003` dan `backup.bin.part002-of-003` memberi tahu alat bahwa bagian 3 hilang. Nama bagian dengan akhiran sederhana `.001` menunjukkan urutannya. Saat menggabungkan format ini, pilih seluruh bagian, termasuk bagian terakhir. Pemecahan dan penggabungan bekerja dengan byte mentah dan berjalan di perangkat Anda.
