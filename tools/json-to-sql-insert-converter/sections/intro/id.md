## Ubah respons API menjadi baris SQL

Tempel objek JSON atau array objek, atau buka file UTF-8. Pilih database yang akan menjalankan pernyataan dan masukkan nama tabel yang sudah ada tanpa tanda kutip di sekelilingnya. Masukkan skema secara terpisah jika perlu. Periksa pratinjau sebelum menyalin atau mengunduh SQL. Konverter berjalan secara lokal dan tidak pernah terhubung ke database Anda.

Misalnya, dengan SQLite dan tabel `users`, input ini

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

menghasilkan

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Bagaimana nilai JSON dipetakan ke SQL?

Setiap kunci tingkat teratas yang berbeda menjadi nama kolom dalam tanda kutip. Kunci yang hilang dan JSON `null` sama-sama menghasilkan SQL `NULL`, sehingga bidang yang hilang tidak memicu nilai default kolom. String kosong tetap kosong. SQLite menganggap nama kolom ASCII yang hanya berbeda kapitalisasi sebagai sama.

Angka dikeluarkan sebagaimana ditulis. Database dan tipe kolom menentukan presisi yang disimpan. Pertahankan pengenal seperti `"0012"` sebagai string dalam kolom teks. Boolean menjadi `TRUE` atau `FALSE` di PostgreSQL dan `1` atau `0` di SQLite.

Objek dan array bertingkat tetap bersama sebagai teks JSON. Untuk memisahkan properti bertingkat menjadi kolom, gunakan [perata JSON](../json-flattener/) terlebih dahulu. Untuk data spreadsheet, gunakan [konverter CSV ke SQL](../csv-to-sql-insert-converter/).

Output menggunakan kelompok hingga 500 baris. Periksa tipe kolom, batasan, dan izin sebelum menjalankannya. Mengulangi insert dapat menggandakan data atau melanggar batasan unik.
