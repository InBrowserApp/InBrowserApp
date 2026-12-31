## Ekspor Google Tasks ke Excel atau Google Sheets

Di [Google Takeout](https://takeout.google.com/), batalkan pilihan semua produk, pilih Google Tasks, lalu buat ekspor. Unduh dan ekstrak arsip, lalu buka file `Tasks.json` dari folder Tasks di sini. Periksa pratinjau dan unduh CSV. Konversi berlangsung di browser tanpa mengakses akun Google Anda.

## Cara daftar tugas dan subtugas ditampilkan dalam baris

Setiap tugas memiliki baris tersendiri sesuai urutannya dalam file. Misalnya, jika “Pesan ruangan” adalah subtugas dari “Rencanakan lokakarya”, keduanya akan muncul di spreadsheet. Pada baris subtugas, kolom `Parent task` berisi “Rencanakan lokakarya”. ID tugas induk dicocokkan dalam daftar yang sama. Jika tugas induk tidak ditemukan atau ada beberapa tugas dengan ID tersebut, judul tugas induk dibiarkan kosong, tetapi ID-nya tetap diekspor.

CSV menggunakan judul kolom berbahasa Inggris dan mempertahankan kode status seperti `needsAction` dan `completed`. Tugas yang sudah selesai ikut diekspor, begitu juga entri yang dihapus atau disembunyikan jika masih ada dalam file sumber. Untuk mengecualikannya, gunakan filter pada kolom `Deleted` dan `Hidden`. Entri hanya dilewati jika judul, catatan, dan ID semuanya kosong.

## Tenggat dan waktu mulai terjadwal

Tenggat bisa berbeda dari waktu mulai yang direncanakan. CSV memisahkan tenggat di kolom `Due` dari waktu mulai di kolom `Scheduled start`. Konverter menggunakan waktu mulai yang ditandai sebagai jadwal saat ini. Jika tidak ada penanda, waktu mulai pertama yang tersedia akan digunakan. Tanggal mempertahankan zona waktu aslinya. File ini mencerminkan keadaan saat ekspor dan tidak membuat ulang pengingat berulang.

Impor CSV dengan pengodean UTF-8 dan atur format kolom ID serta tanggal menjadi teks untuk mencegah perubahan otomatis. Tanda petik tunggal ditambahkan di awal nilai yang mungkin dibaca sebagai rumus. Periksa catatan pribadi di [editor CSV](/id/tools/csv-editor/) sebelum berbagi, atau [konversikan CSV ke XLSX](/id/tools/csv-to-xlsx-converter/) untuk membuat buku kerja Excel.
