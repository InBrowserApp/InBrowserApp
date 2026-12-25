## Membuat panel kaca buram dengan CSS

Pilih warna terang atau gelap, lalu atur blur dan opasitas di atas gambar contoh atau foto dari perangkat Anda. Untuk kartu di atas foto yang penuh detail, coba blur 16 px dan opasitas warna 60%. Semakin tinggi opasitas, semakin banyak latar yang tertutup. Pada 100%, panel menjadi solid sehingga perubahan blur tidak terlihat.

Salin CSS ke stylesheet dan tambahkan `class="glass-panel"` pada kartu atau bilah navigasi. Atur padding dan tata letak dalam gaya Anda sendiri. Letakkan foto atau [gradien CSS](/id/tools/css-gradient-generator/) di belakang panel. Gambar pratinjau tetap berada di browser dan tidak disertakan dalam CSS yang disalin.

## Mengapa teks tetap tajam tetapi latar belakang buram?

Properti `backdrop-filter` mengubah piksel di belakang panel. Latar semi-transparan membuat piksel tersebut terlihat, sementara teks dan ikon panel tetap tajam. Mengatur `opacity` pada seluruh elemen juga akan memudarkan isinya. Untuk memburamkan gambar itu sendiri, gunakan [generator filter CSS](/id/tools/css-filter-generator/).

Warna rata tidak memiliki detail untuk diburamkan. Jika efek tidak terlihat, pastikan panel menutupi latar dan opasitas atau filter pada elemen induk tidak membatasi area di belakangnya. Blur adalah efek visual dan tidak dapat menyembunyikan konten sensitif dengan aman.

## Periksa tampilan pengganti dan kontras teks

Aturan dimulai dengan latar warna solid. Browser yang mendukung filter latar menerapkan efek kaca kecuali preferensi pengurangan transparansi yang didukung meminta panel solid. Alihkan pratinjau solid untuk membandingkan keduanya tanpa mengubah kode.

Periksa keterbacaan di area paling terang dan paling gelap, terutama jika panel bergerak saat menggulir. Untuk teks biasa, targetkan rasio kontras minimal 4,5:1. Ambil sampel latar yang dirender di belakang teks dan periksa dengan [pemeriksa kontras warna](/id/tools/color-contrast-checker/).
