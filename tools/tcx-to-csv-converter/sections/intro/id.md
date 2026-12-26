## Ekspor data latihan TCX untuk Excel

Buka aktivitas atau rute `.tcx` UTF-8, periksa pratinjau dan unduh CSV UTF-8. Setiap titik jejak menjadi satu baris sesuai urutan file. Gunakan nomor lap dan jejak untuk mengelompokkan sampel. Cap waktu mempertahankan offset zona waktu aslinya. Interval perekaman dapat bervariasi, jadi gunakan kolom waktu untuk grafik.

## Membaca pengukuran

Hanya kolom dengan data yang muncul. Misalnya, bersepeda dalam ruangan dapat memiliki `heart_rate_bpm` dan `power_w` tanpa rute. Sel kosong berarti pembacaan hilang atau tidak valid. Daya 0 W yang tercatat tetap nol. Jarak dan ketinggian dalam meter dan kecepatan dalam meter per detik.

Kecepatan, watt, dan kadensi lari berasal dari ekstensi Garmin TPX. CSV memisahkan kadensi lari dari kadensi bersepeda dan melaporkan hitungan asli per menit. Beberapa perangkat menghitung stride, sehingga nilai 85 dapat setara dengan 170 langkah per menit.

## Apa yang tetap pribadi?

Pemrosesan tetap di browser. Koordinat GPS tidak disertakan secara default. CSV menggunakan judul bahasa Inggris dan titik desimal serta melewati nama, catatan, dan ringkasan lap. Waktu dan pembacaan sensor masih dapat mengidentifikasi latihan. Untuk memeriksa rute, buka [penampil TCX](../tcx-viewer/). Untuk file FIT, gunakan [FIT ke CSV](../fit-to-csv-converter/).
