## Konversi arsip MBTiles ke PMTiles v3

Buka berkas `.mbtiles` dan unduh arsip `.pmtiles` hasil konversi. Periksa format dan jumlah tile, rentang zoom, serta ukuran keluaran sebelum mengunduh. Gunakan peta pelabuhan contoh untuk melihat cara kerja konversi. Arsip diproses di perangkat Anda.

## Pertahankan tile peta yang sudah ada

Konverter mengubah cara tile dikemas sambil mempertahankan isi dan cakupan peta. Format yang didukung adalah tile vektor MVT dan tile raster PNG, JPEG, WebP, atau AVIF. Atribusi, informasi lapisan vektor, dan metadata peta lainnya juga dipertahankan. Gunakan arsip dengan satu format tile, ukuran maksimal 128 MiB, paling banyak 100.000 tile, dan tingkat zoom 0 hingga 26.

## Gunakan berkas PMTiles di web

PMTiles menyimpan indeks dan data tile peta dalam satu berkas. Jika host mendukung permintaan rentang byte melalui HTTP, alat peta seperti MapLibre dapat meminta data hanya untuk tile yang terlihat. Buka hasilnya di Penampil PMTiles untuk memeriksa arsip sebelum menerbitkannya.
