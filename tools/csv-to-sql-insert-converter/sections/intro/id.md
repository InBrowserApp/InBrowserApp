## Konversi baris CSV menjadi pernyataan SQL INSERT

Tempel data atau buka file CSV atau TSV berformat UTF-8 dari perangkat Anda. Pilih SQLite atau PostgreSQL, masukkan tabel tujuan, lalu pilih **Buat SQL**. Pengonversi dapat membaca data yang dipisahkan dengan koma, titik koma, atau tab. Pilih pemisah secara manual jika deteksi otomatis keliru. Lihat pernyataan `INSERT` yang dihasilkan, salin pernyataan tersebut, atau unduh file `.sql`. Konversi berjalan di browser Anda.

## Sesuaikan data dengan tabel yang sudah ada

Masukkan nama tabel seperti yang tercantum di basis data. Gunakan bidang skema opsional untuk menentukan skema tabel, misalnya `public` di PostgreSQL. Jika rekaman pertama CSV berisi nama kolom, nama tersebut menentukan kolom tujuan untuk setiap bidang. Untuk file tanpa baris nama kolom, nonaktifkan opsi tersebut dan susun bidang sesuai urutan kolom tabel tujuan. Setiap rekaman data harus memiliki jumlah bidang yang sama.

## Pertahankan nilai teks dan tangani bidang kosong

Pengonversi mengapit setiap nilai dengan tanda kutip agar diperlakukan sebagai teks, termasuk nilai seperti `0012`, nama seperti `O'Connor`, dan teks yang memuat pemisah baris. Tipe kolom tujuan menentukan bagaimana basis data menyimpan nilai tersebut. Dalam kolom teks, angka nol di depan pada `0012` tetap dipertahankan. Secara bawaan, bidang kosong menjadi string kosong. Aktifkan **Tulis bidang kosong sebagai NULL** untuk memasukkan nilai SQL `NULL`.
