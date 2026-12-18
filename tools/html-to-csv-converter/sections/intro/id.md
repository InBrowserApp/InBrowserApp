## Ekstrak tabel dari halaman web

Salin tabel di browser dan tempel ke kotak sumber. Jika clipboard berisi HTML, konverter menggunakan markup tersebut. Jika hanya teks biasa yang muncul, salin elemen `<table>` dari sumber halaman atau buka file HTML UTF-8 yang disimpan. Alamat web saja tidak akan memuat halaman.

Pilih tabel jika ada lebih dari satu. Pratinjau menampilkan hingga 10 baris. Salin atau unduh seluruh tabel yang dipilih, termasuk baris judul. Unduhan menyertakan tanda urutan byte UTF-8 agar spreadsheet mengenali teks non-Inggris.

## Cara sel tabel menjadi bidang CSV

Setiap `<tr>` menjadi baris. Sel berisi `Teh, hijau` yang diikuti jumlah `2` menjadi `"Teh, hijau","2"`. Tanda kutip ganda dalam nilai digandakan. Pergantian baris dari `<br>` tetap berada dalam bidang yang dikutip. Gunakan [editor CSV](/id/tools/csv-editor/) untuk memeriksa atau mengubah nilai.

Sel gabungan menyimpan teks di posisi kiri atas. Posisi lain yang dicakup `rowspan` atau `colspan` kosong. Baris pendek dilengkapi bidang kosong. Tabel bersarang didaftarkan terpisah dan teksnya tidak disertakan dalam tabel induk.

## Apa yang diekspor?

Konverter membaca struktur HTML secara lokal. Konverter tidak menjalankan skrip, mengambil gambar, atau menerapkan CSS. Elemen dengan atribut `hidden` dilewati. Tautan menyumbangkan teksnya. Warna, rumus, dan kontrol interaktif tidak direproduksi.

Nilai yang tampak seperti rumus spreadsheet diawali apostrof. Periksa data yang tidak tepercaya sebelum membukanya dan impor pengenal sebagai teks untuk mempertahankan nol di depan. Untuk konversi sebaliknya, gunakan [CSV ke tabel HTML](/id/tools/csv-to-html-table-converter/).
