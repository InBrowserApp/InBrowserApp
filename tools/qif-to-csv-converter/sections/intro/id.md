## Cara membuka file QIF di Excel

Pilih file Quicken Interchange Format atau coba contoh. Periksa tanggal, pihak transaksi, dan jumlah, lalu unduh CSV. Konversi berlangsung di browser tanpa perlu masuk ke bank.

Di Excel, impor file melalui **Data → Dari Teks/CSV**. Pilih UTF-8 dan pemisah koma. Impor tanggal sebagai teks jika urutannya tidak jelas. Misalnya, `03/04/2025` dapat berarti 4 Maret atau 3 April. Untuk jumlah, gunakan pemisah desimal dan ribuan dari rekening sumber. Spreadsheet dapat mengubah nilai ini jika CSV dibuka secara langsung.

## Apa yang terjadi pada transaksi yang dibagi?

Rekaman QIF berakhir dengan `^`. Baris D berisi tanggal, P pihak transaksi, dan T jumlah total. Untuk pembelian **−45.00** yang dibagi menjadi bahan makanan −30.00 dan perlengkapan rumah tangga −15.00, CSV memiliki satu baris dengan −45.00 di kolom jumlah. Sel rincian pembagian menyimpan baris kategori, memo, dan jumlah bersama-sama. Menjumlahkan kolom jumlah menghitung pembelian itu sekali saja.

## Rekening yang didukung dan batasan

Gunakan hasil ekspor rekening bank, kas, kartu kredit, aset, atau liabilitas. Konverter membaca nama rekening jika tersedia dan melewati daftar seperti kategori. Ekspor transaksi investasi secara terpisah. Ini adalah tabel transaksi, bukan cadangan seluruh pengaturan Quicken. Simpan file asli.

File dapat berisi hingga 50.000 transaksi dan berukuran maksimal 8 MiB. UTF-8 didukung dengan atau tanpa tanda urutan byte (BOM); UTF-16 memerlukan BOM. Jika dekode UTF-8 gagal, periksa pratinjau Windows-1252 dengan teliti. Teks yang menyerupai rumus spreadsheet mungkin diberi tanda petik tunggal di awal. Untuk format mutasi lain, gunakan [OFX atau QFX ke Excel](../ofx-to-excel/). Untuk menyesuaikan kolom sebelum impor, buka CSV di [editor CSV](../csv-editor/).
