## Semak suapan Google Shopping sebelum muat naik

Buka fail produk Google Merchant Center atau tampalkan kandungannya. Alat ini boleh membaca teks yang dipisahkan dengan tab dan XML Google dalam format RSS atau Atom. Anda juga boleh menyemak data CSV sebelum menyimpannya sebagai fail dipisahkan tab untuk Merchant Center. Pilih **Cuba contoh** untuk melihat cara atribut yang tiada dan pautan yang salah format dilaporkan. Fail anda diproses dalam penyemak imbas.

## Betulkan atribut, harga, status stok dan pautan

Setiap produk memerlukan `id` tersendiri serta atribut asas seperti tajuk, perihalan, pautan produk, pautan imej, harga dan status stok. Gunakan nama atribut dalam bahasa Inggeris dan kekalkan garis bawah dalam nama seperti `image_link`. Laporan menunjukkan baris hamparan atau item XML, bersama-sama ID produk jika ada.

Tulis harga seperti `19.99 USD`, dengan titik perpuluhan dan kod mata wang tiga huruf. Gunakan `in_stock`, `out_of_stock`, `preorder` atau `backorder` untuk status stok. Tambahkan `availability_date` untuk item yang boleh diprapesan atau dipesan sementara menunggu stok baharu. Gunakan pautan HTTP atau HTTPS yang lengkap dan gantikan ruang dalam URL dengan `%20`.

## Semak semula suapan yang telah dibetulkan

Edit fail asal, kemudian buka semula fail atau tampalkan data yang dikemas kini dan pilih **Semak suapan**. Dalam fail teks, baris 1 ialah pengepala. Dalam XML, nombor item mengikut turutan produk dalam fail.

Alat ini menyemak kandungan suapan dan format pautan. Merchant Center turut membandingkan suapan dengan halaman produk dan menggunakan peraturan bagi pasaran, kategori dan akaun anda. Lihat [spesifikasi data produk Google](https://support.google.com/merchants/answer/7052112?hl=en) untuk mengetahui syarat tersebut dan atribut tambahan.
