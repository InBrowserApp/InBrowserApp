## Ubah kolom spreadsheet menjadi filter SQL

Salin kolom tanpa judul dan tempel satu nilai per baris. Pilih **IN** untuk mencocokkan atau **NOT IN** untuk mengecualikan. Tempel fragmen setelah nama kolom dalam kueri. Alat bekerja lokal dan tidak terhubung ke basis data.

Misalnya tempel tiga kode produk berikut untuk menghasilkan kueri dalam mode teks.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

Apostrof digandakan dalam literal SQL dan koma tetap menjadi bagian kode terakhir. Jika nilai berada dalam satu baris dipisah koma, gunakan [pengonversi daftar](/id/tools/comma-separated-list-converter/) terlebih dahulu untuk memisahkannya.

## Kapan menggunakan bilangan bulat?

Gunakan **Teks** untuk kode pos, nomor akun dengan nol di depan, dan nama. Masukkan nilai mentah tanpa tanda kutip SQL. Mode bilangan bulat menerima tanda opsional dan menghapus nol di depan. Semua digit ID besar dipertahankan tetapi kolom basis data harus mendukung rentangnya.

Baris kosong dilewati. Matikan pemangkasan jika spasi tepi penting. Penghapusan duplikat mempertahankan kemunculan pertama setelah pemformatan. Untuk daftar panjang, tempatkan setiap nilai SQL pada satu baris dan gunakan [pemformat SQL](/id/tools/sql-formatter-and-linter/) untuk sisa kueri.

## Bagaimana NULL dan garis miring terbalik ditangani?

Dalam mode teks, NULL menjadi string `'NULL'`. Nilai null basis data memerlukan `IS NULL`. Untuk menyertakan baris berkode hilang sambil mengecualikan nilai tertentu, gunakan `code NOT IN ('A', 'B') OR code IS NULL`.

Gunakan SQLite atau PostgreSQL dengan `standard_conforming_strings` aktif. Garis miring terbalik tetap literal dan dapat ditafsirkan berbeda dalam pengaturan lain. Dalam kode aplikasi, ikat nilai sebagai parameter kueri. Untuk data besar, pertimbangkan tabel staging dan join.
