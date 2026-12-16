## Cara menerapkan filter CSS pada gambar

Atur penggeser pada contoh atau pilih PNG, JPEG, atau WebP diam dari perangkat. Gambar tetap di browser Anda. Beralih ke gambar asli untuk membandingkan efek, lalu salin deklarasi ke aturan CSS gambar. Berkas asli tetap tidak berubah.

Untuk thumbnail produk yang lebih hidup, coba `filter: contrast(110%) saturate(125%);`. Untuk menampilkan gambar monokrom hingga diarahkan kursor, terapkan `filter: grayscale(100%);` pada gambar dan `filter: none;` saat hover. Pastikan informasi penting tetap terlihat tanpa hover pada layar sentuh.

## Mengapa urutan filter penting?

Browser menerapkan fungsi dari kiri ke kanan. Misalnya, `grayscale(100%) sepia(100%)` menghasilkan warna cokelat hangat. Membalik urutan menghasilkan gambar skala abu-abu. Generator menggunakan urutan yang ditampilkan pada kontrol dan menghilangkan pengaturan netral. Reset mengembalikan `filter: none;`.

Kecerahan, kontras, dan saturasi tidak berubah pada 100%. Nilai lebih tinggi meningkatkan efek. Rotasi rona menggeser warna dengan sudut, sedangkan blur menggunakan piksel CSS. Tepi buram dapat melampaui gambar. Pratinjau memotongnya di bingkai.

## Apa yang dipengaruhi filter CSS?

Filter pada kontainer juga memengaruhi teks dan anaknya. Targetkan gambar itu sendiri agar keterangan tetap tajam. Untuk memburamkan area di belakang panel tembus cahaya, gunakan `backdrop-filter` pada panel. Efek CSS dapat dibalik, jadi jangan gunakan blur untuk menyembunyikan informasi pribadi.

Untuk menyimpan piksel yang disesuaikan sebagai PNG, gunakan [Pengatur Kecerahan dan Kontras Gambar](/id/tools/image-brightness-contrast/). Untuk mengubah bentuk tepi yang terlihat, coba [Generator CSS Clip-Path](/id/tools/css-clip-path-generator/).
