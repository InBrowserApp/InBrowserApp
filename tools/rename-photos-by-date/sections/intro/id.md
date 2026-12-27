## Atur foto berdasarkan tanggal pengambilan

Pilih foto JPEG, HEIC, PNG, atau TIFF dari satu atau beberapa kamera. Pilih format tanggal, periksa nama yang disarankan, lalu unduh ZIP. Ekstrak ke folder baru dan urutkan berdasarkan nama file untuk melihat foto sesuai urutan pengambilan. File asli tetap di tempatnya.

Misalnya `IMG_4081.JPG` yang diambil pada 5 Maret 2024 pukul 14:07:09 menjadi `2024-03-05_14-07-09.JPG`. Jika nama asli dipertahankan, hasilnya `2024-03-05_14-07-09_IMG_4081.JPG`. Jika beberapa foto memiliki nama yang sama, alat menambahkan `_002`, `_003`, dan seterusnya sesuai urutan pemilihan. Nama panjang dapat dipersingkat dan karakter yang tidak aman diganti agar dapat diekstrak.

## Mengapa beberapa foto dilewati

Alat membaca tag EXIF `DateTimeOriginal` yang direkam kamera tanpa mengonversi zona waktu. Pastikan jam kamera sesuai sebelum menggabungkan koleksi. Tanggal modifikasi file dapat berubah saat disalin atau diedit sehingga tidak digunakan sebagai pengganti.

Tangkapan layar, gambar yang diedit, dan foto dari aplikasi pesan sering kali tidak memiliki waktu pengambilan lengkap. Periksa file dengan [penampil EXIF](/id/tools/exif-viewer/) atau gunakan [pengubah nama file massal](/id/tools/batch-file-renamer/) untuk memberi nomor pada file tanpa tanggal.

ZIP berisi konten file asli, termasuk data lokasi. Gunakan [pembersih metadata gambar](/id/tools/image-metadata-cleaner/) pada salinan yang sudah diubah namanya jika Anda ingin menghapus informasi itu sebelum berbagi.
