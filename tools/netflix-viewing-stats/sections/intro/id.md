## Cara mengunduh riwayat tontonan Netflix

Buka akun Netflix di browser. Di bagian Profil, pilih profil yang ingin dianalisis dan buka Riwayat streaming. Gulir ke bawah dan pilih Download Semua. Ikuti [petunjuk Netflix](https://help.netflix.com/id/node/101917) jika nama menunya berbeda. Buka CSV yang dihasilkan di sini, biasanya bernama `NetflixViewingHistory.csv`. Akun tidak perlu dihubungkan.

Gunakan file satu profil dengan baris judul kolom, judul dan tanggal dalam urutan tersebut. Ekspor data akun yang lebih besar bernama `ViewingActivity.csv` memiliki susunan berbeda. Buka satu file setiap kali. Analisis berjalan secara lokal dan menghapus laporan akan menghilangkannya dari halaman.

## Jelajahi tahun tontonan Anda

Bandingkan jumlah tahunan atau pilih tahun untuk rincian bulanan. Buka tanggal yang sibuk untuk melihat hingga 10 entri hari itu. Ringkasan memuat hingga 5 tanggal tersibuk dan tanggal terbaru didahulukan jika jumlahnya sama. Ringkasan yang disalin tidak menyertakan judul.

Jika 3 episode muncul pada Jumat dan satu film pada Sabtu, hasilnya 4 entri, dua hari aktif dan rentetan dua hari. Baris berulang menambah entri tetapi tidak menambah judul atau hari baru. Judul dibandingkan secara utuh setelah spasi di sekitarnya dihapus. File tidak memuat durasi sehingga tidak dapat menunjukkan jam tontonan atau apakah film selesai ditonton.

## Tanggal dan rentetan

Rentetan terpanjang menghitung hari kalender berturut-turut dengan setidaknya satu entri. Rentetan dapat melewati tahun baru saat semua tahun dipilih. Memilih satu tahun membatasi rentetan pada tahun itu.

Jika tanggal seperti `03/04/24` dapat berarti 4 Maret atau 3 April dan isi file lainnya tidak memastikan urutannya, pilih bulan dahulu atau hari dahulu. Tahun dua digit dibaca sebagai 2000–2099. Untuk ekspor yang diedit, gunakan [pengubah format tanggal](/id/tools/date-format-converter/) untuk menyeragamkan tanggal dan [editor CSV](/id/tools/csv-editor/) untuk memeriksa kolom.
