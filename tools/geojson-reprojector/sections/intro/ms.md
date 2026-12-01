## Cara mengunjur semula fail GeoJSON

Buka satu atau lebih fail .geojson atau .json. Biarkan CRS sumber kosong untuk menggunakan sistem rujukan koordinat yang diisytiharkan dalam setiap fail. Fail tanpa pengisytiharan CRS menggunakan WGS 84 secara lalai. Jika anda sudah mengetahui CRS sumber, masukkannya untuk mengatasi tetapan bagi seluruh kelompok. Masukkan CRS sasaran, pilih Unjur semula fail, kemudian muat turun hasil atau ZIP.

## Sistem koordinat manakah yang boleh digunakan?

Pilih kod EPSG lazim seperti EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator), atau zon UTM WGS 84. Anda juga boleh memasukkan rentetan PROJ atau takrif WKT yang disokong. Alat ini menukar dua nilai koordinat pertama dan mengekalkan nilai ketinggian atau ukuran dalam fail. Untuk koordinat geografi, masukkan longitud diikuti latitud. Untuk koordinat unjuran, masukkan timuran diikuti utaraan.

## Bila perlu memilih output WGS 84

Gunakan EPSG:4326 untuk GeoJSON RFC 7946 dengan koordinat longitud dan latitud. Sistem sasaran lain menambah pengisytiharan CRS pada GeoJSON untuk perisian GIS yang serasi. Fail, penukaran koordinat dan ZIP semuanya kekal dalam pelayar anda.
