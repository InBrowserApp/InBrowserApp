## Cara menghitung nilai sekarang bersih

Masukkan jumlah yang Anda bayarkan hari ini sebagai investasi awal dengan angka positif. Isi nol jika tidak ada biaya awal. Tempel arus kas bersih sesuai urutan, satu nominal per baris. Setiap nominal diterima atau dibayarkan pada akhir periode dengan selang waktu yang sama. Awali biaya dengan tanda minus dan isi `0` pada baris untuk setiap periode tanpa arus kas. Gunakan satu mata uang untuk seluruh perhitungan.

Sesuaikan tingkat diskonto dengan periode arus kas. Gunakan tingkat tahunan untuk arus kas tahunan atau tingkat bulanan untuk arus kas bulanan. Misalnya, jika setiap baris mewakili satu tahun, masukkan `10` untuk tingkat diskonto 10% per tahun.

## Rumus dan contoh perhitungan NPV

Bagi setiap arus kas masa depan dengan `(1 + r)^t`. Variabel `r` adalah tingkat diskonto dalam bentuk desimal dan `t` adalah nomor periode. Jumlahkan semua nilai sekarang, lalu kurangi dengan investasi awal. Arus kas periode 0 tidak didiskontokan. Kalkulator membulatkan setiap nominal yang ditampilkan ke dua angka desimal dan menghitung total dari nilai sebelum pembulatan.

Misalnya, peralatan yang harganya 10.000 hari ini menghasilkan 3.000, 4.200, dan 6.800 pada akhir tahun pertama, kedua, dan ketiga. Dengan tingkat diskonto 10%, nilai sekarang dari seluruh penerimaan tersebut adalah 11.307,29. Setelah dikurangi harga beli, NPV yang diperoleh adalah **1.307,29**. Rumus yang setara dalam sintaks Excel berbahasa Inggris adalah `=NPV(10%,3000,4200,6800)-10000`. Kurangi biaya awal di luar fungsi NPV.

## Cara membaca hasil

NPV positif berarti pada tingkat diskonto yang dipilih, nilai sekarang dari proyeksi arus kas melebihi biaya awal. NPV negatif berarti nilainya lebih kecil daripada biaya awal. Coba naikkan tingkat diskonto atau turunkan perkiraan penerimaan untuk melihat seberapa sensitif hasilnya terhadap perubahan asumsi.

Jika jarak antartanggal pembayaran tidak teratur, gunakan fungsi XNPV di spreadsheet. Untuk memperkirakan pertumbuhan saldo dengan setoran rutin, gunakan [Kalkulator bunga majemuk](/id/tools/compound-interest-calculator/).
