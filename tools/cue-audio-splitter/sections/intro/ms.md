## Cara memisahkan album FLAC atau WAV menggunakan fail CUE

1. Pilih atau lepaskan fail yang mengandungi seluruh album dan fail `.cue` yang sepadan. Anda boleh menambahkan kedua-duanya sekali gus atau satu demi satu.
2. Semak tajuk, masa mula dan tempoh dalam senarai runut. Jika masanya kelihatan salah, gantikan fail CUE dengan fail yang disertakan bersama album.
3. Pilih **Pisahkan mengikut runut**. Muat turun mana-mana runut secara berasingan atau pilih **Muat turun semua sebagai ZIP** untuk menyimpan semuanya.

Album FLAC menghasilkan runut FLAC, manakala album PCM WAV menghasilkan runut WAV. Alat ini menyokong audio 16-bit dan 24-bit serta mengekalkan sampel audio, kadar sampel dan saluran. Nama fail menyertakan nombor dan tajuk runut. Tag fail keluaran menyimpan tajuk, artis, album dan nombor runut yang tersedia. Fail diproses pada peranti anda.

## Cara fail CUE menentukan sempadan runut

Fail CUE ialah fail teks yang menyenaraikan runut dalam satu rakaman. Setiap `INDEX 01` menunjukkan masa mula runut dalam minit, saat dan bingkai CD. Contohnya, `03:12:37` bermaksud 3 minit, 12 saat dan 37/75 saat. Alat ini memotong audio tepat pada sampel yang sepadan dengan kedudukan tersebut.

Audio dari sela awal `INDEX 00` hingga `INDEX 01` yang berikutnya kekal dalam runut sebelumnya. Audio sebelum masa mula runut pertama dimasukkan ke dalam runut 1 supaya seluruh rakaman disertakan. Jika fail CUE menyenaraikan beberapa fail, gunakan fail CUE yang sepadan dengan fail album yang ingin anda pisahkan.

## Mengapa aksara dalam sesetengah tajuk lagu kelihatan bercelaru?

Fail CUE lama mungkin menggunakan pengekodan teks mengikut rantau. Jika pilihan **Pengekodan teks CUE** terpapar, pilih pengekodan yang memaparkan tajuk dengan betul sebelum memisahkan audio. Anda juga boleh menyimpan fail CUE sebagai UTF-8 dalam penyunting teks dan membukanya semula.
