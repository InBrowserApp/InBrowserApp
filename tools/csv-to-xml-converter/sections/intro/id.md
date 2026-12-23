## Cara mengonversi CSV ke XML

Tempel rentang spreadsheet atau buka file CSV atau TSV UTF-8. Periksa pemisah yang terdeteksi pada pratinjau. Biarkan opsi header aktif jika baris pertama berisi nama kolom. Jika tidak, baris pertama menjadi data dan kolom disebut `column1`, `column2`, dan seterusnya.

Elemen akar membungkus dokumen. Setiap baris data menjadi elemen anak. Untuk katalog produk, ubah `rows` menjadi `catalog` dan `row` menjadi `product`. Dengan header `sku,title`, rekaman `001,"Tea & coffee, 2 kg"` menghasilkan XML ini.

```xml
<catalog>
  <product>
    <sku>001</sku>
    <title>Tea &amp; coffee, 2 kg</title>
  </product>
</catalog>
```

## Apa yang terjadi pada nama kolom yang tidak biasa?

Header unik seperti `sku` menjadi nama elemen. Jika ada header kosong, berulang, atau di luar aturan penamaan yang didukung, setiap nilai memakai elemen field, misalnya `<field name="Unit price">12.50</field>`. Ini mempertahankan ejaan dan urutan kolom. Ganti nama header di [Editor CSV](/id/tools/csv-editor/) jika pengimpor memerlukan tag tertentu.

## Menyiapkan impor

Nilai tetap berupa teks. Sel kosong menghasilkan elemen kosong. Apit bidang yang mengandung pemisah atau pergantian baris dengan tanda kutip dan gandakan tanda kutip di dalamnya. Baris kosong dilewati. Setiap rekaman harus memiliki jumlah bidang yang sama.

Konversi berjalan secara lokal. Input dibatasi 256 KiB, 100 kolom, dan 50.000 sel. Output XML dibatasi 2 MiB. Untuk skema yang diperlukan, periksa hasil dengan [Validator Skema XML](/id/tools/xml-schema-validator/). Untuk mengekstrak baris dari dokumen yang ada, gunakan [XML ke CSV](/id/tools/xml-to-csv-converter/).
