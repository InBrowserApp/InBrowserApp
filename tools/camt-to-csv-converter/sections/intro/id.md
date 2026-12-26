## Bagaimana membuka mutasi CAMT.053 di Excel?

Pilih mutasi **CAMT.053 XML** dari bank atau coba contoh. Periksa rekening, tanggal, dan jumlah pada pratinjau, lalu unduh CSV. Di Excel, impor sebagai UTF-8 dengan pemisah koma. Atur kolom rekening dan referensi sebagai **Teks** untuk mempertahankan nol di awal. Jika spreadsheet menggunakan koma desimal, pilih pengaturan wilayah yang membaca titik desimal saat mengimpor jumlah.

## Transaksi apa yang muncul di CSV?

Setiap entri bank (`Ntry`) menjadi satu baris. Kredit EUR 1250.00 ditampilkan sebagai **1250.00** dan debit EUR 48.75 sebagai **-48.75**. Mata uang memiliki kolom tersendiri. Saring berdasarkan rekening, mata uang, dan status entri sebelum menjumlahkan nilai. Saldo awal dan akhir tidak disertakan.

Pembayaran kelompok dapat memuat beberapa rincian transaksi dalam satu entri. Konverter menyimpan total bank sekali saja dan menggabungkan nama serta rincian pembayaran yang tersedia dalam baris yang sama. Tanggal pembukuan mencatat kapan bank membukukan entri; tanggal valuta digunakan untuk menghitung bunga.

## File apa yang dapat digunakan?

Gunakan mutasi bank ISO 20022 UTF-8 tanpa kompresi yang berisi pesan `BkToCstmrStmt`. Laporan CAMT.052, pemberitahuan CAMT.054, dan instruksi pembayaran adalah pesan yang berbeda. CSV merupakan ringkasan. Simpan XML untuk rekonsiliasi dan rincian khusus bank.

Untuk ekspor bank lain, coba [OFX ke Excel](../ofx-to-excel/) atau [QIF ke CSV](../qif-to-csv-converter/).
