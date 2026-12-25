## Mengapa tanggal Excel saya berubah menjadi angka?

Excel menyimpan tanggal sebagai jumlah hari. Ekspor CSV atau sel yang diformat sebagai angka dapat menampilkan nilai tersebut. Tempel satu kolom untuk mengonversi angka menjadi tanggal dan tanggal menjadi nomor seri, lalu salin hasilnya ke lembar kerja. Baris kosong dipertahankan agar kolom tetap sejajar, dan data tetap berada di browser Anda.

Dalam sistem **1900**, `40729` berarti `2011-07-05`. Bagian pecahan menyatakan waktu, jadi `40729,5` berarti `2011-07-05 12:00:00`. Sebaliknya, `2011-07-05 06:00` menghasilkan `40729,25`. Waktu dibulatkan ke detik terdekat tanpa penyesuaian zona waktu.

## Sistem tanggal mana yang harus dipilih?

Sebagian besar buku kerja menggunakan sistem **1900**, dengan `1` sebagai `1900-01-01`. Beberapa buku kerja Mac lama menggunakan sistem **1904**, dengan `0` sebagai `1904-01-01`. Nomor seri untuk tanggal yang sama berbeda **1.462 hari**. Contohnya, `2011-07-05` adalah `39267` dalam sistem 1904. Jika tanggal berbeda sekitar empat tahun, periksa pengaturan buku kerja sebelum mengubah data.

Demi kompatibilitas dengan perangkat lunak lembar bentang lama, Excel menghitung hari kabisat fiktif pada tahun 1900. Nomor `59` adalah 28 Februari dan `61` adalah 1 Maret. Konverter menandai hari `60` alih-alih menghasilkan tanggal yang salah.

## Cara menempelkan tanggal kembali ke Excel

Gunakan urutan tahun-bulan-hari agar tidak ambigu. Masukkan angka tanpa pemisah ribuan; gunakan koma atau titik sebagai pemisah desimal. Format sel tujuan sebagai **Tanggal** atau **Waktu** untuk menampilkan nomor seri sebagai tanggal atau waktu. Agar teks tanggal hasil konversi tetap persis seperti yang ditampilkan, format tujuan sebagai **Teks** sebelum menempel.

Untuk detik sejak 1970, gunakan [konverter stempel waktu Unix](/tools/unix-timestamp-converter/). Untuk memeriksa format sel asli, buka buku kerja di [penampil Excel](/tools/xlsx-viewer/).
