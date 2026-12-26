## Cara mengonversi koordinat Google Earth ke CSV

Buka file KML atau KMZ dan periksa baris pertama. Setiap koordinat mendapat satu baris. Jika file berisi beberapa jenis, pilih Titik untuk mengekspor pin saja, atau Jalur untuk mencantumkan titik sudut di sepanjang rute. Unduh CSV dan buka di Excel atau spreadsheet lain. Untuk memeriksa secara visual, gunakan [penampil KML dan KMZ](../kml-viewer/).

KML mencantumkan bujur lebih dahulu. Misalnya, `-122.4,37.8,12` menjadi lintang `37.8`, bujur `-122.4`, dan ketinggian `12` meter. Ketinggian yang tidak ada dibiarkan kosong. Nilai disalin sesuai catatan, tanpa penyesuaian untuk medan atau mode ketinggian.

## Mengapa penanda tempat muncul lebih dari sekali?

Jalur dengan sepuluh titik sudut menghasilkan sepuluh baris. CSV menyimpan nama dan jalur folder bersama setiap koordinat. Kolom `placemark`, `part`, dan `vertex` dimulai dari 1 agar urutan asli dapat dipulihkan meskipun nama berulang. Poligon menggunakan cincin 0 untuk bagian luar dan cincin 1, 2, dan seterusnya untuk lubang. Koordinat penutup dipertahankan jika ada. Waktu trek dipasangkan dengan koordinat berdasarkan urutannya.

CSV UTF-8 menggunakan koma dan nama kolom bahasa Inggris yang tetap. Teks yang dapat memulai rumus spreadsheet diberi tanda petik tunggal di depannya. Koordinat negatif tetap berupa angka. Untuk memetakan kembali baris tersebut, buka CSV di [peta koordinat](../csv-excel-coordinate-map/).

## Data apa saja yang disertakan?

Konversi berjalan di browser. Untuk KMZ, konverter membaca dokumen KML utama dan mengutamakan `doc.kml` di akar arsip. Tautan jaringan tidak diikuti. Gaya, gambar, deskripsi, dan atribut khusus tidak disertakan. Untuk mempertahankan geometri sebagai fitur peta, coba [KML ke GeoJSON](../kml-geojson-converter/).

Dokumen KML utama dapat berukuran hingga 8 MiB dengan maksimal 100.000 koordinat. Nama, jalur folder, dan waktu yang berulang dibatasi hingga total 8 juta karakter. Untuk peta yang lebih besar, ekspor folder satu per satu dari Google Earth.
