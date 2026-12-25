## Gunakan SVG sebagai latar CSS

Tampal elemen `<svg>`, pilih `background-image` dan salin pengisytiharan itu ke dalam peraturan CSS. Penukar menambah ruang nama SVG jika akar tiadanya. Pratonton menunjukkan imej sumber sebelum saiz atau topeng halaman digunakan.

Cuba ikon contoh pada butang. Tetapkan `background-repeat: no-repeat;`, `background-position: center;` dan `background-size: 24px 24px;` untuk memaparkan satu ikon di tengah. Kekalkan `viewBox` SVG supaya skalanya seperti yang dimaksudkan.

## Mengapa URL data mengandungi %23?

URL data membenamkan imej dalam helaian gaya. Bahagian selepas `data:image/svg+xml,` ialah UTF-8 yang dikodkan dengan peratus. Aksara `#` menandakan permulaan fragmen URL, jadi warna seperti `#2563eb` menjadi `%232563eb`. Tanda petikan dan pemisah baris juga dikodkan. Pilih URL data jika anda hanya memerlukan URL tanpa sifat CSS atau pembalut `url()`.

## Tukar warna ikon dengan topeng

SVG yang dimuatkan sebagai latar ialah imej berasingan dan tidak mewarisi warna teks di sekelilingnya. Untuk ikon satu warna, salin `mask-image` ke elemen yang mempunyai lebar dan tinggi. Tambah `background-color: currentColor;`, `mask-size: contain;` dan `mask-repeat: no-repeat;`. Kawasan legap memaparkan warna elemen dan kawasan lutsinar menyembunyikannya.

Ikon kecil yang lengkap dengan sendirinya paling sesuai. Fon luaran dan imej berpaut mungkin tidak tersedia dalam mod imej. Pengekodan tidak membuang skrip atau menjadikan SVG yang tidak dipercayai selamat untuk dimasukkan ke dalam HTML. Gunakan [pengoptimum SVG](/ms/tools/svg-optimizer/) untuk mengecilkan sumber atau [penukar fail kepada data URI](/ms/tools/file-to-data-uri-converter/) untuk URL fail Base64.
