## Cara menyemak nombor telefon

Masukkan satu nombor yang bermula dengan tanda tambah dan kod negara. Untuk nombor nasional, pilih negara atau wilayah tempat nombor itu dikeluarkan. Tanda `+` di awal mengatasi pilihan wilayah tersebut. Untuk mencari beberapa nombor dalam e-mel atau dokumen, gunakan [Pengekstrak Nombor Telefon](../phone-number-extractor/).

Contohnya, pilih United Kingdom dan masukkan `020 7946 0958`. Sifar di awal ialah awalan dailan nasional. Nombor yang sama dalam format antarabangsa ialah `+44 20 7946 0958`. Kekalkan digit asal apabila memasukkan nombor nasional. Di sesetengah negara, termasuk Itali, sifar di awal boleh menjadi sebahagian daripada nombor antarabangsa.

## Format manakah yang patut disalin?

- **E.164** menggunakan tanda tambah dan sehingga 15 digit termasuk kod negara. Untuk contoh ini, simpan `+442079460958` dalam pangkalan data kenalan. Gunakan medan teks untuk mengekalkan tanda tambah.
- **Antarabangsa** dan **Nasional** menggunakan jarak dan tanda baca yang biasa untuk paparan. Format nasional mengandaikan pembaca mengetahui wilayah tersebut.
- **Pautan telefon** menyediakan URI untuk laman web atau [vCard](../vcard-generator/). Masukkan `+1 202 555 0148 ext. 23` untuk mendapatkan `tel:+12025550148;ext=23`. Sambungan dipaparkan berasingan daripada nombor asas dan tidak termasuk dalam E.164.

## Apakah maksud hasil yang sah?

Panjang yang mungkin sahaja tidak mencukupi. Alat ini juga menggunakan peraturan penomboran libphonenumber-js untuk menyemak digit. Julat yang baru diperkenalkan mungkin belum tersedia sehingga peraturan dikemas kini. Kod perkhidmatan pendek dan nombor kecemasan tidak termasuk dalam skop semakan ini.

Nombor kekal dalam pelayar anda. Tiada panggilan atau mesej dihantar. Padanan tidak dapat membuktikan bahawa seseorang memiliki nombor itu atau bahawa nombor itu boleh menerima panggilan atau mesej teks.
