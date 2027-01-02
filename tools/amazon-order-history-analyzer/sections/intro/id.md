## Berapa total belanja saya di Amazon?

Gunakan riwayat pesanan ritel Amazon untuk melihat total nilai pesanan per tahun sebelum pengembalian dana. Pilih tahun untuk membandingkan bulan-bulan saat Anda memesan. Ganti mata uang untuk melihat hasil masing-masing secara terpisah. Ringkasan menampilkan jumlah pesanan unik dan pesanan terbesar selama periode tersebut. Anda dapat menyalinnya tanpa menyertakan ID pesanan, nama produk, atau alamat.

Di bagian privasi akun Amazon, minta salinan data Anda dan sertakan riwayat pesanan. Setelah arsip siap, ekstrak isinya dan pilih `Retail.OrderHistory.1.csv` atau `Order History.csv`. Buka satu file pesanan ritel setiap kali menganalisis. Browser membaca file di perangkat Anda tanpa meminta kata sandi Amazon.

## Mengapa jumlah pesanan bisa berbeda dari jumlah baris?

Satu pesanan bisa berisi beberapa produk. Misalnya, dua baris dengan `Order ID` yang sama dan nilai masing-masing 12.50 dan 7.50 USD dihitung sebagai satu pesanan senilai 20.00 USD. Satu pesanan lain senilai 5.00 USD membuat totalnya menjadi **25.00 USD untuk dua pesanan**. Pesanan terbesar bernilai 20.00 USD.

Alat ini menjumlahkan nilai `Total Owed` atau `Total Amount` setiap baris satu kali tanpa mengalikannya dengan `Quantity`. Baris duplikat tetap menambah total, jadi gunakan file asli tanpa menggabungkan salinan yang datanya tumpang tindih. Tanggal mengikuti hari yang tertera di `Order Date` tanpa konversi zona waktu.

## Baris mana saja yang dihitung?

Gunakan file UTF-8 dengan pemisah koma dan nama kolom berbahasa Inggris. Setiap baris harus memiliki ID pesanan, tanggal yang diawali `YYYY-MM-DD`, kode mata uang tiga huruf di `Currency`, dan nilai total baris minimal nol. Gunakan titik desimal dengan maksimal empat angka di belakang titik tanpa pemisah ribuan. Laporan menghitung baris yang dilewati di seluruh file.

Baris dengan nilai `Canceled` atau `Cancelled` di `Order Status` atau `Shipment Status` dikecualikan. Baris valid dengan status lain tetap dihitung, termasuk pesanan yang masih terbuka. Jika kolom status tidak ada atau diterjemahkan, pesanan yang dibatalkan mungkin tetap dihitung. Alat ini tidak mencocokkan data dengan pengembalian dana yang dicatat terpisah, file pembelian digital, atau transaksi bank. Hasilnya bisa berbeda dari jumlah bersih yang ditagihkan ke kartu Anda.

Periksa setiap baris di [editor CSV](../csv-editor/) atau kelompokkan data berdasarkan kolom lain dengan [pembuat tabel pivot](../pivot-table-generator/).
