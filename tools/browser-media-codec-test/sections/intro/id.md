## Periksa pemutaran dan perekaman di browser ini

Pilih **Video** atau **Audio** untuk membandingkan format media umum. Setiap baris menampilkan tipe MIME persis yang digunakan untuk pemeriksaan. Kolom **Putar** meminta pemutar media HTML di browser memastikan apakah kombinasi itu bisa diputar. Kolom **Rekam** memeriksa apakah MediaRecorder di browser mendukung kombinasi yang sama sebagai format keluaran. Tes ini memeriksa browser di perangkat ini tanpa memuat video, membuka file, atau meminta akses kamera atau mikrofon.

Misalnya, sebuah browser bisa memutar audio MP3 dan merekam ke WebM dengan Opus. Jika Anda memilih format untuk fitur perekaman di web, bandingkan kolom **Rekam** di semua browser yang perlu didukung. Jika ada file yang tidak bisa dibuka, mulai dari kolom **Putar**.

## Periksa kontainer dan codec tertentu

Kontainer seperti MP4 atau WebM dapat memuat berbagai trek video dan audio. Parameter opsional `codecs` menjelaskan trek tersebut lebih spesifik daripada ekstensi file. Untuk memeriksa WebM dengan video VP9 dan audio Opus, masukkan `video/webm; codecs="vp9,opus"` di bagian **Periksa tipe MIME**, lalu pilih **Periksa**. Untuk mengidentifikasi trek dalam file yang sudah ada, gunakan [Penampil Info Media](../media-info-viewer/).

## Pahami hasilnya

- **Kemungkinan besar** berarti browser memperkirakan tipe yang ditentukan bisa diputar. **Belum pasti** berarti browser memerlukan informasi tambahan, biasanya tentang trek atau profil codec.
- **Didukung** di kolom **Rekam** berarti MediaRecorder melaporkan bahwa ia bisa menghasilkan format yang ditentukan. **Tak dapat dicek** berarti browser tidak menyediakan API untuk memeriksa dukungan format perekaman.
- **Tidak didukung** berarti browser melaporkan bahwa tipe MIME yang diminta tidak didukung di kolom tersebut. Periksa ejaan dan daftar codec ketika memasukkan tipe sendiri.

Laporan browser berlaku untuk tipe yang ditampilkan. Pemeriksaan perekaman dapat mengenali codec tanpa memeriksa semua detail profil atau levelnya. Profil codec, resolusi, kedalaman bit, sistem operasi, dan perangkat keras dapat memengaruhi pemutaran atau perekaman sebenarnya. Jika file dengan tipe yang didukung tetap gagal diputar, periksa treknya dan coba putar file itu di browser dan perangkat tujuan.
