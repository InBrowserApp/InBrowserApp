## Tukar rekod XML kepada baris hamparan

Tampal XML atau buka fail UTF-8. Penukar mencadangkan unsur berulang. Semak laluan dan bilangan padanan, kemudian pilih koma, titik koma atau tab dan muat turun hasil. Pemprosesan kekal dalam pelayar.

Contohnya, dengan dua unsur `<item>` dalam `<catalog>`, pilih `/catalog/item` untuk mendapat dua baris. Entri `<item id="007"><name>Tea</name></item>` menghasilkan `item/@id` dan `item/name` dengan nilai `007` dan `Tea`. Import lajur ID sebagai teks dalam hamparan untuk mengekalkan sifar di hadapan.

## Bagaimanakah medan XML bersarang dikendalikan?

- Nama unsur membentuk laluan yang dipisahkan oleh `/`. Atribut bermula dengan `@`. Awalan ruang nama kekal dalam nama; perisytiharan ruang nama digugurkan.
- Medan berulang menggunakan lajur berasingan seperti `item/tag` dan `item/tag[2]`. Nilai hilang dan medan kosong muncul sebagai sel kosong. Lajur mengikut urutan medan mula-mula muncul.
- Memilih unsur baris lebih dalam mengecualikan unsur leluhur dan saudaranya. Contohnya `/catalog/item/tag` memberikan satu baris bagi setiap tag tanpa ID item.

## Apa yang perlu disemak sebelum membuka CSV?

Medan yang mengandungi pemisah, tanda petikan atau pemisah baris dipetik secara automatik. Untuk nilai yang boleh berjalan sebagai formula hamparan, penukar menawarkan awalan apostrof yang diaktifkan secara lalai. Kekalkannya untuk data yang tidak dikenali.

CSV paling sesuai untuk rekod yang teratur. Ia tidak dapat mengekalkan urutan teks bercampur unsur anak atau membezakan nilai hilang daripada nilai kosong. Untuk data hierarki, cuba [Penukar XML kepada JSON](/ms/tools/xml-to-json-converter/). Untuk menyunting jadual, buka [Editor CSV](/ms/tools/csv-editor/).
