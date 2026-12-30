## Cara mengeksport papan Trello kepada CSV

Buka menu papan dalam Trello, pilih **Cetak, eksport dan kongsi**, kemudian eksport dalam format JSON. Simpan fail dan buka di sini. Semak pratonton dan muat turun CSV. Jika anda mempunyai fail ZIP untuk seluruh ruang kerja, ekstrak fail JSON bagi satu papan terlebih dahulu.

Menurut [panduan eksport Trello](https://support.atlassian.com/trello/docs/exporting-data-from-trello/), ahli papan boleh mengeksport data dalam format JSON. Ciri eksport CSV terbina dalam Trello memerlukan ruang kerja dengan pelan Premium. Alat ini membaca fail pada peranti anda tanpa menyambung ke akaun anda.

## Apakah kandungan setiap baris?

Setiap baris mewakili satu kad mengikut susunan dalam fail. Contohnya, kad dalam senarai Review yang ditugaskan kepada Ana dan Sam kekal dalam satu baris. Nama kedua-dua ahli dipaparkan dalam sel yang sama dan dipisahkan dengan koma bernoktah. Senarai dan ahli dipadankan mengikut ID. Jika tiada padanan, ID tetap dipaparkan. Bagi label tanpa nama, warna label dipaparkan jika ada.

Tajuk lajur CSV dalam bahasa Inggeris. Fail ini mengandungi perihalan, ID kad, pautan, tarikh mula dan tarikh akhir, status penyelesaian tugas yang mempunyai tarikh akhir serta aktiviti terakhir. Tarikh mengekalkan zon waktu asal. Kad yang diarkibkan turut disertakan. Untuk mengecualikan kad yang diarkibkan serta kad dalam senarai yang diarkibkan, tapis lajur `Card archived` dan `List archived` secara berasingan.

## Sebelum berkongsi hamparan

Alat ini melangkau kad tanpa nama yang sah. Komen, lampiran, medan tersuai dan item senarai semak tidak disertakan. Fail CSV ini bertujuan untuk pelaporan dan tidak boleh digunakan untuk memulihkan papan. Tanda petik tunggal ditambah pada awal teks yang mungkin ditafsirkan sebagai formula oleh aplikasi hamparan.

Sebelum berkongsi, semak perihalan peribadi dan nama ahli dalam [editor CSV](../csv-editor/) atau [buang lajur yang mengandungi maklumat sensitif](../csv-column-redactor/). Untuk menghasilkan buku kerja Excel, [tukar CSV kepada XLSX](../csv-to-xlsx-converter/).
