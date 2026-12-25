## Mengubah satu kolom menjadi daftar yang dipisahkan koma

Tempel satu kolom kode produk dari Excel atau Google Sheets. Pilih **Satu item per baris** sebagai pemisah masukan dan **Koma (,)** sebagai pemisah keluaran. Tiga baris berisi `0012`, `0085`, dan `0012` akan menjadi `0012,0085,0012`. Urutan, angka nol di awal, dan item duplikat tetap dipertahankan.

Gunakan **Tukar pemisah** untuk membalik arah konversi tanpa mengganti teks asli. Untuk menempelkan hasil ke beberapa sel dalam satu baris spreadsheet, pilih **Tab** sebagai pemisah keluaran. Untuk menukar baris dan kolom seluruh tabel, gunakan [Tukar Baris dan Kolom CSV](/id/tools/csv-transposer/).

## Bagaimana cara memisahkan daftar jika ada koma dalam nama?

Pilih **Koma (,)** sebagai pemisah masukan dan **Satu item per baris** sebagai pemisah keluaran. Daftar `"Lee, Sam",Robin` menghasilkan dua baris. Baris pertama berisi `Lee, Sam` dan baris kedua berisi `Robin`. Letakkan tanda kutip pembuka di awal item. Jika ada tanda kutip ganda di dalam nilai yang sudah diapit tanda kutip, tulis tanda tersebut dua kali, seperti pada `"Size ""M"""`.

Dalam mode **Satu item per baris**, konverter membaca setiap baris sebagai teks biasa. Untuk pemisah lain, konverter mengenali nilai yang diapit tanda kutip dan menggabungkan baris sesuai urutan. Jika satu nilai dalam tanda kutip mencakup beberapa baris, pilih pemisah keluaran selain **Satu item per baris** agar nilai tersebut tetap menjadi satu item.

## Mempertahankan atau menghapus item kosong

Secara default, konverter memangkas spasi di awal dan akhir tiap item serta melewati item kosong. Untuk mempertahankan item kosong dalam `A,,C`, nonaktifkan **Lewati item kosong**. Untuk mempertahankan indentasi, nonaktifkan juga **Pangkas spasi di awal dan akhir tiap item**. Gunakan [Pengurut Baris Teks](/id/tools/text-line-sorter/) untuk mengurutkan baris atau menghapus duplikat.

Saat menempelkan teks dari sumber yang tidak tepercaya ke spreadsheet, gunakan sel berformat teks biasa. Beberapa aplikasi spreadsheet membaca nilai yang diawali `=` sebagai rumus.
