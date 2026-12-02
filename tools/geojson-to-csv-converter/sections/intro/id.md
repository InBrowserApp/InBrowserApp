## Ekspor tabel atribut GeoJSON ke CSV

Buka berkas `.geojson` atau `.json`, atau tempel Feature atau FeatureCollection GeoJSON. Periksa pratinjau tabel lalu unduh CSV UTF-8 dengan satu baris per fitur. Konverter menggunakan kunci di dalam `properties` sebagai nama kolom. Agar geometri atau ID fitur tingkat teratas ikut masuk ke tabel, sertakan informasi itu di dalam `properties`.

## Pertahankan kolom dan nilai dari setiap fitur

Konverter tetap menyertakan kolom meski atributnya hanya ada pada beberapa fitur. Nilai yang tidak ada atau bernilai null menjadi sel kosong. Larik dan objek disimpan sebagai teks JSON dalam satu sel. Teks yang berisi koma, tanda petik ganda, atau baris baru diapit tanda petik ganda agar CSV dapat dibuka sebagai tabel. Semua digit pada pengenal numerik berukuran besar tetap tersimpan dalam CSV.

## Buka CSV di spreadsheet atau aplikasi GIS

Gunakan CSV di Excel, LibreOffice, QGIS, atau skrip pengolahan data. Saat mengimpor ke spreadsheet, atur kolom pengenal sebagai teks jika Anda perlu mempertahankan setiap digit. Pratinjau menampilkan beberapa baris pertama agar Anda dapat memeriksanya dengan cepat. Berkas yang dibuat di browser Anda mencakup semua baris.

Jika nama atribut atau nilai teks menyerupai rumus spreadsheet, opsi **Perlakukan rumus spreadsheet sebagai teks** akan muncul dan sudah dicentang. Berkas unduhan menambahkan tanda petik tunggal di awal teks tersebut. Hapus centang untuk mengekspor teks asli.
