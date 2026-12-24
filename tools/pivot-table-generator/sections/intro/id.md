## Cara membuat tabel pivot dari CSV

Tempel sel dari Excel atau Google Sheets termasuk baris header, atau buka file CSV atau TSV UTF-8. Beri setiap kolom nama berbeda. Jika kolom terlihat salah, pilih pemisah secara eksplisit. Untuk buku kerja, [ekspor lembar sebagai CSV](/id/tools/spreadsheet-data-export/) terlebih dahulu.

Untuk laporan penjualan, pilih **Wilayah** untuk baris dan **Barang** untuk kolom. Pilih **Jumlah** dan gunakan **Jumlah** sebagai nilai. Jika wilayah Utara memiliki dua pesanan teh sebanyak 2 dan 5 unit serta satu pesanan kopi sebanyak 3, barisnya menunjukkan 7 untuk teh, 3 untuk kopi, dan total 10. Pilih **Hitung baris** untuk menghitung tiga pesanan. Biarkan kolom tidak dipilih untuk satu hasil per wilayah.

## Cara kerja total dan sel kosong

Setiap total menggunakan rekaman asli. Misalnya kelompok bernilai 2 dan 4 serta kelompok dengan 12 saja memiliki rata-rata keseluruhan **6**, dihitung `(2 + 4 + 12) / 3`. Merata-ratakan dua rata-rata kelompok akan menghasilkan 7,5 yang salah.

Hitungan baris mencakup rekaman dengan nilai kosong. Jumlah, rata-rata, minimum, dan maksimum melewati nilai kosong. Hasil kosong berarti tidak ada rekaman yang berkontribusi; nol adalah hasil perhitungan. Label kelompok kosong membentuk kelompok sendiri. Label membedakan huruf besar kecil dan kelompok muncul sesuai urutan pertama ditemukan.

## Salin atau unduh ringkasan

Pilih titik atau koma desimal yang digunakan angka Anda. Hapus pemisah ribuan, simbol mata uang, dan satuan terlebih dahulu. Rata-rata dibulatkan hingga 12 digit signifikan. Salin tabel sebagai teks dipisah tab untuk spreadsheet atau unduh CSV UTF-8. Ekspor berisi nilai tanpa rumus. Label yang dapat memulai rumus diawali apostrof.

Data tetap di browser. Batas input 256 KiB, 100 kolom, dan 50.000 sel. Jika terlalu banyak kelompok, coba bidang yang kurang terperinci atau filter data di [Editor CSV](/id/tools/csv-editor/).
