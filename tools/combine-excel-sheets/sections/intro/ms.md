## Cara menggabungkan lembaran kerja Excel menjadi satu

Buka buku kerja XLSX dan pilih tab untuk ditambah. Semak bilangan baris dan rekod pertama daripada setiap helaian yang dipilih. Hidupkan nama helaian sumber jika anda perlu menjejak asal setiap baris, kemudian muat turun buku kerja gabungan.

Baris mengikut susunan tab asal dan rekod pendua dikekalkan. Untuk menggabungkan fail berasingan dahulu, gunakan [Gabungkan Fail Excel](../merge-excel-files/). Untuk memisahkan buku kerja kepada fail berasingan, gunakan [Pemisah Buku Kerja Excel](../excel-workbook-splitter/).

## Apa berlaku jika lajur berbeza?

Baris pertama yang tidak kosong pada setiap helaian menyediakan pengepala. Jika January mempunyai `ID, Item, Units` dan February mempunyai `Item, ID, Region`, hasilnya mempunyai `ID, Item, Units, Region`. Lajur dengan pengepala sama dipadankan dan medan yang tiada dibiarkan kosong. Lajur pilihan `source_sheet` mengenal pasti tab asal; akhiran ditambah jika nama bercanggah.

Gunakan satu jadual bagi setiap tab dengan pengepala teks yang unik. Ruang di awal dan akhir diabaikan, tetapi `SKU` dan `sku` ialah lajur yang berbeza. Buang baris tajuk, nyahcantumkan sel dan namakan lajur yang tidak bernama. Baris kosong dilangkau. Nyahpilih tab ringkasan supaya jumlah tidak dimasukkan sebagai rekod.

## Apa yang disimpan dalam muat turun?

XLSX baharu mengandungi nilai dan format nombor. Formula menjadi hasil terakhir yang disimpan. Jika hasil tiada atau lapuk, kira semula dan simpan dalam Excel terlebih dahulu. Carta, gaya, komen dan pautan tidak disertakan.

Tab tersembunyi dikecualikan. **Baris dan lajur tersembunyi pada helaian yang dipilih akan kelihatan.** Semak hasil sebelum berkongsi. Buku kerja diproses secara setempat dalam pelayar anda.
