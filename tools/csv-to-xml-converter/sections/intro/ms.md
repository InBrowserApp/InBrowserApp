## Cara menukar CSV kepada XML

Tampal julat hamparan atau buka fail CSV atau TSV UTF-8. Semak pemisah yang dikesan pada pratonton. Kekalkan pilihan pengepala jika baris pertama mengandungi nama lajur. Jika tidak, baris pertama menjadi data dan lajur dinamakan `column1`, `column2` dan seterusnya.

Unsur akar membungkus dokumen. Setiap baris data menjadi unsur anak. Untuk katalog produk, tukar `rows` kepada `catalog` dan `row` kepada `product`. Dengan pengepala `sku,title`, rekod `001,"Tea & coffee, 2 kg"` menghasilkan XML ini.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Apa berlaku kepada nama lajur luar biasa?

Pengepala unik seperti `sku` menjadi nama unsur. Jika mana-mana pengepala kosong, berulang atau di luar peraturan nama yang disokong, setiap nilai menggunakan unsur medan, contohnya `<field name="Unit price">12.50</field>`. Ini mengekalkan ejaan dan urutan lajur. Namakan semula pengepala dalam [Editor CSV](/ms/tools/csv-editor/) jika pengimport memerlukan tag tertentu.

## Bersedia untuk import

Nilai kekal sebagai teks. Sel kosong menghasilkan unsur kosong. Petik medan yang mengandungi pemisah atau pemisah baris dan gandakan tanda petikan di dalamnya. Baris kosong dilangkau. Setiap rekod memerlukan bilangan medan yang sama.

Penukaran berjalan secara setempat. Input dihadkan kepada 256 KiB, 100 lajur dan 50,000 sel. Output XML dihadkan kepada 2 MiB. Untuk skema yang diperlukan, semak hasil dengan [Pengesah Skema XML](/ms/tools/xml-schema-validator/). Untuk mengekstrak baris daripada dokumen sedia ada, gunakan [XML kepada CSV](/ms/tools/xml-to-csv-converter/).
