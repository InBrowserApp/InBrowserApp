## Mengonversi GeoPackage ke GeoJSON

Buka berkas `.gpkg`, lalu pilih lapisan vektor atau tabel atribut. Alat menampilkan pratinjau fitur spasial di peta dan menyiapkan data pilihan sebagai FeatureCollection GeoJSON. Koordinat lapisan yang didukung ditransformasi ke bujur dan lintang WGS 84. Rekaman dalam tabel atribut diekspor sebagai fitur dengan geometri null.

## Mengonversi GeoJSON ke GeoPackage

Buka berkas `.geojson` atau `.json` dengan koordinat WGS 84. Anda dapat menggunakan FeatureCollection, satu Feature, atau geometri mandiri. Alat membuat GeoPackage dengan satu lapisan vektor yang bisa dibuka di perangkat lunak GIS desktop. Berkas ini memuat geometri, atribut, dan definisi sistem koordinat WGS 84.

## Cara penyimpanan koordinat dan atribut

Konversi mempertahankan elevasi jika geometri memiliki koordinat Z. Hasil ekspor GeoJSON menyatakan koordinat dalam bujur dan lintang serta elevasi jika tersedia. Objek dan larik dalam atribut GeoJSON disimpan sebagai teks JSON di GeoPackage. Jika kolom GeoPackage berisi data biner, GeoJSON menyimpannya sebagai teks Base64. Nama atribut yang dicadangkan atau bertabrakan disesuaikan agar dapat digunakan sebagai nama kolom GeoPackage. ID fitur GeoJSON asli disimpan di kolom terpisah. Pratinjau bisa menampilkan sebagian fitur dari lapisan besar. Hasil unduhan mencakup seluruh lapisan yang dipilih.

## Mengonversi berkas tanpa mengunggahnya

Konversi dua arah berjalan di browser. Coba contoh untuk menjelajahi GeoPackage yang memiliki beberapa lapisan, atau buka berkas Anda sendiri dan unduh hasilnya.
