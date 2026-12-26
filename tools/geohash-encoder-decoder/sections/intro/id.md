## Ubah koordinat menjadi Geohash

Masukkan lintang terlebih dahulu, lalu bujur, dalam derajat desimal. Contohnya, `42.6, -5.6` menghasilkan `ezs42` pada panjang lima karakter. Jika menggunakan koma desimal, masukkan `42,6; -5,6`. Untuk koordinat dalam derajat, menit, dan detik, gunakan [konverter lintang dan bujur](/id/tools/dms-coordinate-converter/) terlebih dahulu.

Untuk mendekode Geohash, tempel kode dan salin pusat atau salah satu sudutnya. Pasangan koordinat selalu berurutan **lintang, bujur**. GeoJSON menggunakan urutan sebaliknya. Semua konversi berlangsung di browser tanpa mengirim koordinat ke layanan peta.

## Mengapa titik hasil dekode berbeda?

Geohash menunjukkan sel kisi berbentuk persegi panjang. Dekode `ezs42` menghasilkan pusat `42.60498046875, -5.60302734375`. Semua titik di dalam sel memiliki kode yang sama, sehingga titik asal tidak dapat dipulihkan hanya dari kode. Sudut barat daya dan timur laut menentukan kotak pembatas.

## Bagaimana panjang memengaruhi presisi?

Geohash membagi bujur dan lintang secara bergantian, dimulai dari bujur. Setiap karakter mengodekan lima pembagian dan membagi sel sebelumnya menjadi 32 sel yang lebih kecil. Memendekkan kode menghasilkan sel induk yang lebih besar. Ukuran yang ditampilkan memperkirakan lebar pada lintang pusat dan tinggi sepanjang meridian menggunakan model bumi berbentuk bola. Sel makin sempit mendekati kutub.

Titik yang berdekatan dapat berada di sisi berlawanan dari batas kisi dan memiliki awalan yang sangat berbeda. Untuk mengukur jarak, gunakan koordinat asli di [kalkulator jarak GPS](/id/tools/latitude-longitude-distance-calculator/).
