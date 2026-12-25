## Cara mengonversi MP4 ke WebP animasi

Pilih video atau letakkan di halaman. Seret kedua gagang untuk memilih klip, atau masukkan waktu awal dan akhir dalam detik. Atur lebar output dan laju bingkai, lalu pilih **Buat WebP**. Pratinjau pengulangan dan unduh file `.webp`. Video tetap di perangkat Anda.

Misalnya, pilih detik 2 hingga 5 dari rekaman layar. Pada 10 bingkai per detik, pengulangan tiga detik berisi 30 bingkai. Lebar 480 piksel menghasilkan tinggi 270 piksel untuk klip 16:9.

## Bagaimana memperkecil file?

Persingkat klip terlebih dahulu. Mengurangi lebar menjadi setengah juga mengurangi tinggi menjadi setengah, sehingga setiap bingkai memiliki sekitar seperempat jumlah piksel. Laju bingkai lebih rendah cocok untuk demo antarmuka sederhana. Untuk gerakan cepat, coba 15 atau 20 bingkai per detik dan bandingkan pratinjaunya.

Konverter mengambil sampel video secara langsung dan mengompresi setiap bingkai dengan WebP lossy. Rasio aspek dipertahankan dan animasi berulang terus tanpa suara. Untuk adegan lebih panjang atau audio, simpan file video dan gunakan [pemotong video](../video-trimmer/).

## Video apa yang dapat digunakan?

Browser harus dapat mendekode video dan mengodekan WebP dari canvas. MP4 dan WebM adalah kontainer, sehingga dukungan juga bergantung pada codec. Jika video gagal dibuka, coba encoding atau browser lain.

WebP animasi mendukung lebih banyak warna daripada GIF tanpa konversi palet perantara. Untuk aplikasi yang memerlukan GIF, gunakan [Video ke GIF](../video-to-gif/). Untuk memulai dari gambar individual, gunakan [pembuat WebP animasi](../animated-webp-maker/).
