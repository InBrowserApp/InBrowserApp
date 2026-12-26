## Cari koordinat daripada bearing (azimut) dan jarak

Untuk mengunjurkan titik laluan daripada petunjuk geocaching atau nota lapangan, masukkan latitud mula dahulu, kemudian longitud dalam darjah perpuluhan, contohnya `51.5074, -0.1278`. Jika menggunakan koma perpuluhan, pisahkan kedua-dua nombor dengan koma bernoktah. Tukar [darjah, minit dan saat](../dms-coordinate-converter/) dahulu jika perlu.

Masukkan arah mengikut arah jam dari utara benar. Bearing 0° atau 360° menunjuk utara, 90° timur, 180° selatan dan 270° barat. Bacaan kompas magnet memerlukan pembetulan deklinasi magnet setempat. Pilih unit jarak dan salin destinasi atau gunakannya sebagai mula bahagian seterusnya. Koordinat kekal dalam pelayar.

## Cara titik akhir dikira

Pengiraan mengikuti geodesik pada elipsoid WGS 84. Bermula di `0, 0` dan bergerak ke timur sejauh 111319.49 m sepanjang khatulistiwa membawa anda kira-kira ke `0, 1`. Apabila melintasi meridian 180°, longitud bertukar antara timur dan barat.

Bearing akhir ialah arah perjalanan semasa tiba. Ia boleh berbeza daripada bearing awal kerana meridian bertemu. Pengiraan mengabaikan jalan, ketinggian dan rupa bumi. Untuk jarak permukaan terpendek dan bearing awal antara dua titik diketahui, gunakan [jarak antara koordinat GPS](../latitude-longitude-distance-calculator/).
