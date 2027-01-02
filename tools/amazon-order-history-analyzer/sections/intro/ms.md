## Berapakah jumlah perbelanjaan saya di Amazon?

Gunakan sejarah pesanan runcit Amazon untuk melihat nilai kasar pesanan setiap tahun. Pilih tahun untuk membandingkan bulan yang mempunyai pesanan. Tukar mata wang untuk melihat hasil bagi setiap mata wang secara berasingan. Ringkasan memaparkan bilangan pesanan yang berbeza dan pesanan terbesar dalam tempoh itu. Anda boleh menyalinnya tanpa menyertakan ID pesanan, nama produk atau alamat.

Di bahagian privasi akaun Amazon, minta salinan data anda dan sertakan sejarah pesanan. Apabila arkib tersedia, nyahzip arkib dan pilih `Retail.OrderHistory.1.csv` atau `Order History.csv`. Buka satu fail pesanan runcit pada satu masa. Pelayar membaca fail pada peranti anda tanpa meminta kata laluan Amazon.

## Mengapa bilangan pesanan boleh berbeza daripada bilangan baris?

Satu pesanan boleh mengandungi beberapa produk. Contohnya, dua baris dengan `Order ID` yang sama dan amaun masing-masing 12.50 dan 7.50 USD dikira sebagai satu pesanan bernilai 20.00 USD. Satu lagi pesanan bernilai 5.00 USD menjadikan jumlahnya **25.00 USD bagi dua pesanan**. Nilai pesanan terbesar ialah 20.00 USD.

Alat ini menjumlahkan nilai `Total Owed` atau `Total Amount` sekali bagi setiap baris tanpa mendarabkannya dengan `Quantity`. Baris berulang turut menambah jumlah, jadi gunakan fail asal tanpa menggabungkan salinan yang mengandungi data bertindih. Tarikh mengikut hari yang tercatat dalam `Order Date` tanpa penukaran zon waktu.

## Baris manakah yang diambil kira?

Gunakan fail UTF-8 yang dipisahkan dengan koma dan mempunyai tajuk lajur dalam bahasa Inggeris. Setiap baris mesti mempunyai ID pesanan, tarikh yang bermula dengan `YYYY-MM-DD`, kod mata wang tiga huruf dalam `Currency` dan jumlah baris sekurang-kurangnya sifar. Gunakan titik perpuluhan dengan maksimum empat tempat perpuluhan tanpa pemisah ribu. Laporan mengira baris yang dilangkau dalam keseluruhan fail.

Baris bertanda `Canceled` atau `Cancelled` dalam `Order Status` atau `Shipment Status` dikecualikan. Baris yang sah dengan status lain tetap dikira, termasuk pesanan yang masih terbuka. Jika lajur status tiada atau telah diterjemahkan, pesanan yang dibatalkan mungkin masih dikira. Alat ini tidak memadankan pesanan dengan bayaran balik yang direkodkan secara berasingan, fail pembelian digital atau transaksi bank. Hasilnya mungkin berbeza daripada amaun bersih yang dicaj pada kad anda.

Semak setiap baris dalam [penyunting CSV](../csv-editor/) atau kumpulkan data mengikut lajur lain dengan [penjana jadual pangsi](../pivot-table-generator/).
