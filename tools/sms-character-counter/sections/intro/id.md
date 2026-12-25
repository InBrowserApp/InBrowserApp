## Berapa karakter yang muat dalam satu SMS?

Tempel draf untuk melihat pengodean dan perkiraan jumlah segmen SMS. Ponsel dapat menampilkan beberapa segmen sebagai satu pesan, tetapi penyedia dapat mengenakan biaya untuk setiap segmen.

| Pengodean        | Satu SMS | Setiap segmen SMS yang lebih panjang |
| ---------------- | -------: | -----------------------------------: |
| GSM-7            |      160 |                                  153 |
| Unicode (UTF-16) |       70 |                                   67 |

Batas dihitung dalam unit terkode. Pesan panjang memerlukan header pada setiap segmen agar ponsel dapat menyatukan kembali bagiannya. Misalnya, 161 huruf Inggris biasa membutuhkan dua segmen dan menyisakan 145 unit di segmen kedua.

## Mengapa emoji atau tanda kutip lengkung mengubah hitungan?

Sebagian besar huruf Inggris, angka, dan spasi menggunakan satu unit GSM-7. Karakter ekstensi seperti `€`, `^`, `{`, dan `}` menggunakan dua unit. Pesan dengan 159 huruf `A` diikuti `€` membutuhkan dua segmen.

Satu karakter di luar GSM-7 mengubah seluruh draf ke Unicode. Misalnya, mengganti apostrof lurus dengan `’` dalam pesan Inggris sepanjang 80 karakter dapat mengubah satu segmen menjadi dua. Setiap karakter Cina dalam `你好` menggunakan satu unit UTF-16. Emoji 🙂 menggunakan dua unit, dan emoji gabungan dapat menggunakan lebih banyak.

Pilih karakter dalam daftar untuk menemukan kemunculan pertamanya. Penghitung menampilkan hingga enam contoh berbeda. Untuk spasi tersembunyi, gunakan [Pemeriksa karakter tak terlihat Unicode](/id/tools/unicode-invisible-character-checker/).

## Apa yang termasuk dalam perkiraan

Penghitung menjaga karakter dua unit tetap bersama dan menghitung setiap pemisah baris di editor sekali. Penghitung menggunakan alfabet GSM bawaan dan menghitung Unicode dalam unit UTF-16, dengan menjaga setiap titik kode tetap utuh saat membagi segmen. Penyedia dapat menangani emoji gabungan secara berbeda, mengganti tanda baca, menambahkan teks berhenti berlangganan, atau memakai header berbeda. Periksa pesan akhir dengan penyedia sebelum pengiriman massal.
