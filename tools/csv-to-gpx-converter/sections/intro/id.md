## Cara mengubah koordinat spreadsheet menjadi GPX

Buka berkas CSV atau TSV UTF-8, atau salin sel dari Excel atau Google Spreadsheet dan tempel di sini. Periksa pemisah, opsi header, dan kolom yang dipilih. Setiap rekaman yang tidak kosong menjadi satu titik dengan urutan yang sama. Pratinjau menampilkan hingga lima titik. Unduh berkas GPX 1.1 lengkap untuk diimpor ke perangkat GPS atau aplikasi peta yang kompatibel.

Misalnya, gunakan header `name,lat,lon,ele` diikuti `Start,48.8583,2.2945,35`. Ini membuat titik bernama Start pada 48.8583° lintang utara dan 2.2945° bujur timur, dengan elevasi 35 meter.

## Titik penanda, rute, atau jejak?

- **Titik penanda** adalah lokasi terpisah seperti tempat berkemah atau tanda survei.
- **Rute** memberikan daftar pemberhentian berurutan kepada aplikasi navigasi. Aplikasi menentukan perjalanan di antaranya.
- **Jejak** menyimpan satu segmen posisi berurutan. Gunakan untuk jalur yang direkam. Konverter tidak menambahkan jalan atau titik perantara.

## Format koordinat apa yang dapat digunakan?

Gunakan derajat desimal WGS 84. Nilai selatan dan barat bernilai negatif. Jika menggunakan koma desimal, pisahkan kolom dengan tab atau titik koma. Kolom cap waktu opsional menerima nilai seperti `2026-05-01T09:30:00Z`, dengan Z berarti UTC. Sertakan offset jika Anda mengetahui zona waktu setempat. Sel elevasi, nama, dan waktu yang kosong tidak disertakan.

Periksa kesalahan pertama yang dilaporkan sebelum mengekspor. Header dihitung sebagai baris 1. Untuk memeriksa berkas yang disimpan, buka di [penampil GPX](/id/tools/gpx-viewer/). Untuk mengubah rekaman yang ada menjadi tabel, gunakan [GPX ke CSV](/id/tools/gpx-to-csv-converter/).
