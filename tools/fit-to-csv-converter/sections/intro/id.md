## Ekspor sampel latihan dari file FIT

Buka aktivitas atau rute `.fit` dari jam Garmin, komputer sepeda, atau aplikasi latihan. Periksa pratinjau dan unduh CSV UTF-8 untuk Excel atau spreadsheet lain. Pemrosesan tetap di browser. Koordinat GPS tidak disertakan secara default. Meski tanpa koordinat, cap waktu dan pembacaan sensor dapat bersifat pribadi.

## Cara membaca CSV

Setiap rekaman FIT menjadi satu baris dalam urutan asli. Interval perekaman dapat berbeda. Gunakan cap waktu UTC untuk memplot latihan terhadap waktu. Cap waktu relatif tidak menjadi tanggal kalender. Jika file berisi beberapa file FIT gabungan, nomor file mengidentifikasi setiap bagian.

Kolom muncul hanya saat data tersedia. Sel kosong berarti pengukuran tidak ada. Misalnya, sesi sepeda dalam ruangan dapat memiliki `power_w` dan `heart_rate_bpm` tanpa jejak GPS. Pembacaan daya 0 W tetap nol. Kecepatan dalam meter per detik, jarak dan ketinggian dalam meter. Kecepatan dan ketinggian yang ditingkatkan didahulukan daripada bidang standarnya.

## Yang tidak disertakan ekspor

CSV menggunakan nama kolom bahasa Inggris yang tetap dan titik desimal. File mencakup bidang rekaman umum, tetapi tidak menyertakan ringkasan lap, peristiwa, dan bidang pengembang khusus. Kadensi dalam siklus per menit sesuai rekaman dan dapat berbeda dari langkah per menit aplikasi lari. Untuk memeriksa rute atau mengunduh GPX, buka [penampil FIT](../fit-viewer/). Untuk jejak GPX, gunakan [GPX ke CSV](../gpx-to-csv-converter/).
