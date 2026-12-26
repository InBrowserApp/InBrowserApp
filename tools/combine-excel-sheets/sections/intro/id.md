## Cara menggabungkan lembar kerja Excel menjadi satu

Buka buku kerja XLSX dan pilih tab yang akan ditambahkan. Periksa jumlah baris dan catatan pertama dari setiap lembar yang dipilih. Aktifkan nama lembar sumber jika Anda perlu melacak asal setiap baris, lalu unduh buku kerja gabungan.

Baris mengikuti urutan tab asli dan catatan duplikat tetap ada. Untuk menggabungkan file terpisah terlebih dahulu, gunakan [Gabungkan File Excel](../merge-excel-files/). Untuk membagi buku kerja menjadi file terpisah, gunakan [Pembagi Buku Kerja Excel](../excel-workbook-splitter/).

## Bagaimana jika kolom berbeda?

Baris pertama yang tidak kosong di setiap lembar menjadi header. Jika January berisi `ID, Item, Units` dan February berisi `Item, ID, Region`, hasilnya memiliki `ID, Item, Units, Region`. Kolom dengan header sama disejajarkan dan bidang yang tidak ada dibiarkan kosong. Kolom opsional `source_sheet` menunjukkan tab asal; akhiran ditambahkan jika namanya bertabrakan.

Gunakan satu tabel per tab dengan header teks yang unik. Spasi di awal dan akhir diabaikan, tetapi `SKU` dan `sku` adalah kolom berbeda. Hapus baris judul, batalkan penggabungan sel, dan beri nama kolom yang belum bernama. Baris kosong dilewati. Batalkan pilihan tab ringkasan agar total tidak disertakan sebagai catatan.

## Apa yang disimpan dalam unduhan?

XLSX baru berisi nilai dan format angka. Rumus menjadi hasil terakhir yang disimpan. Jika hasil tidak ada atau sudah lama, hitung ulang dan simpan di Excel terlebih dahulu. Bagan, gaya, komentar, dan tautan tidak disertakan.

Tab tersembunyi dikecualikan. **Baris dan kolom tersembunyi pada lembar yang dipilih menjadi terlihat.** Periksa hasil sebelum berbagi. Buku kerja diproses secara lokal di browser Anda.
