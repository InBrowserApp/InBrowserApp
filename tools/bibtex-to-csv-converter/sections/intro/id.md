## Buka berkas BibTeX di Excel atau Google Sheets

Ekspor pustaka dari Zotero atau JabRef sebagai berkas `.bib` UTF-8, atau gunakan bibliografi dari proyek LaTeX. Letakkan berkas di sini, periksa pratinjau, lalu unduh CSV. Impor dengan koma sebagai pemisah. Atur kolom pengenal sebagai teks untuk mempertahankan angka nol di depan.

Setiap entri menjadi satu baris sesuai urutan semula. Kunci sitasi yang berulang tetap berada pada baris terpisah. Konverter berjalan di browser dan menerima berkas hingga 10 MiB serta tabel hingga satu juta sel.

## Apa yang terjadi pada bidang BibTeX?

Untuk entri yang diawali `@article{parks2024,`, dua kolom pertama adalah `citation_key` dengan nilai `parks2024` dan `entry_type` dengan nilai `article`. Nama bidang menjadi judul kolom huruf kecil. Bidang seperti `author = {Lee, Kim and Costa, Ana}` menjadi satu sel berisi **Lee, Kim and Costa, Ana**. Bidang yang tidak ada dibiarkan kosong.

Kurung kurawal atau tanda kutip luar dihapus dari nilai sederhana. Kurung kurawal dalam, perintah LaTeX, nama makro, dan ekspresi yang digabungkan dengan `#` dipertahankan sebagai teks. Konverter melewati komentar, definisi `@string`, dan blok `@preamble`. Makro tidak diperluas dan bidang tidak diwarisi dari entri lain. Apostrof di depan melindungi teks yang mungkin dianggap sebagai rumus oleh spreadsheet.

## Saring referensi untuk tinjauan pustaka

Saring berdasarkan tahun atau kata kunci, tambahkan kolom keputusan penyaringan, dan gunakan [Penghapus Duplikat CSV](../csv-duplicate-remover/) untuk memeriksa DOI yang berulang. Periksa catatan dan jalur lampiran sebelum berbagi. Simpan bibliografi asli untuk sitasi.

Untuk ekspor RIS, gunakan [Konverter RIS ke CSV](../ris-to-csv-converter/). Untuk membuat daftar referensi berformat, gunakan [Konverter Bibliografi](../bibliography-converter/).
