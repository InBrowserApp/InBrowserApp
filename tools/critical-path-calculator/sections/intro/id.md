## Bagaimana cara mencari jalur kritis proyek?

Masukkan nama tugas, durasi, dan pendahulu pada satu baris. Pisahkan kolom dengan titik koma atau tab. Contohnya, `Pembuatan;3;Desain,Penyuntingan` berarti Pembuatan memerlukan 3 satuan waktu dan baru bisa dimulai setelah Desain dan Penyuntingan selesai. Tempel baris dari spreadsheet tanpa judul kolom. Urutan baris bebas, tetapi nama yang dirujuk harus sama persis.

Gunakan satu satuan waktu, misalnya jam atau hari kerja. Isi durasi tonggak proyek dengan 0. Waktu dihitung sejak proyek dimulai. Tugas dua hari yang dimulai pada waktu 0 selesai pada waktu 2 dan tugas berikutnya bisa langsung dimulai. Perhitungan mengasumsikan sumber daya tersedia tanpa hari libur atau jeda tambahan antartugas.

Dalam contoh, Perencanaan membutuhkan 2 hari, Desain 4 hari, dan Pembuatan 3 hari. Peluncuran adalah tonggak tanpa durasi sehingga jalur ini memakan waktu 9 hari. Penulisan dan Penyuntingan memerlukan total 3 hari dan berjalan paralel dengan Desain. Menjumlahkan semua durasi akan membuat perkiraan proyek terlalu panjang.

## Apa beda kelonggaran total dan kelonggaran bebas?

Kelonggaran total (total float) adalah waktu penundaan yang tidak mengubah waktu selesai proyek. Kelonggaran bebas (free float) adalah waktu penundaan yang tidak menggeser waktu mulai paling awal tugas mana pun yang langsung menyusul. Semua tugas terakhir memiliki tenggat yang sama, yaitu waktu selesai proyek.

Penulisan selesai pada waktu 4 dan Penyuntingan bisa langsung dimulai. Penulisan memiliki kelonggaran total 1 hari dan kelonggaran bebas 0. Jika Penulisan terlambat sehari, Penyuntingan mulai pada waktu 5, tetapi Pembuatan tetap bisa mulai pada waktu 6. Penulisan dan Penyuntingan berbagi satu hari cadangan itu. Jika masing-masing terlambat sehari, Peluncuran ikut mundur.

## Bagaimana jika metode jalur kritis (CPM) menghasilkan beberapa jalur terpanjang?

Perhitungan maju mengambil waktu selesai terakhir dari semua pendahulu sebagai waktu mulai paling awal, lalu menambahkan durasi tugas. Perhitungan mundur mengambil nilai terkecil dari waktu mulai paling lambat semua penerus langsung sebagai waktu selesai paling lambat, lalu mengurangi nilai itu dengan durasi. Selisih waktu mulai paling lambat dan paling awal adalah kelonggaran total.

Ubah durasi Penyuntingan dari 1 menjadi 2 hari. Kedua cabang selesai pada waktu 6 dan proyek tetap memerlukan 9 hari. Gunakan tombol navigasi untuk memeriksa kedua jalur kritis. Memperpendek satu cabang saja tidak mengubah panjang cabang lainnya.
