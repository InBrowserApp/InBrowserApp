## Cara menggabungkan file CSV dengan satu header

Pilih dua file CSV atau TSV atau lebih, atau letakkan semuanya sekaligus. Baris pertama setiap file berisi nama kolom. Pratinjau menunjukkan bagaimana data disejajarkan. Gunakan panah untuk mengubah urutan file, lalu pilih **Unduh CSV gabungan**. Baris dalam setiap file tetap dalam urutan aslinya, termasuk duplikat.

## Bagaimana jika urutan kolom berbeda?

Coba laporan bulanan. Januari memiliki `Order ID,Item,Units`. Februari memiliki `Item,Order ID,Region`. File gabungan memiliki empat kolom dengan urutan `Order ID,Item,Units,Region`. Nomor pesanan Februari masuk ke `Order ID`, meskipun kolomnya berpindah. Wilayah Januari dan jumlah unit Februari tetap kosong.

Kolom muncul sesuai urutan pertama kali ditemukan. Spasi di sekitar judul diabaikan, tetapi `SKU` dan `sku` adalah kolom terpisah. Ubah nama judul yang kosong atau berulang di [Editor CSV](../csv-editor/) sebelum menggabungkan. Untuk melacak laporan asal suatu baris, pilih **Sertakan nama file sumber di setiap baris**. Kolom baru bernama `source_file` ditambahkan, dengan akhiran angka jika nama itu sudah dipakai.

## Menambahkan baris atau mencocokkan rekaman berdasarkan ID?

Tambahkan baris jika setiap file berisi kumpulan lain dari jenis rekaman yang sama, seperti pesanan dari bulan yang berbeda. Jika pesanan ada di satu file dan rincian pelanggan di file lain, gunakan [Gabungkan file CSV berdasarkan kolom](../join-csv-files/) untuk mencocokkannya berdasarkan ID pelanggan. Untuk membagi file gabungan menjadi file impor yang lebih kecil, gunakan [Pemecah CSV](../csv-splitter/).

## Format CSV apa yang didukung?

Gunakan UTF-8 atau UTF-16 dengan tanda urutan byte. Alat ini mendeteksi pemisah umum termasuk koma, titik koma, tab, dan garis vertikal. Jika koma desimal mengacaukan deteksi, tulis `sep=;` pada baris tersendiri di atas header untuk menggunakan titik koma sebagai pemisah. Pemisah baris dalam tanda kutip dipertahankan di dalam sel dan baris kosong dilewati. File unduhan menggunakan UTF-8, dipisahkan koma, dan memiliki tanda urutan byte. Nilai seperti `00123` mempertahankan angka nolnya dalam CSV. Impor kolom tersebut sebagai teks agar angka nol tetap terlihat di spreadsheet.

Penggabungan berlangsung di browser Anda. Nilai sel dipertahankan, termasuk teks yang mungkin dijalankan sebagai rumus oleh spreadsheet. Periksa file dari sumber yang tidak dikenal sebelum membuka hasilnya di spreadsheet.
