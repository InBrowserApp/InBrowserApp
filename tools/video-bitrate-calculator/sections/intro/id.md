## Bitrate video berapa yang sesuai dengan batas ukuran file?

Pilih **Bitrate video**, masukkan durasi dan ukuran target, lalu atur bitrate gabungan semua trek audio. Salin hasil dalam kbps ke pengaturan bitrate rata-rata encoder. Untuk video tanpa suara, masukkan 0 pada audio.

Contohnya, video 10 menit berdurasi 600 detik. Target 150 MB memungkinkan total 2000 kbps. Dengan audio 128 kbps, tersisa **1872 kbps** untuk video.

`150 × 8000 ÷ 600 − 128 = 1872 kbps`

Kalkulator membulatkan bitrate video yang tersedia ke bawah hingga kbps bulat. Satu byte berisi delapan bit. Satuannya desimal: 1 MB sama dengan 8000 kilobit, 1 GB sama dengan 1000 MB, dan 1 Mbps sama dengan 1000 kbps.

## Perkirakan ukuran file sebelum merekam

Pilih **Ukuran file** dan masukkan bitrate rata-rata video dan audio. Untuk satu jam video 8 Mbps dan audio 128 kbps, perkiraan ukurannya **3657,6 MB**.

`(8000 + 128) × 3600 ÷ 8000 = 3657,6 MB`

Gunakan bitrate rata-rata untuk video dengan bitrate variabel. Bitrate puncak atau resolusi saja tidak dapat memprediksi ukuran akhir. Metadata kontainer, subtitle, dan variasi encoder dapat membuat hasil ekspor melampaui batas. Sisakan ruang dan periksa file akhir.

Gunakan [Penampil Info Media](/id/tools/media-info-viewer/) untuk memeriksa rekaman. Untuk memperkecil file jadi, gunakan [Kompres Video](/id/tools/video-compressor/).
