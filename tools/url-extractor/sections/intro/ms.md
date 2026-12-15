## Cara mengekstrak pautan daripada teks

Tampal perbualan, surat berita atau nota Markdown dalam ruangan **Teks asal**. Alat ini menyenaraikan satu alamat web setiap baris mengikut urutan dalam teks. Pengekstrakan berlaku dalam pelayar anda tanpa membuka sebarang pautan. Senarai dikemas kini serta-merta apabila anda menyunting teks asal.

Contohnya, `Baca [panduan ini](https://example.org/guide).` menghasilkan `https://example.org/guide`. Jika anda memilih **Cuba contoh**, alamat ini muncul dua kali. Sebanyak 3 pautan ditemui. Apabila **Buang pendua** dihidupkan, hanya kemunculan pertama setiap alamat dikekalkan, jadi senarai mengandungi 2 URL. Matikan pilihan ini untuk melihat semua pautan, misalnya jika anda mahu menyemak kekerapan sesuatu rujukan muncul.

## Alamat manakah yang disertakan?

Alat ini mencari alamat yang bermula dengan `http://`, `https://` atau `www.`. Alamat e-mel, laluan relatif seperti `/guide` dan nama domain tanpa awalan seperti `example.org` tidak disertakan. Apabila menyalin teks daripada halaman web, pastikan anda turut menyalin alamat sebenar pautan. Teks seperti “Baca lagi” sahaja tidak mengandungi URL untuk diekstrak.

Tanda baca di sekeliling pautan dan tanda kurung penutup yang tidak berpasangan biasanya diabaikan. Tanda kurung dalam pautan seperti `https://example.org/wiki/Paris_(Texas)` dikekalkan. Dalam teks biasa, hujung sesuatu alamat kadangkala sukar dikenal pasti. Jika noktah atau tanda soal di hujung alamat merupakan sebahagian daripada URL, semak semula teks asal sebelum menggunakan senarai.

## Salin pautan atau simpan fail teks

Pilih **Salin** untuk menyalin senarai yang dipaparkan ke papan klip. Anda boleh menampalnya dalam hamparan atau dokumen. Pilih **Muat turun TXT** untuk menyimpan senarai yang sama sebagai fail teks UTF-8. Teks asal kekal sama selepas kedua-dua tindakan ini.

Ejaan alamat, parameter pertanyaan dan serpihan URL dikekalkan. Contohnya, `www.example.org/news?id=7#today` masih mengandungi ID artikel dan rujukan kepada bahagian halaman yang dituju. Perbezaan huruf besar atau kecil, parameter atau garis miring di hujung alamat menyebabkan dua pautan dikira secara berasingan.

Untuk membuang tag kempen daripada pautan yang bermula dengan `http://` atau `https://`, gunakan [Pembuang Parameter Penjejakan URL](/ms/tools/url-tracking-cleaner/). Alat tersebut tidak mengubah alamat yang bermula terus dengan `www.`. Untuk menyemak setiap komponen URL penuh, buka [Penghurai dan Pembina URL](/ms/tools/url-parser-builder/).
