## Mengonversi TopoJSON ke GeoJSON

Buka berkas `.topojson` atau `.json`. Ekspor semua objek bernama sebagai satu FeatureCollection GeoJSON, atau pilih satu objek untuk diunduh secara terpisah. Konverter menyusun kembali koordinat fitur dari busur bersama dan menerapkan transformasi yang tersimpan dalam TopoJSON.

## Mengonversi GeoJSON ke TopoJSON

Buka FeatureCollection, Feature, atau geometri mandiri GeoJSON. Konverter membuat topologi TopoJSON dengan satu objek bernama dan menggunakan busur yang sama untuk batas bersama. Presisi koordinat mengikuti sumbernya, dan atribut serta ID fitur disimpan bersama geometrinya. Geometri dengan nilai koordinat tambahan seperti elevasi berbagi busur jika seluruh jalurnya sama.

## Kapan menggunakan tiap format

TopoJSON menghubungkan bentuk melalui busur yang digunakan bersama. Format ini berguna untuk peta dengan wilayah yang berdampingan dan berbagi batas. GeoJSON menyimpan koordinat tiap fitur dan dapat digunakan di editor geografis, perangkat lunak GIS, dan peta web. Coba contoh untuk melihat distrik yang berdampingan serta objek stasiun yang terpisah.

## Melihat pratinjau dan mengunduh hasil

Peta menampilkan pratinjau fitur dengan koordinat geografis. Hasil unduhan mencakup seluruh pilihan, termasuk fitur di luar pratinjau peta. Konversi menggunakan koordinat dari berkas Anda dan berjalan secara lokal di browser.
