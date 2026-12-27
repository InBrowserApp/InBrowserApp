## Cara menukar CSV kepada JSON Lines

Tampal julat hamparan atau buka fail CSV atau TSV UTF-8. Semak pemisah yang dikesan pada pratonton. Secara lalai, baris pertama menyediakan kunci JSON. Setiap pengepala mesti unik dan tidak kosong. Jika fail bermula dengan data, matikan pilihan baris pertama untuk menjana kunci seperti `column1` dan `column2`.

Setiap rekod data menjadi objek JSON yang berasingan. Baris kosong dilangkau, manakala sel kosong kekal sebagai rentetan kosong. Apit medan yang mengandungi pemisah atau pemisah baris dengan tanda petikan. Pemisah baris dalam medan bertanda petikan menjadi urutan lepas seperti `\n`, supaya objek kekal pada satu baris. Penukaran berjalan secara setempat dalam pelayar.

## Contoh dengan kod produk

```csv
sku,title,qty
001,"Tea, green",2
002,Coffee,0
```

Apabila pengesanan nilai dihidupkan, kuantiti menjadi nombor. Sifar di hadapan memastikan setiap kod produk kekal sebagai teks.

```jsonl
{"sku":"001","title":"Tea, green","qty":2}
{"sku":"002","title":"Coffee","qty":0}
```

Matikan pengesanan untuk nombor akaun dan pengecam lain. Secara lalai semua nilai ialah rentetan. Pengesanan mengenali nombor JSON dan literal huruf kecil `true`, `false` dan `null`, walaupun dalam medan CSV bertanda petikan. Penukar menulis nombor secara terus, tetapi sesetengah pembaca membundarkan integer besar. Tarikh, perpuluhan dengan koma dan nilai dengan ruang di sekelilingnya kekal sebagai teks.

## Bila menggunakan JSONL atau NDJSON

[JSON Lines](https://jsonlines.org/) dan NDJSON menggunakan pemisah baris antara rekod. Import kelompok seperti BigQuery boleh membaca satu objek pada satu masa. Fail UTF-8 yang dimuat turun tidak mempunyai tanda tertib bait dan berakhir dengan baris baharu. Salinan dan muat turun merangkumi semua rekod walaupun pratonton dipendekkan.

Gunakan [pemapar JSONL](../jsonl-viewer/) untuk memeriksa rekod individu. Untuk API yang memerlukan satu tatasusunan, pilih [CSV kepada JSON](../csv-to-json-converter/). Untuk membawa rekod kembali ke hamparan, gunakan [JSONL kepada CSV](../jsonl-to-csv-converter/).
