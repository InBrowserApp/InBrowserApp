## Tukar tatasusunan JSON kepada jadual HTML

Tampal tatasusunan objek atau buka fail JSON UTF-8. Setiap objek menjadi satu baris dan setiap medan menjadi tajuk lajur. Jika respons API membungkus senarai dalam medan seperti `data`, gunakan [pemformat JSON](../json-formatter/) untuk mencari dan menyalin tatasusunan itu sahaja.

Contohnya, `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` menghasilkan dua baris dan tiga lajur. Skor Maya kekal `0`. Skor Leo tiada, jadi selnya kosong. `null` yang dinyatakan secara jelas dipaparkan sebagai teks. ID angka yang panjang mengekalkan semua digitnya.

## Cara medan bersarang menjadi lajur

Apabila pemecahan dihidupkan, `{"contact":{"city":"Oslo"}}` menghasilkan lajur bernama `contact.city`. Titik dalam nama medan diberi garis miring terbalik supaya kedua-dua laluan dapat dibezakan. Matikan pemecahan untuk mengekalkan setiap objek bersarang sebagai JSON yang ringkas. Tatasusunan sentiasa kekal dalam satu sel.

## Salin jadual atau muat turun halaman

Semak pratonton, kemudian salin fragmen `<table>` ke dalam sumber HTML laporan atau catatan blog. Tajuk lajur menggunakan `<th scope="col">` supaya pembaca skrin dapat mengaitkannya dengan sel data. Penukar menulis `A&B` sebagai `A&amp;B`, menganggap tag sebagai teks dan menukar pemisah baris kepada `<br>`. CSS laman anda mengawal rupa jadual.

Muat turun fail HTML kendiri untuk membukanya terus dalam pelayar. Untuk README, gunakan [JSON kepada Jadual Markdown](../json-to-markdown-table-converter/). Untuk sel hamparan, gunakan [CSV kepada Jadual HTML](../csv-to-html-table-converter/).

Penukaran berjalan secara setempat. Hadnya ialah 64 KiB input UTF-8, 50 lajur dan 2,000 sel data termasuk sel kosong.
