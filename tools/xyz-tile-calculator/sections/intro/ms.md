## Cari jubin XYZ daripada latitud dan longitud

Masukkan koordinat perpuluhan mengikut urutan latitud, longitud dan pilih tahap zum. Untuk menyemak entri cache luar talian, beralih ke tab jubin XYZ dan tampal laluan seperti `18/232798/103246.png`. Kalkulator menggunakan Web Mercator dan tidak pernah meminta imej peta.

Contohnya, `35.6590699, 139.7006793` di Tokyo pada zum 18 berada dalam `18/232798/103246`. Laluan TMS bagi kawasan yang sama ialah `18/232798/158897`. Gunakan [pemapar MBTiles](/ms/tools/mbtiles-viewer/) atau [pemapar PMTiles](/ms/tools/pmtiles-viewer/) untuk memeriksa arkib.

## Mengapa baris XYZ dan TMS berbeza?

Pada zum `z`, dunia mempunyai `2^z` lajur dan bilangan baris yang sama. Lajur bertambah ke timur. Baris XYZ bermula di pinggir utara dan bertambah ke selatan. Grid TMS Web Mercator global mengira dari selatan, jadi `TMS y = 2^z − 1 − XYZ y`.

Quadkey mengekod laluan melalui empat kuadran setiap tahap. Panjangnya sama dengan zum. Kekalkan sifar di hadapan. Pada zum sifar satu-satunya jubin ialah `0/0/0` dan quadkey kosong.

## Cara membaca sempadan

Pusat ialah titik tengah dalam ruang unjuran yang ditukar kepada latitud dan longitud. Kotak sempadan menyenaraikan darjah WGS84 mengikut urutan barat, selatan, timur, utara. Untuk meter terunjur, gunakan [penukar koordinat](/ms/tools/epsg-coordinate-transformer/).

Pada sempadan dalaman, jubin di timur atau selatan dipilih. Longitud −180° menggunakan lajur pertama dan +180° lajur terakhir. Latitud melebihi sekitar ±85.051129° dipotong kepada segi empat Web Mercator. Lihat [formula jubin OpenStreetMap](https://wiki.openstreetmap.org/wiki/Slippy_map_tilenames).
