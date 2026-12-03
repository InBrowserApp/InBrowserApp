## Bandingkan aktivitas jaringan sebelum dan sesudah rilis

Bandingkan dua file ekspor HTTP Archive (HAR) untuk mengetahui apa yang berubah saat memuat halaman yang sama atau melakukan tindakan yang sama. Temukan permintaan tambahan setelah rilis, cari panggilan API yang melambat, atau periksa apakah aset baru menambah jumlah byte yang dikirim lewat jaringan. Kedua rekaman dibaca di browser Anda.

## Rekam dua file HAR

1. Buka alat pengembang browser, lalu buka panel **Network**. Kosongkan daftar permintaan dan muat ulang halaman atau ulangi tindakan yang ingin Anda ukur.
2. Ekspor log jaringan sebagai file HAR. Di Chrome, pilih **Export HAR (sanitized)**.
3. Setelah perubahan, ulangi perekaman dengan pengaturan cache dan pembatasan kecepatan yang sama. Muat rekaman awal di **Sebelum** dan rekaman kedua di **Sesudah**.

## Baca hasil perbandingan

Permintaan dicocokkan berdasarkan metode HTTP dan URL lengkap, termasuk string kuerinya. Jika permintaan yang sama muncul berkali-kali, kemunculan pertama akan dipasangkan dengan kemunculan pertama di rekaman lain, kemunculan kedua dengan kemunculan kedua, dan seterusnya. Perubahan nama file aset atau string kueri akan terlihat sebagai satu penambahan dan satu penghapusan.

Setiap baris menunjukkan durasi, ukuran transfer respons, dan status HTTP sebelum dan sesudah. Perubahan durasi dari 120 ms menjadi 340 ms tampil sebagai +220 ms. Pilih **Kenaikan durasi terbesar** untuk mendahulukan permintaan yang melambat, atau **Kenaikan ukuran transfer terbesar** untuk mencari respons yang ukurannya bertambah. Jika nilai transfer tercatat, nilai itu yang digunakan. Jika tidak, ukuran transfer dihitung dari jumlah ukuran header dan isi respons yang tercatat. Tanda pisah berarti nilainya tidak tersedia atau permintaannya tidak ada.

Beberapa permintaan dapat berlangsung bersamaan. Bandingkan rekaman dari alur yang sama. Ulangi perekaman jika cache, kondisi jaringan, atau lalu lintas latar belakang mungkin menyebabkan perbedaan.
