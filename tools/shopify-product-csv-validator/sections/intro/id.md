## Periksa CSV produk Shopify sebelum diimpor

Buka file CSV yang akan diimpor atau tempel isinya ke **CSV produk**. Pilih **Tambahkan produk baru** atau **Perbarui produk yang ada**. Pemeriksa menunjukkan nomor baris di spreadsheet beserta hal yang perlu diperbaiki. Pilih **Coba contoh** untuk melihat contoh varian duplikat dan harga yang formatnya keliru. CSV diproses di browser Anda.

## Perbaiki nama kolom dan urutkan baris varian

Produk baru memerlukan kolom `Title`. Untuk menambahkan varian atau memperbarui produk, sertakan juga `URL handle`. Pemeriksa mengenali nama kolom lama yang umum, seperti `Handle` dan `Variant Price`. Pertahankan nama kolom dari file ekspor Shopify, pisahkan kolom dengan koma, dan simpan file menggunakan pengodean UTF-8.

Letakkan semua baris untuk satu produk secara berurutan dengan handle yang sama. Isi judul produk pada baris pertama dan gunakan kombinasi nilai opsi yang berbeda untuk setiap varian. Contohnya, satu kaus dapat memiliki baris `Black` dan `Blue` dengan handle yang sama. Untuk menambahkan gambar lain, buat satu baris yang hanya berisi handle dan informasi gambar produk.

## Baca hasil pemeriksaan dan periksa kembali

Temukan baris yang dilaporkan di spreadsheet dengan menghitung baris judul sebagai baris 1. Perbaiki kesalahan terlebih dahulu, lalu tinjau peringatan yang berkaitan dengan pengaturan impor. Misalnya, ubah harga `$19.99` menjadi `19.99`. Simpan atau tempel kembali CSV yang diperbaiki, lalu pilih **Periksa CSV**.

Pemeriksa meninjau isi file. Saat proses impor, Shopify akan memeriksa pengaturan khusus toko, produk dan varian yang sudah ada, serta ketersediaan gambar. Lihat [format CSV produk Shopify](https://help.shopify.com/en/manual/products/import-export/using-csv) untuk mengetahui arti setiap kolom dan melihat contoh file ekspor.
