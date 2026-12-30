## Cara melihat statistik Letterboxd

Ekspor data dari [pengaturan data Letterboxd](https://letterboxd.com/settings/data/). Ekstrak ZIP dan pilih `diary.csv` di folder utama. Berkas tetap di peramban. Muat contoh untuk mencoba grafik tanpa akun.

Pilih tahun untuk melihat seluruh bulan, termasuk bulan tanpa tontonan. Salin ringkasan jumlah tontonan dan nilai ke jurnal film Anda. Judul film dan tag tidak disertakan.

## Apa yang dihitung sebagai satu tontonan?

Satu entri dihitung sekali. Mencatat dua film pada Sabtu dan menonton ulang salah satunya pada Minggu menghasilkan tiga tontonan dalam dua hari. Hanya entri dengan nilai `Yes` di kolom `Rewatch` yang dihitung sebagai tontonan ulang.

Grafik memakai `Watched Date` dalam format `YYYY-MM-DD`. Jika aplikasi pengolah angka mengubah tanggal menjadi seperti `03/04/21`, pilih apakah bulan atau hari ditulis lebih dulu. Tahun dua digit berarti 2000–2099. Jika ragu, buka kembali CSV asli dari ZIP. Film yang ditonton pada 31 Desember dan dicatat pada 2 Januari tetap masuk bulan Desember. `Date` adalah tanggal pencatatan dan `Year` adalah tahun rilis film. Entri tanpa tanggal menonton yang valid masuk dalam total tontonan tanpa menambah jumlah hari.

## Cara menghitung nilai rata-rata

Hanya nilai dari setengah hingga lima bintang dengan kelipatan setengah bintang yang dihitung. Dengan 4 bintang, 3½ bintang, dan satu tontonan tanpa nilai, rata-rata kedua nilai adalah 3,75. Grafik sebaran menunjukkan berapa kali Anda memberikan tiap nilai.

`watched.csv` dan `ratings.csv` tidak memuat riwayat yang sama dengan jurnal. Untuk data aktivitas Netflix, gunakan [Statistik Tontonan Netflix](../netflix-viewing-stats/).
