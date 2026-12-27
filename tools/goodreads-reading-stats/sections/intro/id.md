## Lihat bacaan Anda sepanjang tahun

Di [halaman ekspor Goodreads](https://www.goodreads.com/review/import), pilih **Export Library**. Saat unduhan siap, simpan `goodreads_library_export.csv` dan buka di sini. Gunakan file asli agar aplikasi spreadsheet tidak mengubah tanggal. Ulasan dan catatan pribadi tetap berada di browser Anda.

Bandingkan jumlah buku antar tahun, lalu pilih tahun untuk melihat seluruh dua belas bulan, termasuk bulan tanpa buku yang selesai dibaca. Salin ringkasan untuk jurnal membaca atau gunakan [kalkulator rencana membaca](/id/tools/reading-plan-calculator/) untuk menjadwalkan buku berikutnya.

## Buku apa yang dihitung?

Setiap baris dengan `read` di `Exclusive Shelf` dihitung sekali, meskipun `Read Count` lebih tinggi. File ekspor tidak menyediakan tanggal terpisah untuk setiap pembacaan ulang. Buku dengan `Date Read` yang tidak ada atau tidak valid dihitung dalam total keseluruhan dan muncul di bawah **Tanpa tanggal selesai**. Tanggal penambahan buku ke perpustakaan bisa bertahun-tahun lebih awal dan tidak digunakan sebagai pengganti.

Misalnya, jika Anda menyelesaikan dua buku pada Januari dan buku ketiga tidak memiliki tanggal, total keseluruhan adalah tiga. Januari menampilkan dua. Periksa tanggal di [editor CSV](/id/tools/csv-editor/) jika suatu tahun terlihat tidak lengkap.

## Cara menghitung halaman, penilaian, dan penulis

Total halaman menjumlahkan bilangan bulat positif dari `Number of Pages`. Jika tiga buku memiliki 240, 310, dan jumlah halaman yang tidak diketahui, totalnya adalah **550 halaman dari dua buku**. Rata-rata menggunakan `My Rating` dari 1 hingga 5. Penilaian 5, 4, dan 0 menghasilkan **4,5 dari 5** karena nol berarti belum dinilai.

Daftar penulis menampilkan hingga lima nama dari `Author`, diurutkan berdasarkan jumlah buku yang dibaca. Ejaan berbeda dihitung terpisah. Penulis bersama yang hanya tercantum di `Additional Authors` tidak disertakan.
