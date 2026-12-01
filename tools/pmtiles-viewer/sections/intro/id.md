## Cara membuka berkas PMTiles

Pilih atau seret berkas lokal `.pmtiles` untuk membuka petanya. Penampil menampilkan peta di sekitar titik tengah yang tersimpan dalam arsip atau menyesuaikan tampilan dengan batas cakupannya. Geser peta dan ubah tingkat zoom untuk menjelajahi tile. Gunakan **Tampilkan seluruh cakupan** untuk kembali ke area dalam berkas atau coba contoh untuk melihat lapisan dan atribut yang bisa diperiksa.

## Yang bisa dilihat dalam pratinjau

PMTiles v3 menyimpan tile peta dalam satu berkas. Anda bisa melihat tile raster PNG, JPEG, WebP, dan AVIF atau memeriksa Mapbox Vector Tiles (MVT) dan MapLibre Vector Tiles (MLT). Penampil menggunakan gaya dasar untuk data vektor. Tampilkan atau sembunyikan lapisan untuk melihat kelompok fitur tertentu, lalu pilih fitur untuk memeriksa atributnya.

## Cara memeriksa arsip sebelum menerbitkannya

Periksa batas geografis, format tile, dan rentang zoom yang tersimpan untuk memastikan area dan tingkat detailnya sesuai. Rentang zoom berlaku untuk arsip secara keseluruhan. Beberapa area mungkin kosong atau memiliki lebih sedikit tingkat zoom jika tile-nya tidak disertakan saat ekspor. Arsip dapat berisi data tanpa kompresi atau data yang dikompresi dengan gzip.

## Cara tile dibaca sesuai kebutuhan

Penampil membaca indeks PMTiles dan mengambil tile yang dibutuhkan dari berkas saat Anda menjelajahi peta. Peta dapat ditampilkan tanpa memuat seluruh arsip ke memori. Berkas tetap di browser Anda dan pratinjau menggunakan tile dari arsip tanpa meminta peta dasar terpisah.
