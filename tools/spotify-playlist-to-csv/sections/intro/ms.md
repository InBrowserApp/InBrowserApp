## Cara mengeksport playlist Spotify kepada CSV

Log masuk ke Spotify dan buka tetapan privasi akaun. Di bawah **Muat turun data anda**, minta **Data akaun**. Apabila muat turun sedia, buka fail ZIP di sini. Jika anda sudah mengekstraknya, pilih semua fail playlist daripada muat turun yang sama sekali gus, seperti `Playlist1.json` dan `Playlist2.json`. Pautan playlist awam atau fail sejarah penstriman tidak mengandungi data eksport yang diperlukan.

Pilih semua playlist atau satu playlist, kemudian muat turun CSV. Fail ini merekodkan metadata pada masa eksport dan tidak mengandungi audio. Penukaran fail berlaku dalam pelayar anda dan tidak mengubah apa-apa di Spotify. Semak nama playlist dan tajuk sebelum berkongsi hamparan.

## Cara hamparan mengekalkan urutan lagu

Setiap item mendapat satu baris, termasuk lagu yang berulang. Jika lagu yang sama berada di tempat pertama dan keempat, CSV mengekalkan kedua-dua kedudukan. Untuk mengembalikan urutan asal selepas mengisih data, isih mengikut nilai angka dalam `playlist_number` dahulu, kemudian `position`. Nombor playlist membezakan senarai main yang mempunyai nama yang sama dalam satu proses penukaran.

Fail mengandungi tajuk, artis atau rancangan podcast, album, tarikh ditambahkan dan URI Spotify jika tersedia. Eksport lama dan lagu yang disimpan pada peranti mungkin mempunyai butiran yang lebih terhad. Medan tanpa data dibiarkan kosong. Item yang tidak dikenali kekal pada kedudukannya dengan jenis `unknown`. Playlist kosong tidak menghasilkan sebarang baris. Untuk melihat perkara yang sebenarnya anda dengar, gunakan [penukar sejarah pendengaran Spotify kepada CSV](/ms/tools/spotify-history-to-csv/).

## Buka fail dalam Excel atau Google Sheets

Jika data tidak diasingkan kepada lajur secara automatik, import fail dengan pengekodan UTF-8 dan gunakan koma sebagai pembatas. Tanda petik tunggal ditambah di hadapan teks yang boleh dijalankan sebagai formula supaya hamparan membacanya sebagai teks. Untuk mengira kekerapan lagu muncul dalam semua playlist, kumpulkan baris mengikut `spotify_uri` dan abaikan nilai kosong. Gunakan [penukar CSV kepada XLSX](/ms/tools/csv-to-xlsx-converter/) untuk menyimpan buku kerja.
