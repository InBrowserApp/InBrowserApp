## Berapa ruang yang dibutuhkan untuk satu jam audio?

Satu jam PCM stereo pada 48 kHz dan 24 bit menggunakan **1036,8 MB** data audio. Pada bitrate total 128 kbps, satu jam audio MP3 menggunakan sekitar **57,6 MB**. Untuk merencanakan sesi, pilih **Waktu perekaman** dan masukkan ruang kosong pada perekam atau kartu memori.

## Cara menghitung ukuran file WAV

Untuk PCM tanpa kompresi, kalikan jumlah sampel per detik dengan jumlah bit yang disimpan per sampel dan jumlah kanal. Kalikan dengan durasi dalam detik, lalu bagi delapan untuk mengubah bit menjadi byte.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` byte

Hitung setiap kanal yang direkam. Empat mikrofon mono ditambah satu campuran stereo terpisah menghasilkan enam kanal. Jika perekam menyimpan 24 bit valid dalam wadah 32 bit, pilih 32. Jika sudah memiliki file contoh, periksa pengkodeannya dengan [penampil informasi media](/id/tools/media-info-viewer/).

## Berapa lama saya dapat merekam?

Bagi jumlah byte yang tersedia dengan byte per detik. Satu GB desimal adalah 1000 MB, sedangkan satu GiB adalah 1024 MiB. Satu MiB berisi 1048576 byte. Pada 128 kbps, 1 GB menampung sekitar **17 jam 21 menit** sebelum tambahan data. Periksa batas ukuran file dan sesi perekam, serta sisakan ruang untuk metadata.

Untuk MP3, AAC, atau Opus, gunakan bitrate total seluruh kanal. Dengan bitrate variabel, rata-ratanya bergantung pada audio. Ukuran FLAC juga bergantung pada konten. Gunakan rata-rata dari rekaman serupa untuk memperkirakan ukurannya.
