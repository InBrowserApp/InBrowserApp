## Cara membagi satu foto menjadi beberapa gambar

Pilih gambar diam PNG, JPEG, atau WebP, seret berkas ke halaman ini, atau tempel tangkapan layar. Pratinjau langsung berubah saat Anda mengatur jumlah baris dan kolom. Batasnya 10 baris dan 10 kolom.

- Untuk **panorama atau unggahan carousel**, gunakan 1 baris dan 3 kolom agar foto 3.240 × 1.080 piksel menjadi 3 gambar persegi dengan panjang sisi 1.080 piksel.
- Untuk **tangkapan layar panjang**, pilih 2 baris dan 1 kolom agar gambar terbagi menjadi bagian atas dan bawah.
- Untuk **kisi 9 foto**, pilih 3 baris dan 3 kolom.

Pilih potongan untuk melihat ukuran persisnya dalam piksel dan mengunduhnya sebagai PNG. ZIP berisi semua potongan yang diberi nomor dari kiri ke kanan pada tiap baris, mulai dari baris teratas. Nomor dan garis kisi pada pratinjau tidak muncul dalam berkas.

## Bagaimana jika ukuran gambar tidak habis dibagi?

Resolusi asli dipertahankan. Setiap potongan mengikuti batas piksel sehingga ukuran dua bagian yang bersebelahan bisa berbeda 1 piksel. Misalnya, foto selebar 1.000 piksel yang dibagi menjadi 3 kolom menghasilkan lebar 333, 334, dan 333 piksel. Tidak ada piksel di tepi yang terlewat atau terhitung dua kali.

Agar semua potongan sama besar, gunakan [Pemotong Gambar](/tools/image-cropper/) terlebih dahulu. Pilih lebar yang habis dibagi jumlah kolom dan tinggi yang habis dibagi jumlah baris. Untuk mengambil aset gim yang memiliki jarak antarobjek atau margin, gunakan [Gabungkan dan Pisahkan Sprite Sheet](/tools/sprite-sheet-tool/).

## Kualitas berkas dan privasi

Gambar tetap berada di peramban Anda. Format PNG mempertahankan transparansi dan menghindari kompresi JPEG berulang, tetapi ukuran berkas bisa lebih besar daripada JPEG asli. Batas masukan adalah 50 MiB dan 40 megapiksel. Potongan yang terlalu besar dapat melebihi batas ukuran kanvas peramban. Untuk menyatukan beberapa gambar, gunakan [Penggabung Gambar](/tools/image-combiner/).
