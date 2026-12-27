## Mengonversi pernyataan INSERT ke CSV

Tempel satu atau beberapa pernyataan `INSERT INTO` atau buka file SQL dengan enkode UTF-8. Konversi berjalan di browser tanpa koneksi ke basis data. Pratinjau diperbarui saat Anda mengedit teks. Salin atau unduh CSV lengkap untuk memeriksa data awal di spreadsheet.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

Daftar kolom menjadi baris judul. Tanpa daftar ini, CSV dimulai dengan baris data pertama. Gunakan nama tabel, skema jika dicantumkan, urutan kolom, dan cara penulisan tanda kutip pada pengenal yang sama di semua pernyataan. Pisahkan pernyataan dengan titik koma.

## Sintaks SQL apa yang bisa digunakan?

Gunakan bentuk sederhana `INSERT INTO … VALUES` dengan angka desimal, nilai boolean, `NULL`, dan string dalam tanda kutip tunggal. Untuk menyisipkan apostrof dalam string, ketik apostrof dua kali. Koma dan jeda baris di dalam string tetap berada di bidang yang sama. Garis miring terbalik dalam string biasa dipertahankan apa adanya. Untuk string escape PostgreSQL, alat ini hanya mendukung dua garis miring terbalik berurutan dan apostrof yang didahului garis miring terbalik. Apit pengenal yang mengandung spasi dengan tanda kutip ganda atau backtick.

Alat ini membaca baris yang berisi nilai literal. Alat ini tidak bisa menjalankan kueri, mengevaluasi fungsi, menerapkan nilai bawaan, atau memulihkan basis data dari file dump. Hapus definisi skema dan pernyataan lain terlebih dahulu. Untuk membuka basis data SQLite, gunakan [Penampil SQLite](/id/tools/sqlite-viewer/). Untuk membuat pernyataan dari baris spreadsheet, gunakan [Konversi CSV ke SQL INSERT](/id/tools/csv-to-sql-insert-converter/).

## NULL, teks, dan rumus spreadsheet

Secara default, `NULL` dalam SQL dan string kosong sama-sama menghasilkan bidang kosong. Opsi NULL menuliskan teks `NULL` untuk nilai yang tidak ada sehingga hasilnya tampak sama dengan string literal `'NULL'`. CSV tidak menyimpan tipe data dari basis data.

Perlindungan rumus menambahkan apostrof sebelum teks yang bisa memicu rumus spreadsheet. Nonaktifkan fitur ini hanya jika Anda memercayai sumber data dan memerlukan teks asli. Impor pengenal sebagai teks di spreadsheet agar angka nol di awal dan bilangan panjang tetap utuh. Gunakan [Editor CSV](/id/tools/csv-editor/) untuk memeriksa bidang yang diekspor.
