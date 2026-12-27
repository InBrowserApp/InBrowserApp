## Susun foto mengikut tarikh diambil

Pilih foto JPEG, HEIC, PNG atau TIFF daripada satu atau beberapa kamera. Pilih format tarikh, semak nama fail yang dicadangkan dan muat turun ZIP. Ekstrak ke dalam folder baharu dan susun mengikut nama fail untuk melihat foto mengikut urutan pengambilan. Fail asal anda kekal di tempatnya.

Contohnya, foto bernama `IMG_4081.JPG` yang diambil pada 5 Mac 2024 pukul 14:07:09 menjadi `2024-03-05_14-07-09.JPG`. Kekalkan nama asal untuk mendapatkan `2024-03-05_14-07-09_IMG_4081.JPG`. Jika beberapa foto akan mempunyai nama yang sama, alat ini menambah `_002`, `_003` dan seterusnya mengikut urutan pemilihan. Nama yang panjang mungkin dipendekkan dan aksara yang tidak selamat diganti untuk pengekstrakan.

## Mengapa sesetengah foto dilangkau

Alat ini membaca tag EXIF `DateTimeOriginal` seperti yang direkodkan oleh kamera tanpa menukar zon waktu. Pastikan jam kamera sepadan sebelum menggabungkan koleksi. Tarikh pengubahsuaian fail boleh berubah apabila anda menyalin atau mengeditnya, jadi tarikh itu tidak digunakan sebagai ganti.

Tangkapan skrin, imej yang diedit dan foto daripada aplikasi pemesejan sering tidak mempunyai masa pengambilan yang lengkap. Semak fail dalam [pemapar EXIF](/ms/tools/exif-viewer/) atau gunakan [alat penamaan semula fail berkelompok](/ms/tools/batch-file-renamer/) untuk menomborkan fail tanpa tarikh.

ZIP mengandungi kandungan fail asal, termasuk data lokasi. Gunakan [pembersih metadata imej](/ms/tools/image-metadata-cleaner/) pada salinan yang dinamakan semula sebelum berkongsi jika anda mahu membuang maklumat tersebut.
