## Semak rantaian sijil PEM

Buka himpunan sijil PEM seperti `fullchain.pem` atau tampal blok sijil. Letakkan sijil pelayan (sijil daun) dahulu, diikuti sijil CA perantaraan mengikut susunan pengeluar. Jika anda mempunyai sijil akar, anda boleh menyertakannya sebagai blok terakhir. Pilih **Semak rantaian** untuk melihat pengeluar, tempoh sah dalam UTC dan hasil semakan tandatangan setiap sijil.

## Cari pengeluar yang tiada atau tidak sepadan

Alat ini menyemak setiap sijil dengan sijil seterusnya dalam himpunan. Jika nama pengeluar berbeza, semak susunan dan pastikan tiada sijil perantaraan yang tertinggal. Jika nama sepadan tetapi pengesahan tandatangan gagal, anda mungkin menggunakan sijil pengeluar dengan nama yang sama tetapi kunci yang berbeza. Alat ini juga menyemak kekangan asas CA, kebenaran penggunaan kunci untuk menandatangani sijil jika dinyatakan, dan had panjang laluan pengeluar.

Pelayan TLS biasanya menghantar sijil daun dan sijil perantaraan. Jika pengeluar sijil terakhir tiada dalam himpunan, semak sama ada sijil yang tiada itu sijil perantaraan yang perlu dihantar oleh pelayan atau sijil akar yang sudah dipercayai oleh klien. Tandatangan sendiri yang sah mengesahkan bahawa sijil ditandatangani dengan kuncinya sendiri. Sama ada klien mempercayai sijil itu bergantung pada sauh kepercayaan yang ditetapkan pada klien.

## Fahami tempoh sah dan kepercayaan

Alat ini membandingkan tempoh sah dengan waktu semasa pada peranti anda. Semakan ini membantu mengenal pasti masalah dalam himpunan PEM. Storan sijil dipercayai klien, nama hos, tujuan sijil, maklumat pembatalan dan dasar laluan tambahan mempengaruhi keputusan aplikasi untuk menerima rantaian. Himpunan kekal dalam pelayar anda. Lihat [RFC 5280](https://www.rfc-editor.org/rfc/rfc5280.html) untuk profil sijil dan [OpenSSL verify](https://docs.openssl.org/master/man1/openssl-verify/) untuk semakan dengan storan sijil dipercayai yang anda tentukan.
