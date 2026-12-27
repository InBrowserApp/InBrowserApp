## Lihat bacaan sepanjang tahun

Pada [halaman eksport Goodreads](https://www.goodreads.com/review/import), pilih **Export Library**. Apabila muat turun sedia, simpan `goodreads_library_export.csv` dan bukanya di sini. Gunakan fail asal supaya aplikasi hamparan tidak mengubah tarikh. Ulasan dan nota peribadi kekal dalam pelayar anda.

Bandingkan bilangan buku antara tahun, kemudian pilih tahun untuk melihat semua dua belas bulan, termasuk bulan tanpa buku yang selesai dibaca. Salin ringkasan untuk jurnal bacaan atau gunakan [kalkulator rancangan bacaan](/ms/tools/reading-plan-calculator/) untuk menjadualkan buku seterusnya.

## Buku manakah yang dikira?

Setiap baris dengan `read` dalam `Exclusive Shelf` dikira sekali, walaupun `Read Count` lebih tinggi. Fail eksport tidak menyediakan tarikh berasingan untuk setiap bacaan semula. Buku dengan `Date Read` yang tiada atau tidak sah dikira dalam jumlah keseluruhan dan muncul di bawah **Tiada tarikh selesai**. Tarikh buku ditambah ke perpustakaan mungkin beberapa tahun lebih awal dan tidak digunakan sebagai ganti.

Contohnya, jika anda selesai membaca dua buku pada Januari dan buku ketiga tiada tarikh, jumlah keseluruhan ialah tiga. Januari menunjukkan dua. Semak tarikh dalam [editor CSV](/ms/tools/csv-editor/) jika sesuatu tahun kelihatan tidak lengkap.

## Cara halaman, penilaian dan pengarang dikira

Jumlah halaman menambah nombor bulat positif daripada `Number of Pages`. Jika tiga buku mempunyai 240, 310 dan bilangan halaman yang tidak diketahui, jumlahnya ialah **550 halaman daripada dua buku**. Purata menggunakan `My Rating` dari 1 hingga 5. Penilaian 5, 4 dan 0 menghasilkan **4.5 daripada 5** kerana sifar bermaksud belum dinilai.

Senarai pengarang menunjukkan sehingga lima nama daripada `Author`, disusun mengikut bilangan buku dibaca. Ejaan berbeza dikira secara berasingan. Pengarang bersama yang hanya disenaraikan dalam `Additional Authors` dikecualikan.
