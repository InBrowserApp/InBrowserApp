## Konversi Shapefile ke GeoJSON

Buka ZIP Shapefile atau pilih file komponen yang sesuai bersama-sama. `.shp` menyimpan geometri dan `.dbf` menyimpan atribut. Sertakan `.prj` agar konverter dapat memproyeksikan ulang koordinat ke WGS 84, serta `.cpg` jika dataset menyediakannya untuk pengodean teks atribut. Tanpa file proyeksi, koordinat dalam rentang bujur dan lintang diperlakukan sebagai WGS 84. Jika input memiliki beberapa lapisan, pilih satu, pratinjau, lalu unduh GeoJSON-nya.

## Konversi GeoJSON ke ZIP Shapefile

Buka GeoJSON dengan koordinat WGS 84 dalam urutan bujur, lintang. Unduh ZIP dan ekstrak file komponennya bersama-sama sebelum membuka `.shp` di GIS. Setiap lapisan memiliki geometri, indeks, tabel atribut DBF, file proyeksi WGS 84, dan file pengodean UTF-8. Titik, garis, dan poligon ditulis ke lapisan terpisah jika input berisi jenis geometri campuran. Fitur GeoJSON tanpa geometri dilewati.

## Apa yang berubah saat konversi?

Setiap lapisan Shapefile menggunakan satu jenis geometri dan DBF membatasi nama bidang hingga 10 byte. Nama panjang dapat dipersingkat dan representasi nilai atribut GeoJSON yang kompleks dapat berubah atau dihilangkan. Ekspor Shapefile menggunakan geometri dua dimensi. Simpan file sumber jika Anda memerlukan nama bidang asli, nilai bersarang, atau elevasi. Semua konversi berlangsung di browser Anda.
