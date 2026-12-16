## Cara menggunakan penapis CSS pada imej

Laraskan peluncur pada sampel atau pilih PNG, JPEG atau WebP pegun daripada peranti anda. Imej kekal dalam pelayar anda. Tukar kepada asal untuk membandingkan kesan, kemudian salin deklarasi ke dalam peraturan CSS imej. Fail asal kekal tidak berubah.

Untuk imej kecil produk yang lebih menyerlah, cuba `filter: contrast(110%) saturate(125%);`. Untuk menunjukkan imej monokrom sehingga seseorang menudingnya, gunakan `filter: grayscale(100%);` pada imej dan `filter: none;` semasa tuding. Pastikan maklumat penting kelihatan tanpa tuding pada skrin sentuh.

## Mengapa susunan penapis penting?

Pelayar menggunakan fungsi dari kiri ke kanan. Contohnya, `grayscale(100%) sepia(100%)` menghasilkan warna perang hangat. Membalikkan susunan menghasilkan imej skala kelabu. Penjana menggunakan susunan yang dipaparkan dalam kawalan dan menggugurkan tetapan neutral. Set semula mengembalikan `filter: none;`.

Kecerahan, kontras dan ketepuan tidak berubah pada 100%. Nilai lebih tinggi meningkatkan kesan. Putaran rona mengalihkan warna mengikut sudut, manakala kabur menggunakan piksel CSS. Tepi kabur boleh melangkaui imej. Pratonton memotongnya pada bingkai.

## Apakah yang dipengaruhi oleh penapis CSS?

Penapis pada bekas turut mempengaruhi teks dan anaknya. Sasarkan imej itu sendiri supaya kapsyen kekal tajam. Untuk mengaburkan kawasan di belakang panel separa lutsinar, gunakan `backdrop-filter` pada panel. Kesan CSS boleh diterbalikkan, jadi jangan gunakan kabur untuk menyembunyikan maklumat peribadi.

Untuk menyimpan piksel yang dilaraskan sebagai PNG, gunakan [Pelarasan Kecerahan dan Kontras Imej](/ms/tools/image-brightness-contrast/). Untuk mengubah garis luar yang kelihatan, cuba [Penjana CSS Clip-Path](/ms/tools/css-clip-path-generator/).
