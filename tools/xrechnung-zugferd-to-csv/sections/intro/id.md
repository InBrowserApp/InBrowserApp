## Gabungkan faktur XRechnung dan ZUGFeRD dalam satu CSV

Pilih atau seret beberapa file faktur sekaligus. Pratinjau menampilkan satu baris per faktur yang dapat dibaca. Pilih **Unduh CSV** untuk menyimpan semua faktur, meskipun pratinjau hanya menampilkan beberapa baris pertama. Buka CSV berformat UTF-8 di Excel, LibreOffice Calc, atau Google Sheets. Jika Excel menempatkan semua data dalam satu kolom, impor file sebagai UTF-8 dengan koma sebagai pemisah. Impor kolom nomor faktur sebagai teks agar angka nol di awal tetap tersimpan.

## File apa saja yang bisa digunakan?

XRechnung menggunakan XML UBL atau CII. Untuk ZUGFeRD 2.x dan Factur-X, pilih PDF yang memuat XML faktur tersemat atau XML faktur yang sudah diekstrak. Jika Anda hanya punya PDF biasa atau hasil pindai, minta faktur terstruktur kepada pengirim. File yang dilewati akan ditampilkan beserta nama dan alasannya. Anda tetap dapat mengunduh faktur yang berhasil dibaca.

## Memahami nominal dan nota kredit dalam hasil ekspor

CSV memuat nama file sumber, nomor faktur, tanggal faktur, pemasok, jenis dokumen, mata uang, total sebelum PPN, PPN, total termasuk PPN, dan jumlah yang harus dibayar. Setiap nominal diambil dari bidang faktur yang sesuai. Nominal yang tidak tersedia tetap kosong. Jumlah yang harus dibayar dapat berbeda dari total termasuk PPN karena pembayaran di muka atau pembulatan. Hasil ekspor mempertahankan mata uang dan tanda positif atau negatif yang tercantum, termasuk pada nota kredit. Filter menurut mata uang sebelum menjumlahkan nominal dan perhatikan jenis dokumen saat merekonsiliasi nota kredit.

File diproses di browser Anda. Simpan faktur asli untuk arsip. Gunakan [Penampil Faktur Elektronik](/id/tools/e-invoice-viewer/) untuk melihat rincian item dan pembayaran pada satu faktur.
