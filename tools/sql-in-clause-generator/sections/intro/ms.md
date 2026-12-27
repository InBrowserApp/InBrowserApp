## Tukar lajur hamparan menjadi penapis SQL

Salin lajur tanpa pengepala dan tampal satu nilai setiap baris. Pilih **IN** untuk padanan atau **NOT IN** untuk mengecualikan. Tampal fragmen selepas nama lajur dalam pertanyaan. Alat berjalan secara setempat dan tidak bersambung ke pangkalan data.

Contohnya tampal tiga kod produk berikut untuk menghasilkan pertanyaan dalam mod teks.

```text
0012
O'Brien
ACME, West
```

```sql
SELECT * FROM products
WHERE code IN ('0012', 'O''Brien', 'ACME, West')
```

Apostrof digandakan dalam literal SQL dan koma kekal sebahagian kod terakhir. Jika nilai berada dalam satu baris dipisah koma, gunakan [penukar senarai](/ms/tools/comma-separated-list-converter/) dahulu untuk meletakkan setiap item pada baris sendiri.

## Bila patut menggunakan integer?

Gunakan **Teks** untuk poskod, nombor akaun dengan sifar di hadapan dan nama. Masukkan nilai mentah tanpa petikan SQL. Mod integer menerima tanda pilihan dan membuang sifar di hadapan. Semua digit ID besar dikekalkan tetapi lajur pangkalan data mesti menyokong julatnya.

Baris kosong dilangkau. Matikan pemangkasan jika ruang di sekeliling penting. Pembuangan pendua mengekalkan kejadian pertama selepas pemformatan. Untuk senarai panjang, letakkan setiap nilai SQL pada satu baris dan gunakan [pemformat SQL](/ms/tools/sql-formatter-and-linter/) untuk baki pertanyaan.

## Bagaimana NULL dan garis condong terbalik dikendalikan?

Dalam mod teks NULL menjadi rentetan `'NULL'`. Nilai null pangkalan data memerlukan `IS NULL`. Untuk memasukkan baris berkod tiada sambil mengecualikan nilai tertentu, gunakan `code NOT IN ('A', 'B') OR code IS NULL`.

Gunakan SQLite atau PostgreSQL dengan `standard_conforming_strings` diaktifkan. Garis condong terbalik kekal literal dan boleh ditafsir berbeza pada tetapan lain. Dalam kod aplikasi, ikat nilai sebagai parameter pertanyaan. Untuk data besar, pertimbangkan jadual staging dan join.
