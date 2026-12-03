## Bandingkan pencairan Stripe dengan dana masuk di rekening bank

Di Stripe, buka **Payout reconciliation** dan unduh CSV **Itemized** untuk pencairan otomatis. Sertakan ID dan tanggal pencairan, ID transaksi saldo, kategori pelaporan, mata uang, jumlah kotor, biaya, dan jumlah bersih. Sertakan kode referensi pencairan atau ID pelacakan jika tersedia. Ekspor mutasi rekening penerima untuk rentang tanggal yang mencakup pencairan tersebut.

Buka kedua CSV, lalu pilih kolom tanggal, jumlah, dan mata uang pada mutasi bank jika diperlukan. Jika file tidak memiliki kolom mata uang, pilih mata uang rekeningnya. Masukkan jumlah dalam satuan utama mata uang, misalnya `1234.56` USD. Gunakan nilai positif untuk dana masuk. Anda juga dapat memilih kolom referensi atau keterangan bank untuk membantu pencocokan. Kedua file diproses di browser Anda.

Tambahkan nama kolom pada baris pertama CSV bank. Gunakan titik sebagai pemisah desimal untuk nominal pada ekspor Stripe.

## Periksa kecocokan, biaya, dan pengembalian dana per pencairan

Alat ini mengelompokkan baris Stripe menurut ID pencairan, menjumlahkan nilai bersih, serta menampilkan biaya dan pengembalian dana dalam mata uang terkait. Alat ini mengutamakan kecocokan berdasarkan ID pencairan, kode referensi, atau ID pelacakan unik. Jika referensi cocok tetapi jumlah atau mata uang berbeda, transaksi tetap ditampilkan dalam laporan untuk ditinjau. Tanpa referensi, alat ini menyarankan satu transaksi dana masuk yang memiliki jumlah dan mata uang yang sama serta berselisih paling lama tiga hari dari tanggal pencairan Stripe.

Jika beberapa transaksi bank atau pencairan mungkin cocok, periksa mutasi rekening sebelum memilih pasangan. Tanggal pencairan Stripe digunakan untuk pelaporan, sehingga bank bisa mencatat dana masuk pada tanggal berbeda. Jika file bank juga berisi setoran lain, setoran tersebut bisa muncul sebagai dana masuk yang belum cocok.

## Ekspor selisih untuk ditinjau lebih lanjut

Pilih **Ekspor selisih** untuk menyimpan saran pencocokan, selisih jumlah atau mata uang, dan baris yang belum cocok dalam CSV. Gunakan ID pencairan dan nomor baris pada mutasi bank untuk mencari setiap transaksi dalam file asli. Lihat [laporan rekonsiliasi pencairan Stripe](https://docs.stripe.com/reports/payout-reconciliation) untuk mengetahui kolom ekspor dan waktu pencairan otomatis.

Selisih adalah kredit bank dikurangi jumlah neto Stripe dan dihitung hanya jika mata uangnya sama.
