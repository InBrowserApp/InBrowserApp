## Semak pakej fabrikasi PCB sebelum membuat pesanan

Buka pakej ZIP yang akan anda hantar kepada pengilang PCB, atau pilih fail Gerber dan Excellon yang berasingan secara serentak. Pemapar Gerber dalam talian menindihkan fail mengikut koordinat semasa dieksport. Kekalkan garis luar papan dalam paparan, kemudian papar atau sembunyikan lapisan kuprum, pelindung pateri, cetakan sutera dan lubang gerudi untuk menyemak penjajarannya. Gunakan **Muatkan dalam paparan** untuk melihat keseluruhan lukisan, kemudian zum dan seret untuk memeriksa pad atau lubang pemasangan.

## Semak lapisan secara serentak

- **Garis luar papan** menunjukkan laluan potong di sekeliling PCB. Bandingkan lebar dan tingginya dengan reka bentuk dan periksa potongan di bahagian dalam.
- **Kuprum dan pelindung pateri** menunjukkan ciri kuprum serta bukaan pada lapisan pelindung. Bandingkan kedua-duanya pada sisi yang sama semasa menyemak pad yang terdedah.
- **Cetakan sutera** menunjukkan tanda seperti kod rujukan komponen dan simbol kekutuban. Papar atau sembunyikan lapisan ini bersama lapisan pelindung pateri untuk melihat jika ada tanda di atas pad yang terdedah.
- **Fail gerudi Excellon** menunjukkan kedudukan lubang dan slot. Pastikan lubang via terletak pada pad dan lubang pemasangan berada di kedudukan yang dirancang. Gunakan **Cerminkan paparan** untuk memeriksa sisi satu lagi sambil mengekalkan penjajaran lapisan.

Cuba papan contoh untuk melihat tindihan tanda lubang gerudi, kuprum dan garis luar sebelum membuka fail anda sendiri.

## Eksport fail Gerber dan fail gerudi dengan titik asal yang sama

Gunakan Gerber lanjutan (RS-274X atau X2) untuk lukisan lapisan dan Excellon untuk data penggerudian. Apabila mengeksport kedua-dua set daripada penyunting PCB, gunakan titik asal yang sama. Jika lubang gerudi kelihatan tersasar atau berskala lain, semak titik asal, unit dan format koordinat eksport, kemudian buka semula fail yang dikemas kini. Koordinat Excellon dalam bentuk perpuluhan mengelakkan kekeliruan jika pengepala fail gerudi tidak menyatakan bilangan digit koordinat.

Gunakan pratonton ini untuk memeriksa lukisan yang dieksport. Jalankan semakan peraturan reka bentuk dalam penyunting PCB dan gunakan semakan pengilang untuk menyemak keperluan fabrikasinya.

[Aliran kerja Pemapar Gerber KiCad](https://docs.kicad.org/9.0/en/gerbview/gerbview.html) · [Dokumentasi format Gerber oleh Ucamco](https://www.ucamco.com/en/gerber)
