## Cari ubin XYZ dari lintang dan bujur

Masukkan koordinat desimal dalam urutan lintang, bujur dan pilih tingkat zoom. Untuk memeriksa entri cache luring, buka tab ubin XYZ dan tempel jalur seperti `18/232798/103246.png`. Kalkulator menggunakan Web Mercator dan tidak pernah meminta gambar peta.

Contohnya, `35.6590699, 139.7006793` di Tokyo pada zoom 18 berada di `18/232798/103246`. Jalur TMS untuk area yang sama adalah `18/232798/158897`. Gunakan [penampil MBTiles](/id/tools/mbtiles-viewer/) atau [penampil PMTiles](/id/tools/pmtiles-viewer/) untuk memeriksa arsip.

## Mengapa baris XYZ dan TMS berbeda?

Pada zoom `z`, dunia memiliki `2^z` kolom dan jumlah baris yang sama. Kolom bertambah ke timur. Baris XYZ dimulai dari tepi utara dan bertambah ke selatan. Kisi TMS Web Mercator global menghitung dari selatan, sehingga `TMS y = 2^z − 1 − XYZ y`.

Quadkey mengodekan jalur melalui empat kuadran per tingkat. Panjangnya sama dengan zoom. Pertahankan nol di depan. Pada zoom nol satu-satunya ubin adalah `0/0/0` dan quadkey kosong.

## Cara membaca batas

Pusat adalah titik tengah dalam ruang proyeksi yang dikonversi ke lintang dan bujur. Kotak batas mencantumkan derajat WGS84 dalam urutan barat, selatan, timur, utara. Untuk meter terproyeksi, gunakan [pengubah koordinat](/id/tools/epsg-coordinate-transformer/).

Pada batas internal, ubin di timur atau selatan yang dipilih. Bujur −180° menggunakan kolom pertama dan +180° kolom terakhir. Lintang di luar sekitar ±85,051129° dipotong ke persegi Web Mercator. Lihat [rumus ubin OpenStreetMap](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).
