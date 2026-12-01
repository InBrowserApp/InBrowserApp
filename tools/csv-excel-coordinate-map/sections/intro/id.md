## Cara memetakan koordinat CSV dan Excel

Buka file CSV, XLSX, atau XLS. Letakkan nama kolom pada baris pertama yang berisi data, dengan lintang dan bujur di kolom terpisah. Pilih lembar kerja jika buku kerja memiliki lebih dari satu. Alat mengenali judul seperti `latitude` dan `longitude`; pilih kolom sendiri jika judulnya berbeda. Pilih kolom label untuk menampilkan nama saat Anda memeriksa titik. Jika CSV tidak dapat dibuka, simpan sebagai CSV UTF-8 di aplikasi spreadsheet Anda, lalu coba lagi.

## Koordinat apa yang dapat dipetakan?

Gunakan lintang dan bujur WGS 84 dalam derajat desimal, misalnya lintang `40.7128` dan bujur `-74.0060` untuk New York. Lintang berkisar dari −90 hingga 90 dan bujur dari −180 hingga 180. Jika tabel menggunakan X dan Y, tetapkan X untuk bujur dan Y untuk lintang. Baris dengan koordinat kosong atau tidak valid dihitung sebagai baris yang dilewati. Alat ini membaca koordinat yang sudah ada, jadi alamat dan koordinat timur-utara terproyeksi perlu dikonversi terlebih dahulu.

## Apa yang disimpan dalam file GeoJSON?

Unduh data titik pada peta sebagai GeoJSON FeatureCollection. Koordinat disimpan dalam urutan bujur, lintang dan setiap titik ekspor membawa nilai baris sumber sebagai properti. Hasilnya dapat dibuka di GIS atau penampil GeoJSON lain. Peta dan pemrosesan file berjalan di browser Anda.
