## Cara menukar koordinat hamparan kepada GPX

Buka fail CSV atau TSV UTF-8, atau salin sel daripada Excel atau Helaian Google dan tampal di sini. Semak pemisah, pilihan pengepala dan lajur yang dipilih. Setiap rekod yang tidak kosong menjadi satu titik mengikut urutan yang sama. Pratonton menunjukkan sehingga lima titik. Muat turun fail GPX 1.1 lengkap untuk diimport ke peranti GPS atau aplikasi peta yang serasi.

Contohnya, gunakan pengepala `name,lat,lon,ele` diikuti `Start,48.8583,2.2945,35`. Ini menghasilkan titik bernama Start pada 48.8583° utara dan 2.2945° timur, dengan ketinggian 35 meter.

## Titik laluan penanda, laluan atau trek?

- **Titik laluan penanda** ialah tempat yang berasingan seperti tapak perkhemahan atau penanda ukur.
- **Laluan** memberikan senarai hentian tersusun kepada aplikasi navigasi. Aplikasi menentukan perjalanan antara hentian.
- **Trek** menyimpan satu segmen kedudukan berturutan. Gunakannya untuk perjalanan yang direkodkan. Penukar tidak menambah jalan atau titik perantaraan.

## Format koordinat yang manakah sesuai?

Gunakan darjah perpuluhan WGS 84. Nilai selatan dan barat adalah negatif. Jika menggunakan koma perpuluhan, pisahkan lajur dengan tab atau koma bertitik. Lajur cap masa pilihan menerima nilai seperti `2026-05-01T09:30:00Z`, dengan Z bermaksud UTC. Sertakan ofset jika anda mengetahui zon waktu tempatan. Sel ketinggian, nama dan masa yang kosong tidak disertakan.

Semak ralat pertama yang dilaporkan sebelum mengeksport. Pengepala dikira sebagai baris 1. Untuk memeriksa fail yang disimpan, buka dalam [pemapar GPX](/ms/tools/gpx-viewer/). Untuk mendapatkan jadual daripada rakaman sedia ada, gunakan [GPX kepada CSV](/ms/tools/gpx-to-csv-converter/).
