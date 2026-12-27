## Cara membuka file RIS di Excel

Ekspor referensi dari basis data penelitian atau pengelola referensi seperti Zotero atau EndNote. Pilih RIS dan sertakan abstrak serta kata kunci jika diperlukan untuk penyaringan. Jatuhkan file UTF-8 di sini, periksa pratinjau, lalu unduh CSV. Di Excel atau Google Sheets, impor sebagai file berpisah koma. Atur kolom pengenal dan tanggal sebagai teks untuk mempertahankan nol di depan dan tanggal asli.

Setiap referensi menjadi satu baris, termasuk duplikat. Konverter berjalan secara lokal dan tidak mencari metadata yang hilang. Batas file 10 MiB dan batas tabel satu juta sel.

## Apa arti judul kolom?

CSV mempertahankan tag RIS dua karakter asli sebagai judul. Rekaman dimulai dengan `TY` (jenis) dan diakhiri `ER`; `ER` menandai batas dan tidak memiliki kolom. Bidang umum mencakup `TI` untuk judul, `AU` penulis, `PY` tanggal publikasi, `DO` DOI, `AB` abstrak, dan `KW` kata kunci.

Misalnya dua baris `AU` berisi **Lee, Kim** dan **Costa, Ana** menjadi **Lee, Kim | Costa, Ana** dalam satu sel. Baris lanjutan digabung dengan spasi. Bidang yang hilang dibiarkan kosong. Tag alternatif seperti `TI` dan `T1` tetap menjadi kolom terpisah meskipun pratinjau menunjukkan keduanya sebagai judul. Apostrof di depan melindungi teks yang mungkin dibaca spreadsheet sebagai rumus.

## Menyiapkan tinjauan pustaka

Urutkan spreadsheet berdasarkan tahun atau tambahkan kolom keputusan penyertaan dan catatan. Simpan file RIS sebagai pustaka referensi asli. Untuk BibTeX atau sitasi berformat, gunakan [Konverter Bibliografi](/id/tools/bibliography-converter/). Untuk meninjau DOI berulang sebelum penyaringan, coba [Penghapus Duplikat CSV](/id/tools/csv-duplicate-remover/).
