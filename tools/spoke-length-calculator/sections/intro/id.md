## Mengukur pelek dan hub

Gunakan milimeter untuk semua ukuran. **Diameter efektif pelek (ERD)** adalah diameter antara ujung dua jari-jari yang berseberangan pada kedalaman yang diinginkan. Periksa apakah angka dari produsen pelek sudah memperhitungkan nipel dan ring yang akan digunakan. Untuk mengukurnya, pasang dua jari-jari dengan panjang diketahui pada lubang pelek yang berseberangan, putar nipel sampai kedalaman yang diinginkan, tarik kedua jari-jari saling mendekat, lalu tambahkan jarak antara bagian dalam tekukannya ke jumlah panjang kedua jari-jari.

Ukur **diameter lingkaran lubang flens (PCD)** antara pusat lubang jari-jari yang berseberangan pada flens yang sama. Diameter lubang adalah lebar satu lubang. Untuk setiap sisi, ukur sepanjang as dari titik tengah antara kedua bidang kontak dropout hub ke bidang tengah flens tersebut. Kaset belakang sering membuat ruang di sisi kanan lebih sempit.

## Roda 32 jari-jari dengan tiga silangan

Dengan ERD 600 mm dan lubang hub 2,6 mm, masukkan 32 jari-jari dan 3 silangan pada setiap sisi. Flens kiri dengan PCD 58 mm dan jarak pusat 35 mm menghasilkan **290,9 mm**. Di kanan, PCD 52 mm dan jarak 18 mm menghasilkan **290,3 mm**. Setiap sisi memerlukan 16 jari-jari.

Untuk setiap sisi, tetapkan `R = ERD / 2`, `r = PCD / 2`, `d` sebagai jarak pusat dan `h` sebagai diameter lubang hub. Sudut dalam derajat adalah `a = 360 × silangan / jari-jari per sisi`. [Aturan cosinus](/id/tools/triangle-calculator/) memberikan jarak dalam bidang. Dengan memasukkan jarak aksial dan mengurangi jari-jari lubang, hasilnya `√(R² + r² − 2Rr cos(a) + d²) − h/2`.

## Memilih panjang untuk dipesan

Perhitungan mengasumsikan lubang berjarak sama dan pola anyaman berselang-seling biasa. Nol silangan berarti pola radial. Bahkan pola dalam batas perhitungan 90° dapat mengganggu kepala jari-jari di sebelahnya. Ikuti batasan produsen hub, terutama untuk rem cakram dan roda penggerak.

Bandingkan hasil dengan ukuran yang tersedia dan periksa keterikatan ulir nipel sebelum membulatkan. Hub straight-pull, pelek offset, dan jumlah jari-jari yang tidak sama memerlukan geometri berbeda. Untuk membandingkan rasio transmisi, gunakan [kalkulator gigi sepeda](/id/tools/bike-gear-calculator/).
