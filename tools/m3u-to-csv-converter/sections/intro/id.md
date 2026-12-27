## Ubah daftar putar menjadi spreadsheet

Buka file M3U atau M3U8 UTF-8 untuk meninjau sepuluh entri pertama. Unduh CSV untuk mengurutkan trek menurut durasi, memeriksa jalur duplikat, atau membandingkan grup kanal di Excel atau LibreOffice. Setiap baris tidak kosong yang tidak dimulai dengan `#` memberikan lokasi. Urutan dan entri berulang tetap ada.

Misalnya `#EXTINF:183,Evening walk` diikuti `Music/walk.flac`, baris berisi judul Evening walk, jalur relatif itu, dan durasi 183 detik. Jalur tanpa metadata meninggalkan judul dan durasi kosong. Gunakan [konverter jalur M3U](/id/tools/m3u-path-converter/) untuk memperbarui nama folder setelah memindahkan file.

## Bidang IPTV apa yang disertakan?

CSV menggunakan tujuh kolom. `title`, `location`, `group`, dan `duration_seconds` diikuti `tvg-id`, `tvg-name`, dan `tvg-logo`. Judul dapat mengandung koma. Durasi negatif seperti `-1` berarti panjang tidak diketahui dan durasi kosong. URL logo diekspor sebagai teks.

Konverter membaca `group-title` pada entri dan mendukung `#EXTGRP` untuk serangkaian kanal. Direktif grup kosong atau judul grup eksplisit mengakhiri pengelompokan sebelumnya. Opsi pemutar dan komentar lain dihilangkan. Manifes HLS dengan direktif `#EXT-X-` menjelaskan stream dan tidak dapat dikonversi di sini. Kanal dalam daftar biasa masih dapat menunjuk URL HLS.

## Buka CSV di Excel

Impor CSV sebagai UTF-8 dengan pemisah koma. Atur kolom ID dan lokasi sebagai teks untuk menjaga nol di depan dan mencegah konversi otomatis. Sel mirip rumus dilindungi dengan apostrof. Periksa jalur pribadi dan token akses sebelum berbagi. File tetap di browser dan alamat media tidak dihubungi.

Gunakan [editor CSV](/id/tools/csv-editor/) untuk menghapus kolom sensitif atau [konverter CSV ke XLSX](/id/tools/csv-to-xlsx-converter/) untuk membuat buku kerja.
