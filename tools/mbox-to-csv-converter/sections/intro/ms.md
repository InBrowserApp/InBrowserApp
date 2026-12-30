## Eksport peti mel ke hamparan

Pilih satu fail MBOX untuk membuat indeks mel yang boleh dicari. Pratonton menunjukkan sehingga sepuluh mesej. Muat turun CSV untuk menapis seluruh peti mel mengikut pengirim atau mencari setiap balasan dengan subjek tertentu. Setiap mesej mendapat satu baris mengikut susunan fail walaupun beberapa mesej dalam perbualan yang sama.

- Gmail — Ekstrak arkib Google Takeout dan pilih fail `.mbox` dalam folder Mail.
- Thunderbird — Untuk folder MBOX, pilih fail bernama contohnya `Inbox`. `Inbox.msf` yang sepadan hanyalah indeks.
- Apple Mail — Buka folder `.mbox` yang dieksport dan pilih fail bernama `mbox`.

## Kandungan CSV

Lima nama lajur kekal sama dalam semua bahasa. `Date` mengekalkan teks pengepala dan zon masanya. `From` dan `To` mengandungi nama dan alamat. `Subject` mengandungi subjek yang dinyahkod dan `Message-ID` boleh membantu mengenal pasti salinan e-mel yang sama. Nilai yang tiada kekal kosong. Contohnya, mesej kepada dua orang mempunyai kedua-dua penerima dalam satu sel.

Import fail sebagai UTF-8 dengan pemisah koma. Pilih lajur teks untuk mengekalkan tarikh seperti ditulis. Apostrof melindungi teks yang boleh dibaca sebagai formula hamparan. CSV masih boleh mendedahkan alamat dan subjek peribadi.

Bandingkan jumlah ini dengan bilangan mesej individu dalam aplikasi e-mel. Baris pemisah yang rosak boleh menyebabkan mesej terlepas. Alat ini membaca sehingga 64 KiB pengepala bagi setiap mesej.

Isi mesej dan lampiran tidak disertakan. Untuk membaca e-mel penuh, gunakan [pemapar MBOX](../mbox-viewer/). Untuk fail EML, EMLX atau MSG berasingan, gunakan [penukar e-mel ke CSV](../email-to-csv-converter/).
