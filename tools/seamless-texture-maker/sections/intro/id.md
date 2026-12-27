## Cara membuat tekstur tanpa sambungan dari foto

Pilih foto jarak dekat batu, pasir, rumput, atau kertas dengan pencahayaan merata. Beralih antara **Asli** dan **Berulang** untuk membandingkan pengulangan 3 × 3 sebelum dan sesudah pembauran. Perhatikan sambungan tempat empat sudut bertemu. Gunakan **Satu ubin** untuk memeriksa gambar yang akan diunduh.

Mulai dengan tumpang tindih 20%. Tambahkan jika garis lurus masih terlihat jelas. Kurangi jika detail tampak ganda. Alat ini membaurkan sisi yang berlawanan secara horizontal dan vertikal, termasuk transparansi. Alat ini tidak dapat menyelaraskan barisan bata, menghilangkan bayangan kuat, atau menyembunyikan objek mencolok yang berulang di setiap ubin. [Pangkas gambar](../image-cropper/) terlebih dahulu untuk mengecualikan unsur tersebut.

## Mengapa PNG lebih kecil daripada gambar saya?

Tumpang tindih menggunakan sebagian foto dua kali. Pada foto **1000 × 600 px** dengan 20%, tepi kiri dan kanan berbagi bidang selebar 200 px dan tepi atas dan bawah berbagi 120 px. Ubin yang dihasilkan berukuran **800 × 480 px**. Setiap tumpang tindih dibulatkan ke piksel utuh dengan minimum tiga piksel.

## Menggunakan tekstur berulang

Unduhan berisi satu ubin PNG dalam setiap mode pratinjau. Untuk latar belakang web, atur `background-repeat: repeat` di CSS. Pada material 3D, gunakan pembungkusan berulang di kedua sumbu. Untuk tekstur tinggi skala abu-abu, [pembuat normal map](../normal-map-generator/) dapat membungkus tepi saat menghitung detail permukaan.
