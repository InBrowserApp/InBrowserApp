## Periksa feed Google Shopping sebelum diunggah

Buka file produk Google Merchant Center atau tempel isinya. Alat ini membaca teks berpemisah tab dan XML Google dalam format RSS atau Atom. Anda juga bisa memeriksa data CSV sebelum menyimpannya sebagai file berpemisah tab untuk Merchant Center. Pilih **Coba contoh** untuk melihat bagaimana atribut yang belum diisi dan tautan yang salah format dilaporkan. File Anda diproses di browser.

## Perbaiki atribut, harga, ketersediaan, dan tautan

Setiap produk memerlukan `id` tersendiri serta atribut dasar seperti judul, deskripsi, tautan produk, tautan gambar, harga, dan ketersediaan. Gunakan nama atribut dalam bahasa Inggris dan pertahankan garis bawah dalam nama seperti `image_link`. Laporan menunjukkan baris spreadsheet atau item XML dan menampilkan ID produk jika tersedia.

Tulis harga seperti `19.99 USD`, dengan titik desimal dan kode mata uang tiga huruf. Gunakan `in_stock`, `out_of_stock`, `preorder`, atau `backorder` untuk ketersediaan. Tambahkan `availability_date` untuk produk yang dapat dipesan sebelum rilis atau saat menunggu stok masuk. Gunakan tautan HTTP atau HTTPS yang lengkap dan ganti spasi dalam URL dengan `%20`.

## Periksa kembali feed yang telah diperbaiki

Edit file asli, lalu buka kembali file tersebut atau tempel data yang telah diperbarui dan pilih **Periksa feed**. Pada file teks, baris 1 adalah header. Pada XML, nomor item mengikuti urutan produk di dalam file.

Pemeriksaan ini meninjau isi feed dan format tautan. Merchant Center juga membandingkan feed dengan halaman produk serta menerapkan aturan yang berlaku untuk pasar, kategori, dan akun Anda. Lihat [spesifikasi data produk Google](https://support.google.com/merchants/answer/7052112?hl=en) untuk mengetahui persyaratan tersebut dan atribut lainnya.
