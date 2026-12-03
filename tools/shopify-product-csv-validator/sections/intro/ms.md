## Semak CSV produk Shopify sebelum import

Buka fail CSV yang hendak diimport atau tampalkan kandungannya dalam **CSV produk**. Pilih **Tambah produk baharu** atau **Kemas kini produk sedia ada**. Penyemak menunjukkan baris dalam hamparan dan perkara yang perlu dibetulkan. Pilih **Cuba contoh** untuk melihat contoh varian pendua dan harga yang tidak sah. CSV diproses dalam pelayar anda.

## Betulkan tajuk lajur dan kumpulkan baris varian

Produk baharu memerlukan lajur `Title`. Untuk menambah varian atau mengemas kini produk, sertakan juga `URL handle`. Penyemak mengenali tajuk lajur lama yang biasa digunakan, seperti `Handle` dan `Variant Price`. Kekalkan tajuk lajur daripada fail eksport Shopify, pisahkan lajur dengan koma dan simpan fail dengan pengekodan UTF-8.

Susun semua baris bagi satu produk secara berturutan dan gunakan handle yang sama. Letakkan tajuk produk pada baris pertama dan berikan gabungan nilai pilihan yang berbeza kepada setiap varian. Sebagai contoh, sehelai baju boleh mempunyai baris `Black` dan `Blue` yang menggunakan handle yang sama. Untuk menambah gambar, gunakan satu baris yang hanya mengandungi handle dan butiran gambar produk.

## Baca hasil semakan dan semak semula

Cari baris yang dilaporkan dalam hamparan dengan mengira baris tajuk sebagai baris 1. Betulkan ralat dahulu, kemudian teliti amaran yang berkaitan dengan tetapan import anda. Sebagai contoh, tukar harga `$19.99` kepada `19.99`. Simpan atau tampalkan semula CSV yang dibetulkan, kemudian pilih **Semak CSV**.

Penyemak meneliti kandungan fail. Semasa import, Shopify akan menyemak tetapan khusus kedai, produk dan varian sedia ada, serta ketersediaan gambar. Rujuk [format CSV produk Shopify](https://help.shopify.com/en/manual/products/import-export/using-csv) untuk takrif lajur dan contoh fail eksport.
