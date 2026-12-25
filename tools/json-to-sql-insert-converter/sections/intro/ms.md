## Tukar respons API kepada baris SQL

Tampal objek JSON atau tatasusunan objek, atau buka fail UTF-8. Pilih pangkalan data yang akan menjalankan pernyataan dan masukkan nama jadual sedia ada tanpa tanda petikan di sekelilingnya. Masukkan skema secara berasingan jika perlu. Semak pratonton sebelum menyalin atau memuat turun SQL. Penukar berjalan secara setempat dan tidak bersambung ke pangkalan data anda.

Contohnya, dengan SQLite dan jadual `users`, input ini

```json
[{ "id": 1, "name": "O'Neil" }, { "id": 2 }]
```

menghasilkan

```sql
INSERT INTO "users" ("id", "name") VALUES
  (1, 'O''Neil'),
  (2, NULL);
```

## Bagaimana nilai JSON dipetakan kepada SQL?

Setiap kunci peringkat teratas yang berbeza menjadi nama lajur dalam tanda petikan. Kunci yang tiada dan JSON `null` kedua-duanya menghasilkan SQL `NULL`, jadi medan yang tiada tidak mencetuskan nilai lalai lajur. Rentetan kosong kekal kosong. SQLite menganggap nama lajur ASCII yang hanya berbeza huruf besar kecil sebagai sama.

Nombor dikeluarkan seperti ditulis. Pangkalan data dan jenis lajur menentukan ketepatan yang disimpan. Kekalkan pengecam seperti `"0012"` sebagai rentetan dalam lajur teks. Boolean menjadi `TRUE` atau `FALSE` dalam PostgreSQL dan `1` atau `0` dalam SQLite.

Objek dan tatasusunan bersarang kekal bersama sebagai teks JSON. Untuk memisahkan sifat bersarang kepada lajur, gunakan [perata JSON](../json-flattener/) dahulu. Untuk data hamparan, gunakan [penukar CSV kepada SQL](../csv-to-sql-insert-converter/).

Output menggunakan kelompok sehingga 500 baris. Semak jenis lajur, kekangan dan keizinan sebelum menjalankannya. Mengulangi insert boleh menggandakan data atau melanggar kekangan unik.
