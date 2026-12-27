## Cara mengubah Linimasa Google Maps menjadi GPX

Gunakan ekspor Linimasa di ponsel Anda. Di Android, cari Linimasa di bawah Lokasi dalam Setelan.

**iPhone** · Google Maps → Setelan → Lokasi dan privasi / Konten pribadi

Nama menu dapat berbeda menurut versi. Buka `Timeline.json` atau `location-history.json` yang dihasilkan di sini. Konverter membaca secara lokal tanpa meminta peta.

Kosongkan tanggal untuk seluruh file, atau pilih tanggal awal atau akhir dan terapkan rentangnya. Kedua tanggal disertakan dan menggunakan UTC. Periksa rentang waktu, lalu unduh jejak GPX 1.1. Anda dapat memeriksanya di [Penampil GPX](/id/tools/gpx-viewer/) atau [mengubahnya ke CSV](/id/tools/gpx-to-csv-converter/) untuk spreadsheet.

## Posisi dan waktu apa yang disertakan?

Konverter membaca sampel `timelinePath` dari `semanticSegments` atau daftar entri tingkat teratas. Beberapa ekspor menyimpan titik seperti `35.68°, 139.76°` dengan waktunya sendiri. Yang lain menggunakan `geo:35.68,139.76` dan selisih menit dari awal segmen.

Misalnya, segmen yang dimulai pada `2024-03-01T00:55:00+01:00` dimulai pukul 23:55 UTC pada 29 Februari. Titik sepuluh menit kemudian jatuh pada 1 Maret pukul 00:05 UTC. Filter 1 Maret hanya menyertakan titik terakhir.

## Mengapa ada jeda dalam jejak?

Setiap jalur tetap terpisah. Titik tidak valid atau tersaring juga memulai jeda. Kunjungan, ringkasan aktivitas, dan data Takeout lama `Records.json` tidak disertakan. Konverter tidak menebak posisi yang hilang atau merekonstruksi jalan di antara sampel.

File yang diunduh dapat mengungkap rumah atau tempat kerja Anda. Gunakan [Pemangkas Jejak GPX](/id/tools/gpx-track-trimmer/) untuk menghapus titik ujung sensitif sebelum berbagi.
