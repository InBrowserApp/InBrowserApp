## Cara melihat cadangan riwayat panggilan Android

Saat membuat cadangan di aplikasi **SMS Backup & Restore** dari SyncTech, sertakan log panggilan. Salin file XML log panggilan ke perangkat ini dan buka di sini. Jika file berbentuk arsip ZIP, ekstrak terlebih dahulu. Pilih file XML dengan pengodean UTF-8 berukuran maksimal 32 MiB dan berisi paling banyak 100000 panggilan. Untuk file pesan yang terpisah, gunakan [konverter cadangan SMS ke CSV](/id/tools/sms-backup-to-csv-converter/).

## Mencari panggilan tak terjawab atau melihat total durasi panggilan

Panggilan terbaru ditampilkan lebih dahulu. Cari berdasarkan nama kontak atau nomor telepon dan pilih jenis panggilan. Misalnya, masukkan satu nomor lalu pilih “Tak terjawab” untuk melihat panggilan dari nomor tersebut yang tidak Anda jawab. Panggilan yang ditolak dan yang diblokir masuk dalam kategori terpisah. Dalam cadangan lama, kolom nomor yang disembunyikan bisa kosong atau berisi kode negatif.

Jumlah panggilan dan total durasi mencakup semua hasil yang cocok, termasuk entri duplikat. Durasi ditampilkan dalam jam, menit, dan detik. Dua panggilan keluar selama 90 dan 45 detik menghasilkan total `00:02:15`. Perhitungan menggunakan durasi yang tercatat tanpa menerapkan aturan penagihan operator. Waktu ditampilkan dalam UTC sehingga tanggalnya bisa berbeda dari tanggal di ponsel Anda.

## Mengekspor log panggilan ke spreadsheet

Unduh daftar yang telah difilter sebagai CSV dengan pengodean UTF-8. Setiap baris memuat stempel waktu UTC, waktu Unix asli dalam milidetik, nomor, nama kontak, jenis dan kode panggilan, durasi dalam detik, serta kode status tampilan ID penelepon jika tersedia. ID kartu SIM dan digit yang ditekan setelah panggilan tersambung tidak disertakan. Lihat [definisi kolom XML dari SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/) untuk mengetahui data sumbernya.

Impor nomor telepon sebagai teks agar angka nol di awal tetap ada. Tanda petik tunggal melindungi sel yang bisa terbaca sebagai rumus, termasuk nomor yang diawali tanda plus. Semua data diproses di browser ini. Simpan file unduhan untuk penggunaan pribadi atau [samarkan isi kolom sensitif](/id/tools/csv-column-redactor/) sebelum membagikannya.
