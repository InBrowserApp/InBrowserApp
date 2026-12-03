## Pratonton label penghantaran ZPL sebelum mencetak

ZPL (Zebra Programming Language) menentukan kandungan yang dicetak oleh pencetak terma, termasuk teks, kod bar dan grafik. Buka fail `.zpl` atau `.txt` yang dieksport daripada sistem penghantaran atau gudang, atau tampal terus kodnya. Pilih **Guna contoh** untuk mencuba label penghantaran bersaiz 4 × 6 inci. Fail dan label diproses dalam pelayar anda.

## Tetapkan saiz label dan DPI pencetak

Masukkan lebar dan tinggi label pada gulungan dalam inci atau milimeter, pilih resolusi pencetak dan pilih **Pratonton label**. Contohnya, label 4 × 6 inci pada 203 DPI berukuran 812 × 1,218 titik cetakan. Kedudukan dalam ZPL dinyatakan dalam titik cetakan, jadi kod yang sama boleh mengambil ruang yang berbeza pada 300 DPI.

Pastikan kod bar dan teks muat dalam ruang putih label. Jika kandungan menyentuh tepi, semak saiz label dan resolusi pencetak yang dipilih, kemudian periksa arahan seperti `^FO` (titik asal medan), `^PW` (lebar cetakan) dan `^LL` (panjang label). Label yang menggunakan fon, grafik atau format yang hanya disimpan pada pencetak mungkin kelihatan berbeza dalam pratonton.

## Tukar ZPL kepada PDF mengikut saiz label

Selepas menyemak pratonton, pilih **Muat turun PDF**. Setiap label mendapat satu halaman PDF mengikut ukuran fizikal yang anda masukkan. Jika anda mencetak PDF, pilih **Saiz sebenar** atau **100%** supaya saiznya kekal. Jika fail mengandungi beberapa label, gunakan butang navigasi pada pratonton untuk menyemak setiap label sebelum memuat turun.
