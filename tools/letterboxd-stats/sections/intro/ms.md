## Cara melihat statistik Letterboxd

Eksport data melalui [tetapan data Letterboxd](https://letterboxd.com/settings/data/). Ekstrak fail ZIP dan pilih `diary.csv` dalam folder utama. Fail kekal dalam pelayar anda. Muatkan contoh untuk mencuba carta tanpa akaun.

Pilih tahun untuk melihat kesemua 12 bulan, termasuk bulan tanpa tontonan. Salin ringkasan bilangan tontonan dan penilaian ke dalam diari filem anda. Tajuk filem dan tag tidak disertakan.

## Apakah yang dikira sebagai satu tontonan?

Setiap catatan dikira sekali. Dua filem pada hari Sabtu dan tontonan semula salah satunya pada hari Ahad menjadikan jumlahnya tiga tontonan dalam dua hari. Hanya catatan dengan nilai `Yes` dalam lajur `Rewatch` dikira sebagai tontonan semula.

Carta menggunakan `Watched Date` dalam format `YYYY-MM-DD`. Jika hamparan menukar tarikh kepada bentuk seperti `03/04/21`, pilih sama ada bulan atau hari ditulis dahulu. Tahun dua digit ditafsirkan sebagai 2000–2099. Jika ragu-ragu, buka semula CSV asal daripada ZIP. Filem yang ditonton pada 31 Disember dan dicatat pada 2 Januari dikira dalam bulan Disember. `Date` ialah tarikh catatan dan `Year` ialah tahun filem ditayangkan buat kali pertama. Catatan tanpa tarikh tontonan yang sah dikira dalam jumlah tontonan tanpa menambah bilangan hari.

## Cara purata penilaian dikira

Hanya penilaian daripada setengah hingga lima bintang dengan kenaikan setengah bintang dikira. Bagi 4 bintang, 3½ bintang dan satu tontonan tanpa penilaian, purata dua penilaian ialah 3.75. Taburan menunjukkan berapa kali anda memberikan setiap penilaian.

`watched.csv` dan `ratings.csv` tidak mengandungi sejarah tontonan yang sama dengan diari. Untuk data aktiviti Netflix, gunakan [Statistik Tontonan Netflix](../netflix-viewing-stats/).
