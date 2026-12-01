## Tukar Shapefile kepada GeoJSON

Buka ZIP Shapefile atau pilih fail komponen yang sepadan bersama-sama. `.shp` menyimpan geometri dan `.dbf` menyimpan atribut. Sertakan `.prj` supaya penukar dapat mengunjurkan semula koordinat kepada WGS 84, serta `.cpg` jika set data menyediakannya untuk pengekodan teks atribut. Tanpa fail unjuran, koordinat dalam julat longitud dan latitud dianggap sebagai WGS 84. Jika input mengandungi beberapa lapisan, pilih satu, pratonton dan muat turun GeoJSON lapisan itu.

## Tukar GeoJSON kepada ZIP Shapefile

Buka GeoJSON dengan koordinat WGS 84 mengikut urutan longitud, latitud. Muat turun ZIP dan ekstrak fail komponennya bersama-sama sebelum membuka `.shp` dalam GIS. Setiap lapisan mempunyai geometri, indeks, jadual atribut DBF, fail unjuran WGS 84 dan fail pengekodan UTF-8. Jika input mengandungi jenis geometri bercampur, titik, garisan dan poligon ditulis ke lapisan berasingan. Ciri GeoJSON tanpa geometri dilangkau.

## Apakah yang berubah semasa penukaran?

Setiap lapisan Shapefile menggunakan satu jenis geometri dan DBF mengehadkan nama medan kepada 10 bait. Nama panjang mungkin dipendekkan dan perwakilan nilai atribut GeoJSON yang kompleks mungkin berubah atau digugurkan. Eksport Shapefile menggunakan geometri dua dimensi. Simpan fail sumber jika anda memerlukan nama medan asal, nilai bersarang atau ketinggian. Semua penukaran berlaku dalam pelayar anda.
