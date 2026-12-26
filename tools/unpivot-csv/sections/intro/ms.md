## Tukar jadual lebar kepada format panjang

Laporan jualan bulanan sering meletakkan setiap bulan dalam lajur berasingan. Banyak carta, pangkalan data dan alat analisis memerlukan satu lajur tarikh dan satu lajur nilai. **Nyahpangsi** mengulangi pengecam bagi setiap ukuran dan mengekalkan rekod individu tanpa menjumlahkannya.

Tampal julat daripada Excel atau Google Sheets, atau buka fail CSV atau TSV UTF-8. Gunakan nama yang berbeza bagi setiap lajur dalam baris pengepala. Pilih lajur untuk dikekalkan, seperti produk dan kedai. Namakan semula dua lajur baharu jika perlu. Pratonton mengikut susunan baris asal, kemudian susunan lajur asal.

## Contoh dua bulan

Untuk pengepala `Produk,Januari,Februari` dan baris `Teh,12,9`, kekalkan Produk dan namakan lajur baharu Bulan dan Jualan. Baris output ialah `Teh,Januari,12` dan `Teh,Februari,9`. Sepuluh produk dan dua belas lajur bulan menghasilkan **120 baris** apabila nilai kosong disertakan.

Matikan **Langkau nilai kosong** untuk mengekalkan ukuran yang tiada. Apabila dihidupkan, sel kosong dibuang tetapi sifar dikekalkan. Bagi pengecam yang bermula dengan sifar, import CSV yang dimuat turun sebagai teks dalam hamparan anda. Alat ini menambah apostrof sebelum kemungkinan formula semasa eksport.

## Bila perlu transpos atau pangsi?

Gunakan [alat transpos CSV](../csv-transposer/) untuk menukar seluruh paksi baris dan lajur. Gunakan [penjana jadual pangsi](../pivot-table-generator/) untuk meringkaskan rekod panjang mengikut kumpulan. Untuk buku kerja Excel, salin julat dahulu atau [eksport lembaran kerja ke CSV](../spreadsheet-data-export/).
