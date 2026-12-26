## Tukar koordinat kepada Geohash

Masukkan latitud dahulu dan kemudian longitud dalam darjah perpuluhan. Contohnya, `42.6, -5.6` menghasilkan `ezs42` pada panjang lima aksara. Jika menggunakan koma perpuluhan, masukkan `42,6; -5,6`. Untuk koordinat dalam darjah, minit dan saat, gunakan [penukar latitud dan longitud](/ms/tools/dms-coordinate-converter/) dahulu.

Untuk menyahkod Geohash, tampal kod dan salin pusat atau salah satu sudutnya. Pasangan koordinat sentiasa mengikut susunan **latitud, longitud**. GeoJSON menggunakan susunan sebaliknya. Semua penukaran berlaku dalam pelayar tanpa menghantar koordinat kepada perkhidmatan peta.

## Mengapa titik yang dinyahkod berbeza?

Geohash mengenal pasti sel grid berbentuk segi empat tepat. Menyahkod `ezs42` memberikan pusat `42.60498046875, -5.60302734375`. Semua titik dalam sel berkongsi kod yang sama, jadi titik asal tidak dapat dipulihkan daripada kod sahaja. Sudut barat daya dan timur laut menentukan kotak sempadan.

## Bagaimanakah panjang mempengaruhi ketepatan?

Geohash membahagikan longitud dan latitud secara berselang-seli, bermula dengan longitud. Setiap aksara mengekod lima pembahagian dan membahagikan sel sebelumnya kepada 32 sel yang lebih kecil. Memendekkan kod menghasilkan sel induk yang lebih besar. Saiz yang dipaparkan menganggarkan lebar pada latitud pusat dan tinggi sepanjang meridian menggunakan model bumi sfera. Sel menjadi lebih sempit apabila menghampiri kutub.

Titik yang berdekatan boleh terletak di sisi bertentangan sempadan grid dan mempunyai awalan yang sangat berbeza. Untuk mengukur jarak, gunakan koordinat asal dalam [kalkulator jarak GPS](/ms/tools/latitude-longitude-distance-calculator/).
