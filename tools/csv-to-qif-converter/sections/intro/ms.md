## Tukar penyata bank kepada QIF

Buka eksport CSV atau TSV untuk satu akaun dan satu mata wang. Jika bank meletakkan tajuk di atas jadual, pilih baris yang mengandungi nama lajur. Padankan tarikh, penerima dan amaun. Jika debit dan kredit dalam lajur berasingan, padankan pengeluaran dengan wang keluar dan deposit dengan wang masuk.

Semak jumlah dengan penyata anda. Pembelian mesti negatif dan deposit positif. Jika bank menggunakan amaun positif untuk pembelian kad, songsangkan tanda lajur amaun tunggal. Bagi `1,234`, pilih pemisah perpuluhan dengan jelas dan periksa sama ada pratonton menunjukkan integer 1234 atau perpuluhan 1.234.

## Pilih tarikh input dan output secara berasingan

Dalam CSV yang mendahulukan hari, `03/04/2026` bermaksud 3 April. Pilih output QIF yang mendahulukan bulan dan tarikh menjadi `D04/03/2026`. Pilih susunan tarikh yang sama dalam aplikasi penerima dan semak rekod pertama sebelum mengimport seluruh fail.

Untuk bayaran 48.25, `T-48.25` memberikan amaun bertanda. Baris `P`, `M` dan `L` masing-masing mengandungi penerima, memo dan kategori. Setiap transaksi berakhir dengan `^`. Pemisah baris dalam medan menjadi ruang. Tanda titik bertindih boleh memisahkan kategori dan subkategori, seperti `Food:Groceries`.

## Apakah yang boleh saya import?

Muat turun ialah fail Quicken Interchange Format UTF-8 untuk akaun bank, kad kredit atau tunai. Pilih akaun destinasi dan mata wang yang sepadan dalam perisian anda. Sokongan berbeza mengikut aplikasi dan versi. Semak pendua sebelum mengimport tarikh yang sama dua kali.

Gunakan sehingga 50,000 baris data dan 8 MiB. Setiap baris mewakili satu transaksi. Dagangan pelaburan, pindahan antara akaun dan kategori berpecah di luar skop penukar ini. Untuk membetulkan baris, gunakan [editor CSV](/ms/tools/csv-editor/). Untuk aplikasi yang memerlukan butiran akaun dan kod mata wang, cuba [CSV kepada OFX](/ms/tools/csv-to-ofx-converter/). Untuk memeriksa QIF sedia ada, gunakan [QIF kepada CSV](/ms/tools/qif-to-csv-converter/).
