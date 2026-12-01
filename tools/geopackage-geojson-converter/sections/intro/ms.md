## Tukar GeoPackage kepada GeoJSON

Buka fail `.gpkg` dan pilih lapisan vektor atau jadual atribut. Alat ini mempratonton ciri ruang pada peta dan menyediakan data pilihan sebagai GeoJSON FeatureCollection. Koordinat lapisan yang disokong ditukar kepada longitud dan latitud WGS 84. Jadual atribut dieksport sebagai ciri dengan geometri null.

## Tukar GeoJSON kepada GeoPackage

Buka fail `.geojson` atau `.json` WGS 84. Anda boleh menggunakan FeatureCollection, satu Feature atau geometri tunggal. Alat ini menghasilkan GeoPackage dengan satu lapisan vektor yang sedia dibuka dalam perisian GIS desktop. Fail mengandungi geometri, sifat dan takrif sistem koordinat WGS 84.

## Cara koordinat dan sifat disimpan

Penukaran mengekalkan ketinggian apabila geometri mempunyai koordinat Z. Eksport GeoJSON mewakili koordinat dengan longitud, latitud dan ketinggian jika tersedia. Objek dan tatasusunan dalam sifat GeoJSON disimpan sebagai teks JSON dalam GeoPackage. Jika medan GeoPackage mengandungi data binari, GeoJSON menyimpannya sebagai teks Base64. Nama sifat yang bercanggah atau terpelihara dilaraskan agar sesuai dengan lajur GeoPackage. ID ciri GeoJSON asal disimpan dalam lajur berasingan. Pratonton mungkin memaparkan sampel lapisan yang besar. Muat turun mengandungi seluruh lapisan yang dipilih.

## Tukar fail tanpa memuat naik

Kedua-dua arah penukaran berjalan dalam pelayar anda. Cuba contoh untuk meneroka GeoPackage dengan lebih daripada satu lapisan, atau buka fail sendiri dan muat turun hasilnya.
