## Eksport sejarah tontonan YouTube ke Excel

Dalam Google Takeout, pilih YouTube dan YouTube Music dan sertakan sejarah. Pilih JSON jika anda mahu cap masa yang lebih mudah diisih. Muat turun dan ekstrak arkib. Daripada folder sejarah, pilih `watch-history.json` atau `watch-history.html`. Nama fail mungkin diterjemahkan. Gunakan sejarah tontonan, bukan sejarah carian.

Semak pratonton, kemudian muat turun CSV. Import ke Excel sebagai UTF-8 dengan koma sebagai pemisah. Tetapkan lajur ID dan masa sebagai teks untuk mengekalkan nilai asal. Untuk buku kerja Excel, gunakan [CSV ke XLSX](../csv-to-xlsx-converter/).

## Apakah yang diwakili setiap baris?

Setiap entri dengan pautan video YouTube yang dikenal pasti mendapat satu baris mengikut susunan fail. Jika anda menonton satu video tiga kali, anda mendapat tiga baris. Kumpulkan mengikut `video_id` untuk mengira tontonan berulang atau `channel` untuk melihat saluran yang paling kerap muncul. Entri sejarah tidak menunjukkan tempoh tontonan anda.

- `watched_at` menyimpan masa yang dieksport. JSON biasanya mengandungi cap masa UTC. HTML boleh menunjukkan tarikh setempat dan zon masa.
- `video` menyimpan tajuk berpaut dalam HTML atau teks aktiviti yang direkodkan dalam JSON, yang boleh mengandungi perkataan seperti “Ditonton”. `video_url` mengekalkan pautan.
- `channel` dan `channel_url` kekal kosong jika tiada. Entri tanpa pautan video yang boleh digunakan, termasuk sesetengah video yang telah dialih keluar, dilangkau.

## Sebelum berkongsi CSV

Penukar berjalan secara setempat dan tidak membuka pautan. Ia menambah apostrof di hadapan kemungkinan formula hamparan (`video_id = '-abcdefghij`). Tajuk dan pautan masih boleh mendedahkan minat peribadi. Semak fail dalam [editor CSV](../csv-editor/) sebelum berkongsi.
