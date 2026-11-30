## Cara mengonversi CSV ke Parquet

Seret dan letakkan file CSV berformat UTF-8 atau klik **Pilih file CSV**. Konverter mendeteksi pemisah umum seperti koma, titik koma, tab, dan garis vertikal. Jika hasil deteksi keliru, pilih pemisah yang sesuai dari menu. Biarkan opsi nama kolom aktif untuk memakai baris pertama sebagai nama kolom, atau nonaktifkan jika baris tersebut berisi data. Gunakan file contoh untuk melihat cara konversi tanpa membuka data Anda sendiri.

Periksa tipe kolom dan contoh nilainya, lalu pilih **Unduh Parquet**. Hasil unduhan berupa file Apache Parquet yang dikompresi dengan Snappy. Anda bisa menjalankan kueri dengan DuckDB atau membacanya di Python dengan pandas dan PyArrow. Parquet menyimpan data per kolom agar mesin analitik dapat membaca hanya kolom yang dibutuhkan oleh kueri.

## Tipe kolom dan nol di awal

CSV menyimpan nilai sebagai teks. Konverter memeriksa semua baris data dan menyarankan tipe Parquet untuk setiap kolom. Tipe yang tersedia mencakup teks, bilangan bulat 64 bit bertanda, bilangan titik mengambang presisi ganda, Boolean (`true` atau `false`), dan tanggal berformat ISO (`YYYY-MM-DD`). Bidang kosong dan sel yang tidak ada akan menjadi null. Anda dapat mengubah tipe kolom menjadi Teks atau memilih tipe lain yang sesuai dengan nilainya.

Deretan digit dengan nol di awal akan menjadi Teks secara default. Pertahankan tipe tersebut untuk kode pos, kode produk, dan ID pelanggan agar nilai seperti `00123` tetap tersimpan sebagai `00123`. Jika dipilih tipe bilangan bulat, nilainya akan tersimpan sebagai `123`. Bilangan presisi ganda dapat membulatkan nilai desimal. Pilih Teks jika Anda ingin menyimpan angka desimal persis seperti tertulis.

## Pemrosesan lokal dan konversi Parquet kembali ke CSV

File dibaca dan dikonversi di latar belakang dalam browser. Tidak ada data yang diunggah. Ukuran maksimum file bergantung pada memori yang tersedia bagi browser. Buka Penampil Parquet melalui tautan di halaman untuk memeriksa skema hasil, menelusuri baris, atau mengekspor seluruh file Parquet ke CSV.
