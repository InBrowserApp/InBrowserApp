## Gabungkan ikon SVG menjadi satu sprite

Pilih dua atau lebih berkas SVG, atau coba contoh yang tersedia. Alat ini menempatkan setiap ikon dalam elemen `<symbol>` dan menyarankan ID simbol yang unik berdasarkan nama berkas. ViewBox dan rasio aspek tiap ikon tetap sama. Nama referensi internal diubah agar gradien, mask, dan jalur kliping antarikon tidak bertabrakan. Periksa pratinjau dan hapus ikon yang tidak ingin disertakan.

## Unduh sprite dan gunakan kembali ikon dalam HTML

Unduh `sprite.svg` dan tempatkan berkas di situs yang sama dengan HTML Anda. Gunakan tombol salin di samping ikon untuk mendapatkan elemen `<svg>` dengan referensi `<use>` seperti `sprite.svg#home`. Sesuaikan jalur berkas, lebar, dan tinggi dengan halaman Anda. Cuplikan hasil salinan menandai ikon sebagai dekorasi. Jika ikon menyampaikan makna tersendiri, beri label teks pada elemen SVG terluar dan hapus `aria-hidden`.

## Siapkan SVG untuk kumpulan ikon yang dapat digunakan ulang

Gunakan ikon SVG mandiri dengan `viewBox` atau dimensi yang ditentukan secara eksplisit. Aturan CSS statis dapat dipindahkan ke elemen terkait sebagai gaya sebaris. Jika gaya bergantung pada kueri media atau interaksi, ubah menjadi atribut SVG statis atau gaya sebaris sebelum menambahkan ikon. Skrip, metadata editor, dan HTML yang disematkan akan diabaikan. Berkas diproses di peramban Anda.
