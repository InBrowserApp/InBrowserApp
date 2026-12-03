## Pratinjau label pengiriman ZPL sebelum mencetak

ZPL (Zebra Programming Language) menentukan apa yang dicetak printer termal, termasuk teks, kode batang, dan gambar. Buka file `.zpl` atau `.txt` yang diekspor dari sistem pengiriman atau pergudangan, atau tempel langsung kodenya. Pilih **Gunakan contoh** untuk mencoba label pengiriman 4 × 6 inci. File dan label diproses langsung di browser Anda.

## Sesuaikan ukuran label dan DPI printer

Masukkan lebar dan tinggi label pada gulungan dalam inci atau milimeter, pilih resolusi printer, lalu pilih **Pratinjau label**. Contohnya, label 4 × 6 inci pada 203 DPI berukuran 812 × 1.218 titik cetak. Posisi dalam ZPL dinyatakan dalam titik cetak, sehingga kode yang sama bisa menempati area berbeda pada 300 DPI.

Pastikan kode batang dan teks muat di area putih label. Jika isi label menyentuh tepi, periksa ukuran media dan resolusi printer yang dipilih, lalu periksa perintah seperti `^FO` (titik awal bidang), `^PW` (lebar cetak), dan `^LL` (panjang label). Label yang menggunakan font, gambar, atau format yang hanya tersimpan di printer dapat tampak berbeda di pratinjau.

## Konversi ZPL ke PDF seukuran label

Setelah memeriksa pratinjau, pilih **Unduh PDF**. PDF berisi satu halaman per label dengan ukuran fisik yang Anda masukkan. Saat mencetak PDF, pilih **Ukuran sebenarnya** atau **100%** agar ukurannya tetap sama. Jika file memuat beberapa label, gunakan tombol navigasi pratinjau untuk memeriksa setiap label sebelum mengunduh.
