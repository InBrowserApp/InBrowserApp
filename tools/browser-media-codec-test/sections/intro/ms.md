## Semak main semula dan rakaman dalam pelayar ini

Pilih **Video** atau **Audio** untuk membandingkan format media lazim. Setiap baris menunjukkan jenis MIME tepat yang digunakan untuk semakan. Lajur **Main semula** menyemak sama ada pemain media HTML dalam pelayar boleh memainkan gabungan tersebut. Lajur **Rakaman** menyemak sama ada MediaRecorder dalam pelayar menyokong gabungan yang sama sebagai format output. Ujian ini menyemak pelayar pada peranti ini tanpa memuatkan video, membuka fail atau meminta akses kamera atau mikrofon.

Sebagai contoh, pelayar mungkin boleh memainkan audio MP3 dan merakam dalam WebM dengan Opus. Jika anda memilih format untuk ciri rakaman web, bandingkan lajur **Rakaman** pada setiap pelayar yang perlu disokong. Jika ada fail yang tidak dapat dibuka, mulakan dengan lajur **Main semula**.

## Semak bekas dan kodek tertentu

Bekas seperti MP4 atau WebM boleh memuatkan pelbagai trek video dan audio. Parameter pilihan `codecs` menerangkan trek tersebut dengan lebih tepat daripada sambungan fail. Untuk menyemak WebM dengan video VP9 dan audio Opus, masukkan `video/webm; codecs="vp9,opus"` di bahagian **Semak jenis MIME**, kemudian pilih **Semak**. Untuk mengenal pasti trek dalam fail sedia ada, gunakan [Pemapar Maklumat Media](../media-info-viewer/).

## Fahami hasil semakan

- **Dijangka disokong** bermakna pelayar menjangkakan jenis yang dinyatakan boleh dimainkan. **Belum pasti** bermakna pelayar memerlukan maklumat tambahan, biasanya tentang trek atau profil kodek.
- **Disokong** pada lajur **Rakaman** bermakna MediaRecorder melaporkan bahawa format yang dinyatakan boleh dihasilkan. **Tiada semakan** bermakna pelayar tidak menyediakan API untuk menyemak sokongan format rakaman.
- **Tidak disokong** bermakna pelayar melaporkan bahawa jenis MIME yang diminta tidak disokong pada lajur tersebut. Semak ejaan dan senarai kodek apabila anda memasukkan jenis tersuai.

Laporan pelayar terpakai pada jenis yang dipaparkan. Semakan rakaman boleh mengenal pasti kodek tanpa memeriksa semua butiran profil atau tahapnya. Profil kodek, resolusi, kedalaman bit, sistem pengendalian dan perkakasan yang tersedia boleh mempengaruhi main semula atau rakaman sebenar. Jika fail daripada jenis yang disokong masih gagal dimainkan, periksa treknya dan cuba mainkan pada pelayar dan peranti sasaran.
