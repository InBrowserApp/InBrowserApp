## Ubah tabel lebar menjadi format panjang

Laporan penjualan bulanan sering menempatkan setiap bulan dalam kolom tersendiri. Banyak grafik, database, dan alat analisis memerlukan satu kolom tanggal dan satu kolom nilai. **Unpivot** mengulangi pengenal untuk setiap pengukuran dan mempertahankan setiap rekaman tanpa menjumlahkannya.

Tempel rentang dari Excel atau Google Spreadsheet, atau buka file CSV atau TSV UTF-8. Gunakan nama yang berbeda untuk setiap kolom pada baris header. Pilih kolom yang dipertahankan, seperti produk dan toko. Ubah nama kedua kolom baru jika perlu. Pratinjau mengikuti urutan baris asli, lalu urutan kolom asli.

## Contoh dua bulan

Untuk header `Produk,Januari,Februari` dan baris `Teh,12,9`, pertahankan Produk dan beri nama kolom baru Bulan dan Penjualan. Baris hasilnya adalah `Teh,Januari,12` dan `Teh,Februari,9`. Sepuluh produk dan dua belas kolom bulan menghasilkan **120 baris** jika nilai kosong disertakan.

Nonaktifkan **Lewati nilai kosong** untuk mempertahankan pengukuran yang hilang. Jika diaktifkan, sel kosong dihapus tetapi nol tetap ada. Untuk pengenal dengan nol di depan, impor CSV yang diunduh sebagai teks dalam spreadsheet. Alat ini menambahkan apostrof di depan kemungkinan rumus saat ekspor.

## Kapan menggunakan transpose atau pivot?

Gunakan [transposer CSV](../csv-transposer/) untuk menukar seluruh sumbu baris dan kolom. Gunakan [pembuat tabel pivot](../pivot-table-generator/) untuk merangkum rekaman panjang berdasarkan kelompok. Untuk buku kerja Excel, salin rentangnya terlebih dahulu atau [ekspor lembar kerja ke CSV](../spreadsheet-data-export/).
