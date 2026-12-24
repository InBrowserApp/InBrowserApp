## Berapa jauh dua koordinat GPS?

Tampal setiap pasangan dalam urutan **latitud, longitud** menggunakan darjah perpuluhan. Utara dan timur adalah positif; gunakan tanda negatif untuk selatan atau barat. Contohnya London terletak berhampiran `51.5074, -0.1278`. Apabila menggunakan koma perpuluhan, pisahkan nilai dengan koma bernoktah seperti `51,5074; -0,1278`. Untuk darjah, minit dan saat, gunakan [penukar koordinat](/ms/tools/dms-coordinate-converter/) dahulu.

## Jarak pada elipsoid WGS 84

Pengiraan mengikuti laluan terpendek pada elipsoid WGS 84, model Bumi yang sedikit leper di kutub. Pengiraan haversine menggunakan sfera, jadi hasilnya mungkin berbeza. Jarak tidak termasuk altitud, rupa bumi atau lencongan jalan. Koordinat kekal dalam pelayar anda.

Dari `0, 0` ke `0, 1` sepanjang khatulistiwa, jaraknya kira-kira **111.319 km**. Bearing awal ialah **90°** dan titik tengah ialah `0, 0.5`. Satu batu antarabangsa ialah 1,609.344 meter dan satu batu nautika ialah 1,852 meter.

## Bearing dan titik tengah geografi

Bearing awal diukur mengikut arah jam dari utara benar di titik mula dan boleh berubah sepanjang laluan. Tukar titik untuk mencari bearing pulang. Di kutub, longitud yang dimasukkan digunakan sebagai rujukan bearing.

Titik tengah berada di separuh laluan permukaan. Contohnya, dari `0, 179` ke `0, -179`, titik tengah berada pada meridian 180°. Memuratakan longitud akan meletakkannya di seberang Bumi. Bagi sesetengah pasangan titik, termasuk antipod, beberapa laluan terpendek mungkin wujud.
