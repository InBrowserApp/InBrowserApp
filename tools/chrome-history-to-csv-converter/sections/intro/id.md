## Cara mengekspor riwayat Chrome ke CSV

Di Google Takeout, pilih Chrome dan sertakan riwayat. Unduh dan ekstrak arsip, lalu pilih file JSON riwayat di folder Chrome. Biasanya bernama `History.json`, tetapi konverter mencari array `Browser History`, sehingga nama file dapat berbeda. Alat ini tidak dapat membaca ZIP, basis data profil Chrome, atau ekspor Google Aktivitas Saya.

Periksa pratinjau dan unduh CSV. Setiap kunjungan menjadi satu baris sesuai urutan asli; kunjungan berulang tetap terpisah. Di Excel atau spreadsheet lain, kelompokkan berdasarkan `hostname` untuk menghitung kunjungan atau urutkan berdasarkan `visited_utc` untuk menyusun linimasa. Kunjungan tidak mengukur lama waktu di halaman.

## Apa arti kolomnya?

- `visited_utc` mengonversi `time_usec` dari mikrodetik sejak epoch Unix. Contohnya, `1704067200123456` menjadi `2024-01-01T00:00:00.123456Z`. Impor kedua kolom sebagai teks agar semua digit tetap utuh di Excel.
- `hostname` mempertahankan subdomain. Untuk `https://docs.example.org/guide`, nilainya `docs.example.org`. Alamat tanpa host yang dapat dikenali dibiarkan kosong dan tidak dihitung sebagai nama host unik.
- `title` dan `url` mengidentifikasi halaman. `page_transition` menjelaskan cara Chrome mencatat kunjungan, seperti `LINK` atau `TYPED`. Judul dan transisi yang hilang dibiarkan kosong.

## Apakah riwayat penjelajahan bersifat pribadi?

Pemrosesan berlangsung secara lokal. Konverter tidak mengambil halaman atau favicon dan tidak menyertakan ID klien. CSV UTF-8 menggunakan koma dan menambahkan apostrof pada teks yang mungkin menyerupai rumus. Periksa URL lengkap dan judul sebelum berbagi karena dapat berisi kata pencarian, tautan dokumen pribadi, atau detail akun.

Untuk favorit tersimpan gunakan [Bookmark ke CSV](/id/tools/bookmarks-to-csv-converter/). Untuk memfilter baris sebelum berbagi, buka hasilnya di [Editor CSV](/id/tools/csv-editor/).
