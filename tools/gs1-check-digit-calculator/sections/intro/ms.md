## Kira digit semak yang hilang

Pilih format nombor lengkap. Tampal satu pengecam setiap baris, termasuk sifar di hadapan. Contohnya, pilih **GTIN-13 (EAN-13) / GLN** dan masukkan `400638133393`. Kalkulator menambah `1` untuk menghasilkan `4006381333931`. Masukkan nombor lengkap untuk menyemak digit terakhirnya.

Nombor 12 digit boleh berupa UPC-A lengkap atau 12 digit pertama EAN-13. Format yang dipilih menentukan operasi. Jika senarai mengandungi pelbagai format, semak setiap format secara berasingan.

## Format GS1 yang manakah patut dipilih?

- **GTIN-8 (EAN-8)**: 7 digit dan satu digit semak. UPC-E termampat menggunakan peraturan berbeza.
- **GTIN-12 (UPC-A)**: 11 digit dan satu digit semak.
- **GTIN-13 (EAN-13)** dan **GLN**: 12 digit dan satu digit semak. GLN mengenal pasti pihak atau lokasi.
- **GTIN-14**: 13 digit dan satu digit semak, sering digunakan untuk satu kotak produk.
- **SSCC**: 17 digit dan satu digit semak untuk unit logistik seperti palet. Jangan masukkan pengecam aplikasi `(00)`.

## Cara digit semak GS1 berfungsi

Bermula dengan digit paling kanan **sebelum** digit semak, darab secara berselang-seli dengan 3 dan 1, kemudian jumlahkan hasilnya. Bagi `400638133393`, jumlahnya 89. Tambah 1 untuk mencapai 90, gandaan sepuluh berikutnya. Jika jumlah sudah berakhir dengan sifar, digit semaknya ialah 0.

Ketidakpadanan boleh berpunca daripada mana-mana kedudukan. Bandingkan seluruh nombor dengan sumber sebelum mengubahnya. Checksum yang betul tidak membuktikan bahawa GS1 mengeluarkan nombor itu atau bahawa ia milik syarikat tertentu.

Apabila menampal hasil ke dalam hamparan, formatkan lajur destinasi sebagai teks untuk mengekalkan sifar di hadapan dan nombor panjang. Gunakan [Penjana Kod Bar](/ms/tools/barcode-generator/) untuk menghasilkan kod bar atau [Penghurai Kod Bar GS1](/ms/tools/gs1-barcode-parser/) untuk memisahkan medan daripada imbasan.
