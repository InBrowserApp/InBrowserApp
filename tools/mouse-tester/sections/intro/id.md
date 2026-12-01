## Cara menguji tombol mouse dan klik ganda

Gerakkan penunjuk ke area uji. Tekan dan lepaskan tombol kiri, kanan, dan tengah, lalu coba tombol samping Kembali dan Maju jika tersedia pada mouse Anda. Setiap tombol menyala saat ditahan dan mencatat satu tekanan saat ditekan. Klik ganda tombol utama untuk memeriksa apakah browser mengenali dua tekanan sebagai klik ganda.

## Cara menguji roda gulir

Gulir ke atas dan ke bawah di area uji. Gunakan roda yang dapat dimiringkan atau gerakan dua jari pada trackpad untuk menguji gulir horizontal. Gulir terakhir menampilkan kedua sumbu dan satuan yang dilaporkan browser. Satuannya dapat berupa piksel, baris, atau halaman, tergantung perangkat dan pengaturan Anda.

## Cara memeriksa seret dan gerakan penunjuk

Gerakkan penunjuk membentuk lingkaran atau gambar garis secara perlahan untuk memeriksa jejak terbarunya. Tahan tombol mouse, gerakkan, lalu lepaskan untuk menguji seret. Jarak menunjukkan seberapa jauh penunjuk berpindah dari titik awal selama penyeretan, dalam piksel CSS. Gunakan **Atur ulang** untuk menghapus jejak dan penghitung sebelum membandingkan lagi.

## Perkirakan polling rate mouse

Pilih **Mulai tes polling rate**, lalu gerakkan mouse terus-menerus di area tes selama sekitar tiga detik. Hasilnya menunjukkan laju pembaruan yang teramati dalam hertz (Hz), yaitu jumlah pembaruan per detik. Jeda gerakan yang lebih lama tidak dihitung. **Atur ulang** menghapus hasil pengukuran ini beserta hasil lainnya.

Tes menggunakan pembaruan penunjuk mentah jika tersedia, atau peristiwa gerakan penunjuk jika tidak tersedia. Jika browser menyediakan sampel individual dalam peristiwa gabungan, tes menghitung setiap sampel. Pengukuran mencerminkan pembaruan yang sampai ke halaman ini. Penggabungan peristiwa oleh browser, penjadwalan sistem operasi, dan laju penyegaran layar dapat memengaruhi hasil.

## Mengapa tombol tidak terdeteksi?

Perangkat lunak mouse, pengaturan aksesibilitas, sistem operasi, atau browser dapat mengubah fungsi atau mencadangkan beberapa tombol. Pengenalan klik ganda bergantung pada pengaturan waktu klik sistem Anda. Pengujian ini mencerminkan peristiwa yang diterima halaman, jadi bandingkan juga hasilnya dengan mouse atau browser lain jika suatu kontrol berperilaku di luar dugaan. Anda dapat memeriksa input lain dengan [Tes Keyboard](../keyboard-tester/) dan [Penguji Gamepad](../gamepad-tester/).
