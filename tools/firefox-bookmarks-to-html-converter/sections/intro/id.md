## Temukan cadangan

Buka folder profil Firefox melalui `about:support`, lalu cari berkas seperti `bookmarks-2026-04-15_120_example.jsonlz4` di `bookmarkbackups`. Salin cadangan sebelum memulai. Cadangan manual `.json` juga dapat digunakan; `recovery.jsonlz4` adalah berkas sesi berisi tab dan tidak dapat digunakan.

## Konversi dan impor

Pilih atau letakkan cadangan, periksa jumlah dan pratinjau, lalu unduh HTML. Pratinjau menampilkan hingga 20 tautan; semua tautan yang didukung, termasuk duplikat dan hierarki folder, dipertahankan. Di Firefox pilih **Kelola Markah → Impor dan Cadangan → Impor Markah dari HTML**. [Impor HTML](https://support.mozilla.org/id/kb/import-bookmarks-html-file) menambahkan markah, sedangkan [Pulihkan](https://support.mozilla.org/id/kb/restore-bookmarks-from-backup-or-move-them) mengganti kumpulan saat ini. Impor dua kali dapat membuat duplikat. HTML juga dapat diimpor di Chrome atau Edge.

## Isi yang dipertahankan

Urutan folder, judul, alamat HTTP dan HTTPS serta tanggal pembuatan Firefox yang valid dipertahankan. Pemisah, pencarian internal, skema URL lain dan tautan berisi kredensial dilewati; tag, kata kunci dan ikon tidak disertakan. Pemrosesan berlangsung secara lokal. Jaga privasi kedua berkas karena alamat mungkin berisi informasi pribadi atau token akses.

Untuk meninjau di spreadsheet, gunakan HTML yang diunduh dengan [Markah ke CSV](../bookmarks-to-csv-converter/). Untuk berkas Chromium `Bookmarks` atau `Bookmarks.bak`, gunakan [Markah Chrome ke HTML](../chrome-bookmarks-to-html-converter/).
