## Konversi laporan bank ke QIF

Buka ekspor CSV atau TSV untuk satu rekening dan satu mata uang. Jika bank menaruh judul di atas tabel, pilih baris yang berisi nama kolom. Cocokkan tanggal, penerima, dan jumlah. Jika debit dan kredit terpisah, petakan penarikan ke uang keluar dan setoran ke uang masuk.

Cocokkan total dengan laporan. Pembelian harus negatif dan setoran positif. Jika bank mencatat pembelian kartu sebagai angka positif, balik tanda pada kolom jumlah tunggal. Untuk `1,234`, pilih pemisah desimal secara eksplisit dan periksa apakah pratinjau menunjukkan bilangan bulat 1234 atau desimal 1.234.

## Pilih tanggal masukan dan keluaran secara terpisah

Dalam CSV dengan hari terlebih dahulu, `03/04/2026` berarti 3 April. Pilih keluaran QIF dengan bulan terlebih dahulu dan tanggal menjadi `D04/03/2026`. Pilih urutan tanggal yang sama di aplikasi tujuan dan periksa catatan pertama sebelum mengimpor seluruh file.

Untuk pembayaran 48.25, `T-48.25` menunjukkan jumlah bertanda. Baris `P`, `M`, dan `L` masing-masing berisi penerima, memo, dan kategori. Setiap transaksi berakhir dengan `^`. Pergantian baris dalam bidang menjadi spasi. Titik dua dapat memisahkan kategori dan subkategori, seperti `Food:Groceries`.

## Apa yang dapat saya impor?

Unduhan adalah file Quicken Interchange Format UTF-8 untuk rekening bank, kartu kredit, atau kas. Pilih rekening tujuan dan mata uang yang sesuai dalam perangkat lunak. Dukungan berbeda menurut aplikasi dan versi. Periksa duplikat sebelum mengimpor tanggal yang sama dua kali.

Gunakan hingga 50.000 baris data dan 8 MiB. Setiap baris mewakili satu transaksi. Transaksi investasi, transfer antar rekening, dan kategori terbagi tidak didukung. Untuk memperbaiki baris, gunakan [editor CSV](/id/tools/csv-editor/). Untuk aplikasi yang membutuhkan detail rekening dan kode mata uang, coba [CSV ke OFX](/id/tools/csv-to-ofx-converter/). Untuk memeriksa QIF yang ada, gunakan [QIF ke CSV](/id/tools/qif-to-csv-converter/).
