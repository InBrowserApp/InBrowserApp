## Cara membuka fail QIF dalam Excel

Pilih fail Quicken Interchange Format atau cuba contoh. Semak tarikh, pihak transaksi dan amaun, kemudian muat turun CSV. Penukaran berjalan dalam pelayar tanpa perlu log masuk ke bank.

Dalam Excel, import fail menggunakan **Data → Daripada Teks/CSV**. Pilih UTF-8 dan pemisah koma. Import tarikh sebagai teks jika susunannya tidak jelas. Contohnya, `03/04/2025` boleh bermaksud 4 Mac atau 3 April. Bagi amaun, gunakan pemisah perpuluhan dan ribu daripada akaun sumber. Hamparan boleh mengubah nilai ini jika CSV dibuka secara terus.

## Apakah yang berlaku kepada transaksi berpecah?

Rekod QIF berakhir dengan `^`. Baris D mengandungi tarikh, P pihak transaksi dan T jumlah keseluruhan. Untuk pembelian **−45.00** yang dipecahkan kepada barangan runcit −30.00 dan barangan rumah −15.00, CSV mempunyai satu baris dengan −45.00 dalam lajur amaun. Sel butiran pecahan menyimpan baris kategori, memo dan amaun bersama-sama. Penjumlahan lajur amaun mengira pembelian itu sekali sahaja.

## Akaun yang disokong dan had

Gunakan eksport akaun bank, tunai, kad kredit, aset atau liabiliti. Penukar membaca nama akaun jika ada dan melangkau senarai seperti kategori. Eksport transaksi pelaburan secara berasingan. Ini ialah jadual transaksi, bukan sandaran semua tetapan Quicken. Simpan fail asal.

Fail boleh mengandungi sehingga 50,000 transaksi dan bersaiz maksimum 8 MiB. UTF-8 disokong dengan atau tanpa tanda tertib bait (BOM); UTF-16 memerlukan BOM. Jika penyahkodan UTF-8 gagal, semak pratonton Windows-1252 dengan teliti. Teks yang menyerupai formula hamparan mungkin ditambah tanda petik tunggal pada awalnya. Untuk format penyata lain, gunakan [OFX atau QFX kepada Excel](../ofx-to-excel/). Untuk melaraskan lajur sebelum import, buka CSV dalam [editor CSV](../csv-editor/).
