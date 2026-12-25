## Berapa banyak ruang diperlukan untuk satu jam audio?

Satu jam PCM stereo pada 48 kHz dan 24 bit menggunakan **1036.8 MB** data audio. Pada jumlah kadar bit 128 kbps, satu jam audio MP3 menggunakan kira-kira **57.6 MB**. Untuk merancang sesi, pilih **Masa rakaman** dan masukkan ruang kosong pada perakam atau kad memori.

## Cara mengira saiz fail WAV

Untuk PCM tanpa pemampatan, darabkan bilangan sampel sesaat dengan bilangan bit yang disimpan bagi setiap sampel dan bilangan saluran. Darabkan hasilnya dengan tempoh dalam saat dan bahagikan dengan lapan untuk menukar bit kepada bait.

`48000 × 24 × 2 × 3600 ÷ 8 = 1036800000` bait

Kira setiap saluran yang dirakam. Empat mikrofon mono dan satu campuran stereo berasingan menghasilkan enam saluran. Jika perakam menyimpan 24 bit sah dalam bekas 32 bit, pilih 32. Jika anda sudah mempunyai fail contoh, semak pengekodan dengan [pemapar maklumat media](/ms/tools/media-info-viewer/).

## Berapa lama saya boleh merakam?

Bahagikan bilangan bait yang tersedia dengan bilangan bait sesaat. Satu GB perpuluhan ialah 1000 MB, manakala satu GiB ialah 1024 MiB. Satu MiB mengandungi 1048576 bait. Pada 128 kbps, 1 GB boleh memuatkan kira-kira **17 jam 21 minit** sebelum data tambahan. Semak had saiz fail dan sesi perakam, dan sediakan ruang untuk metadata.

Untuk MP3, AAC atau Opus, gunakan jumlah kadar bit semua saluran. Dengan kadar bit berubah, puratanya bergantung pada audio. Saiz FLAC juga berubah mengikut kandungan. Gunakan purata daripada rakaman yang serupa untuk menganggarkan saiznya.
