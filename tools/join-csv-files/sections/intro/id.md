## Cara menggabungkan dua file CSV berdasarkan kolom

Buka kedua file CSV dan pilih kolom pencocokan di masing-masing file. Judul kolom boleh berbeda, misalnya `SKU` di daftar harga dan `Product code` di file inventaris. Letakkan judul kolom di baris pertama yang berisi data pada kedua file. Pilih **Gabungkan file** untuk menggabungkan datanya.

Pencocokan mengikuti nilai yang tertulis di kolom pilihan. Sebagai contoh, `0012` dan `12` dianggap sebagai kunci yang berbeda. Baris dengan kunci kosong tetap tidak memiliki pasangan. Coba contoh harga dan stok untuk melihat produk dengan catatan stok yang cocok, produk yang tidak memiliki catatan stok, dan stok produk yang tidak ada di daftar harga.

## Lihat hasil pencocokan dan temukan baris tanpa pasangan

Tampilan **Cocok** memuat hasil gabungan dari baris yang memiliki pasangan. **Hanya di file pertama** dan **Hanya di file kedua** menampilkan baris yang tidak memiliki pasangan di file lain. **Semua baris** mencakup keduanya. File unduhan memuat seluruh baris dari tampilan yang sedang aktif, meskipun pratinjau hanya menampilkan beberapa baris pertama.

Laporan menyatukan kolom pencocokan menjadi satu kolom kunci dan menambahkan status pencocokan. Kolom lain dari kedua file tetap disertakan, dengan nama yang dibedakan jika judulnya berulang. Jika satu kunci muncul beberapa kali, setiap pasangan yang cocok menghasilkan satu baris. Misalnya, satu baris harga dan dua baris stok untuk SKU yang sama akan menghasilkan dua baris gabungan.

## Gunakan CSV di spreadsheet

File yang diunduh berupa CSV dengan pengodean UTF-8 dan dapat diimpor ke Excel, Google Sheets, atau LibreOffice. Impor kolom pengenal sebagai teks agar nol di awal tetap tersimpan. Kedua file sumber diproses di browser Anda.
