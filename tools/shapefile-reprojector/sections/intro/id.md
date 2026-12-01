## Cara memproyeksikan ulang Shapefile

Buka satu atau beberapa ZIP yang berisi Shapefile, atau pilih berkas .shp, .dbf, .shx, dan .prj sekaligus. Satukan berkas pendamping yang memiliki nama dasar sama. Kosongkan “CRS asal” untuk memakai .prj dari tiap set data. Jika .prj tidak ada atau keliru, masukkan sendiri CRS asal. Pilih CRS tujuan, lalu pilih “Proyeksikan ulang set data”.

## Apa yang berubah pada hasil

Proyeksi ulang mengubah koordinat X dan Y, memperbarui indeks geometri, dan menyimpan sistem koordinat tujuan ke .prj baru. Alat ini mempertahankan atribut .dbf, pengodean .cpg, serta nilai Z dan M. Anda bisa memilih kode EPSG, string PROJ, atau definisi WKT untuk CRS horizontal yang didukung.

## Cara menggunakan ZIP yang diunduh

Unduh ZIP untuk satu set data atau untuk seluruh kumpulan. Ekstrak arsip, lalu buka .shp bersama berkas pendampingnya di perangkat lunak GIS. Berkas yang berhasil diproyeksikan ulang tetap tersedia jika set data lain memerlukan CRS asal yang berbeda. Proyeksi ulang dan pembuatan ZIP berjalan di browser Anda.
