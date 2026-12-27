## Cara mengekspor pesan Android ke spreadsheet

Pilih **XML pesan** yang dibuat oleh SMS Backup & Restore dari SyncTech. Jika cadangan berupa ZIP, ekstrak XML terlebih dahulu. Log panggilan, basis data ponsel, dan tangkapan layar menggunakan format lain. Alat ini membaca XML UTF-8 lokal hingga 64 MiB dan 100.000 pesan.

Periksa pratinjau dan unduh CSV. Impor sebagai UTF-8 dengan pemisah koma. Atur kolom nomor telepon dan cap waktu sebagai **teks** untuk mempertahankan nol di depan, tanda tambah, dan angka panjang. Anda juga dapat membukanya di [Editor CSV](/id/tools/csv-editor/).

## Apa isi setiap baris?

Konverter mengikuti [definisi bidang XML SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Setiap SMS atau MMS menjadi satu baris sesuai urutan file. Pesan berulang dipertahankan.

- `date_ms` adalah cap waktu asli dalam milidetik. Contohnya, `1704067200000` menjadi `2024-01-01T00:00:00.000Z` di `date_utc`.
- `kind` membedakan SMS dan MMS. `box` menggunakan kode kotak pesan Android: 1 diterima, 2 terkirim, dan 3 draf. `read` menggunakan 1 untuk dibaca dan 0 untuk belum dibaca.
- `address` dan `contact_name` berasal dari cadangan. Nama bisa tidak tersedia. Untuk MMS grup, gunakan kolom pengirim dan penerima terpisah. Nama kontak mungkin tidak cocok dengan alamat berdasarkan posisinya.

## Mengapa MMS bisa tanpa teks?

Konverter menggabungkan bagian teks biasa dengan baris baru. MMS yang hanya berisi foto tetap mendapat satu baris dengan isi kosong. Media dan data presentasi tidak disertakan. Untuk cadangan besar, buat cadangan lebih kecil tanpa media atau pilih lebih sedikit percakapan.

Pemrosesan tetap di browser ini. Apostrof pelindung ditambahkan ke sel yang mungkin ditafsirkan sebagai rumus spreadsheet. Simpan XML asli untuk pemulihan dan lindungi CSV unduhan seperti pesan asli.
