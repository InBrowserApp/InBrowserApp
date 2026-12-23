## Konversi rekaman XML menjadi baris spreadsheet

Tempel XML atau buka file UTF-8. Konverter menyarankan elemen berulang. Periksa jalur dan jumlah kecocokannya, lalu pilih koma, titik koma, atau tab dan unduh hasilnya. Pemrosesan tetap di browser.

Misalnya, dengan dua elemen `<item>` di dalam `<catalog>`, pilih `/catalog/item` untuk memperoleh dua baris. Entri `<item id="007"><name>Tea</name></item>` menghasilkan `item/@id` dan `item/name` dengan nilai `007` dan `Tea`. Impor kolom ID sebagai teks agar nol di depan tetap ada.

## Bagaimana bidang XML bersarang ditangani?

- Nama elemen membentuk jalur yang dipisahkan `/`. Atribut diawali `@`. Awalan namespace tetap dalam nama; deklarasi namespace dihilangkan.
- Bidang berulang memakai kolom terpisah seperti `item/tag` dan `item/tag[2]`. Nilai yang hilang dan bidang kosong tampil sebagai sel kosong. Kolom mengikuti urutan kemunculan pertama bidang.
- Memilih elemen baris yang lebih dalam mengecualikan leluhur dan saudaranya. Misalnya `/catalog/item/tag` menghasilkan satu baris per tag tanpa ID item.

## Apa yang perlu diperiksa sebelum membuka CSV?

Bidang yang mengandung pemisah, tanda kutip, atau pergantian baris otomatis diberi tanda kutip. Untuk nilai yang dapat berjalan sebagai rumus spreadsheet, konverter menawarkan awalan apostrof yang aktif secara default. Biarkan aktif untuk data yang tidak dikenal.

CSV paling cocok untuk rekaman teratur. CSV tidak dapat mempertahankan urutan teks yang bercampur dengan elemen anak atau membedakan nilai hilang dari nilai kosong. Untuk data hierarkis, coba [Konverter XML ke JSON](/id/tools/xml-to-json-converter/). Untuk mengedit tabel, buka [Editor CSV](/id/tools/csv-editor/).
