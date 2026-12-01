## Cara memproyeksikan ulang berkas GeoJSON

Buka satu atau beberapa berkas .geojson atau .json. Kosongkan “CRS asal” untuk memakai sistem referensi koordinat yang dicantumkan di setiap berkas. Jika berkas tidak mencantumkan CRS, alat ini memakai WGS 84. Jika sudah mengetahui CRS asalnya, masukkan CRS tersebut untuk menerapkannya ke semua berkas. Masukkan CRS tujuan, pilih “Proyeksikan ulang berkas”, lalu unduh satu hasil atau berkas ZIP.

## Sistem koordinat apa saja yang bisa digunakan?

Pilih kode EPSG yang umum, seperti EPSG:4326 (WGS 84), EPSG:3857 (Web Mercator), atau kode untuk zona UTM WGS 84. Anda juga bisa memasukkan string PROJ atau definisi WKT yang didukung. Alat ini mentransformasi dua nilai pertama setiap koordinat dan tetap menyimpan nilai elevasi atau pengukuran jika ada di berkas. Koordinat geografis memakai urutan bujur, lalu lintang. Koordinat proyeksi memakai urutan koordinat timur, lalu koordinat utara.

## Kapan perlu memilih WGS 84 untuk hasil?

Gunakan EPSG:4326 untuk menghasilkan GeoJSON yang sesuai dengan RFC 7946, dengan koordinat bujur dan lintang. Jika memilih sistem tujuan lain, hasil GeoJSON mencantumkan CRS agar dapat dibuka di perangkat lunak GIS yang kompatibel. Berkas, transformasi koordinat, dan pembuatan ZIP ditangani di browser Anda.
