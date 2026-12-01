## Cara menemukan berkas duplikat dalam folder

Pilih **Pilih folder** untuk memindai folder dan subfoldernya. Coba folder unduhan, foto yang diekspor, atau cadangan lama. Laporan mengelompokkan berkas dengan isi identik dan menampilkan jalur setiap salinan. Gunakan **Salin jalur** untuk menyimpan daftar setiap grup saat meninjau berkas di pengelola berkas. Pemindaian berjalan di peramban dan berkas tetap berada di perangkat Anda.

## Bagaimana duplikat berkas dideteksi?

Berkas dengan ukuran yang sama menjadi kandidat. Alat membaca setiap kandidat dalam beberapa bagian dan membandingkan checksum SHA-256 dengan kandidat lain yang ukurannya sama. Misalnya, `Downloads/photos/beach.jpg` dan `Downloads/backup/beach-copy.jpg` muncul dalam grup yang sama jika byte-nya identik. Foto yang diubah ukurannya, dokumen yang diedit, atau berkas yang hanya bernama sama dapat memiliki isi yang berbeda.

## Apa arti ukuran salinan tambahan?

Alat menghitung berkas yang dapat dihapus jika Anda menyimpan satu salinan dari setiap grup. Grup dengan tiga salinan berkas 4 MiB memiliki dua salinan tambahan dengan total 8 MiB. Grup dengan salinan tambahan terbesar muncul lebih dahulu. Pilih jalur yang akan disimpan berdasarkan lokasi Anda menggunakan berkas. Pemindahan atau penghapusan dilakukan di pengelola berkas.
