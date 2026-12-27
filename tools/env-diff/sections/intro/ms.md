## Cara membandingkan dua fail .env

Dalam setiap panel, pilih fail daripada peranti anda atau tampal kandungannya. Gunakan `.env.example` sebagai A dan fail yang ingin anda semak sebagai B. Senarai **Dalam A sahaja** menunjukkan pemboleh ubah yang tiada dalam B. Senarai **Dalam B sahaja** menunjukkan kunci tambahan yang mungkin perlu anda catat dalam dokumentasi. Tukar kedudukan fail untuk membalikkan arah perbandingan.

Contohnya, jika A mengandungi `PORT=3000` dan `LOG_LEVEL=info` manakala B mengandungi `PORT=8080` dan `DEBUG=false`, laporan menyenaraikan `LOG_LEVEL` dalam A sahaja, `DEBUG` dalam B sahaja dan `PORT` di bawah nilai berbeza. Pemboleh ubah dengan nilai kosong seperti `TOKEN=` tetap dianggap telah ditakrifkan.

## Apakah yang dikira sebagai perbezaan?

Huruf besar dan huruf kecil dibezakan dalam nama pemboleh ubah. Susunan, komen dan penggunaan tanda petik yang menghasilkan nilai yang sama tidak mempengaruhi keputusan. Penghurai menerima awalan pilihan `export` dan nilai berbilang baris yang diapit tanda petik. Gunakan huruf (A–Z, a–z), digit (0–9) dan garis bawah untuk nama. Mulakan nama dengan huruf atau garis bawah. Jika `#` ialah sebahagian daripada nilai, apit nilai itu dengan tanda petik. Jika nama berulang, umpukan terakhir digunakan. Betulkan baris yang tidak sah dalam penyunting anda dan muatkan semula fail.

Nilai dibandingkan sebagai rentetan, jadi `001` berbeza daripada `1`. Rujukan seperti `${HOST}` dikekalkan seperti yang ditulis. Tiada perintah shell dijalankan. Semak cara pemuat anda mengendalikan pengembangan pemboleh ubah dan jujukan lepasan. [Penukar .env](/ms/tools/env-converter/) menggunakan penghurai yang sama untuk penukaran kepada JSON dan YAML.

## Berkongsi laporan konfigurasi

Alat ini membaca kedua-dua input dalam pelayar anda. Nilai disembunyikan dan tidak disertakan dalam laporan yang disalin. Nama pemboleh ubah sahaja boleh mendedahkan perkhidmatan dalaman, jadi semak laporan sebelum berkongsi. Kosongkan kedua-dua input apabila selesai. Jika komen dan pemformatan penting, gunakan [Perbezaan Teks](/ms/tools/text-diff/) untuk menyemak fail yang tidak mengandungi maklumat sensitif baris demi baris.
