## Cara mengonversi CSV ke JSON Lines

Tempel rentang spreadsheet atau buka file CSV atau TSV UTF-8. Periksa pemisah yang terdeteksi pada pratinjau. Secara default baris pertama menyediakan kunci JSON. Setiap header harus unik dan tidak kosong. Jika file dimulai dengan data, nonaktifkan opsi baris pertama untuk membuat kunci seperti `column1` dan `column2`.

Setiap rekaman data menjadi objek JSON terpisah. Baris kosong dilewati, sedangkan sel kosong tetap menjadi string kosong. Apit field yang berisi pemisah atau pergantian baris dengan tanda kutip. Pergantian baris dalam field bertanda kutip menjadi escape seperti `\n`, sehingga objek tetap dalam satu baris. Konversi berjalan secara lokal di browser.

## Contoh dengan kode produk

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Saat deteksi nilai diaktifkan, jumlah menjadi angka. Nol di awal membuat setiap kode produk tetap berupa teks.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Nonaktifkan deteksi untuk nomor akun dan pengenal lainnya. Secara default semua nilai adalah string. Deteksi mengenali angka JSON dan literal huruf kecil `true`, `false`, dan `null`, bahkan dalam field CSV bertanda kutip. Konverter menulis angka secara langsung, tetapi beberapa pembaca membulatkan bilangan bulat besar. Tanggal, desimal dengan koma, dan nilai dengan spasi di sekelilingnya tetap berupa teks.

## Kapan menggunakan JSONL atau NDJSON

[JSON Lines](https://jsonlines.org/) dan NDJSON menggunakan pergantian baris untuk memisahkan rekaman. Impor batch seperti BigQuery dapat membaca objek satu per satu. File UTF-8 yang diunduh tidak memiliki tanda urutan byte dan diakhiri pergantian baris. Salinan dan unduhan mencakup semua rekaman meskipun pratinjau dipersingkat.

Gunakan [penampil JSONL](../jsonl-viewer/) untuk memeriksa rekaman satu per satu. Untuk API yang memerlukan satu array, pilih [CSV ke JSON](../csv-to-json-converter/). Untuk mengembalikan rekaman ke spreadsheet, gunakan [JSONL ke CSV](../jsonl-to-csv-converter/).
