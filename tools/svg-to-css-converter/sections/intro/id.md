## Gunakan SVG sebagai latar CSS

Tempel elemen `<svg>`, pilih `background-image`, lalu salin deklarasinya ke aturan CSS. Konverter menambahkan namespace SVG jika root belum memilikinya. Pratinjau menampilkan gambar sumber sebelum ukuran atau mask dari halaman diterapkan.

Coba ikon contoh pada tombol. Atur `background-repeat: no-repeat;`, `background-position: center;`, dan `background-size: 24px 24px;` untuk menampilkan satu ikon di tengah. Pertahankan `viewBox` SVG agar ukurannya berubah sesuai keinginan.

## Mengapa URL data berisi %23?

URL data menyematkan gambar dalam stylesheet. Bagian setelah `data:image/svg+xml,` adalah UTF-8 yang dikodekan dengan persen. Karakter `#` menandai awal fragmen URL, sehingga warna seperti `#2563eb` menjadi `%232563eb`. Tanda kutip dan pemisah baris juga dikodekan. Pilih URL data jika hanya memerlukan URL tanpa properti CSS atau pembungkus `url()`.

## Ubah warna ikon dengan mask

SVG yang dimuat sebagai latar adalah gambar terpisah dan tidak mewarisi warna teks di sekitarnya. Untuk ikon satu warna, salin `mask-image` ke elemen yang memiliki lebar dan tinggi. Tambahkan `background-color: currentColor;`, `mask-size: contain;`, dan `mask-repeat: no-repeat;`. Area buram menampilkan warna elemen dan area transparan menyembunyikannya.

Ikon kecil yang mandiri paling cocok. Font eksternal dan gambar tertaut mungkin tidak tersedia dalam mode gambar. Pengodean tidak menghapus skrip atau membuat SVG yang tidak tepercaya aman disisipkan ke HTML. Gunakan [pengoptimal SVG](/id/tools/svg-optimizer/) untuk memperkecil sumber atau [konverter berkas ke data URI](/id/tools/file-to-data-uri-converter/) untuk URL berkas Base64.
