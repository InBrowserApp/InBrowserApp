## Tukar tatasusunan JSON kepada jadual Markdown

Tampal tatasusunan objek atau buka fail JSON UTF-8. Setiap objek menjadi baris dan medan yang muncul kemudian turut mendapat lajur. Semak pratonton, kemudian salin Markdown ke README, isu atau permintaan tarik GitHub, atau muat turun `.md`.

`[{"name":"Maya","score":0},{"name":"Leo"}]` menghasilkan dua baris dengan `name` dan `score`. Skor Maya ialah `0`; sel Leo kosong kerana medan tiada. `null` yang jelas muncul sebagai teks `null`. Digit ID angka besar dikekalkan.

## Medan bersarang dan tatasusunan

Apabila pengembangan aktif, `{"contact":{"city":"Oslo"}}` menghasilkan lajur `contact.city`. Titik dalam kunci literal ditandakan dengan garis condong terbalik untuk membezakannya daripada laluan bersarang. Matikan pengembangan untuk mengekalkan objek sebagai JSON padat. Tatasusunan sentiasa kekal dalam satu sel.

Jika respons membungkus rekod dalam medan seperti `data`, salin tatasusunan itu sahaja. Semak struktur dahulu dengan [Pemformat JSON](/ms/tools/json-formatter/).

## Apa berlaku kepada aksara Markdown?

Penukar melepaskan aksara palang dan pemformatan supaya `A|B` kekal dalam satu sel. Pemisah baris dalam rentetan menjadi `<br>`. Pratonton menunjukkan data; butiran pemaparan seperti pautan automatik bergantung pada destinasi. Gunakan [Editor Jadual Markdown](/ms/tools/markdown-table-editor/) untuk mengubah penjajaran atau menyunting sel.

Pemprosesan kekal dalam pelayar. Had input ialah 64 KiB, 50 lajur dan 2,000 sel data termasuk yang kosong.
