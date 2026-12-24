## Ubah array JSON menjadi tabel Markdown

Tempel array objek atau buka file JSON UTF-8. Setiap objek menjadi baris dan bidang yang muncul kemudian juga mendapat kolom. Periksa pratinjau, lalu salin Markdown ke README, issue, atau pull request GitHub, atau unduh `.md`.

`[{"name":"Maya","score":0},{"name":"Leo"}]` membuat dua baris dengan `name` dan `score`. Skor Maya `0`; sel Leo kosong karena bidangnya tidak ada. `null` eksplisit muncul sebagai teks `null`. Digit ID numerik besar tetap utuh.

## Bidang bersarang dan array

Dengan perluasan aktif, `{"contact":{"city":"Oslo"}}` membuat kolom `contact.city`. Titik dalam kunci literal ditandai garis miring terbalik agar berbeda dari jalur bersarang. Matikan perluasan untuk mempertahankan objek sebagai JSON ringkas. Array selalu berada dalam satu sel.

Jika respons membungkus rekaman dalam bidang seperti `data`, salin array itu saja. Periksa strukturnya dahulu dengan [Pemformat JSON](/id/tools/json-formatter/).

## Apa yang terjadi pada karakter Markdown?

Konverter melakukan escape pada garis tegak dan karakter pemformatan agar `A|B` tetap dalam satu sel. Pergantian baris dalam string menjadi `<br>`. Pratinjau menampilkan data; detail rendering seperti tautan otomatis bergantung pada tujuan. Gunakan [Editor Tabel Markdown](/id/tools/markdown-table-editor/) untuk mengubah perataan atau mengedit sel.

Pemrosesan tetap di browser. Batas input 64 KiB, 50 kolom, dan 2.000 sel data termasuk yang kosong.
