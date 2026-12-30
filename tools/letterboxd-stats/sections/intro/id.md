## Cara menemukan diary Letterboxd

Di akun Letterboxd, buka Pengaturan, masuk ke Data, dan ekspor data. Ekstrak unduhan dan pilih `diary.csv`. Berkas daftar tontonan dan rating tidak memiliki entri terpisah untuk setiap tontonan. Alat ini membaca berkas secara lokal tanpa membuka profil atau mengambil poster film.

## Tontonan film masuk tahun mana?

Pilih satu tahun atau lihat semua tahun bersama. Setiap entri diary dihitung sebagai satu tontonan. Bulan dan tahun berasal dari `Watched Date`, bukan tahun rilis film atau hari pencatatan. Film yang ditonton pada 31 Desember dan dicatat pada 2 Januari termasuk Desember. Gunakan tanggal asli dalam format `YYYY-MM-DD`.

Dua film pada hari yang sama dihitung sebagai dua tontonan dan satu hari menonton. Tontonan ulang hanya dihitung jika kolom `Rewatch` berisi `Yes`.

Jika aplikasi spreadsheet mengubah tanggal menjadi seperti `03/04/21`, pilih urutan bulan/hari atau hari/bulan yang digunakan dalam berkas Anda. Tahun dua digit berarti 2000–2099. Jika ragu, buka kembali CSV asli dari ZIP. Entri tanpa tanggal yang valid tetap dihitung dalam total, tetapi tidak menambah jumlah hari menonton.

## Cara kerja rating rata-rata

Rating berkisar dari setengah hingga lima bintang dengan kenaikan setengah bintang. Jika dua film diberi 3 dan 4 bintang dan film ketiga tidak diberi rating, rata-ratanya 3,5 bintang dari dua rating. Ketiga tontonan tetap dihitung. Ringkasan berisi total tanpa judul film. Untuk riwayat lain, coba [statistik tontonan Netflix](../netflix-viewing-stats/).
