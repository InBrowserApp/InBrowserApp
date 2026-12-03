## Isi barcode GS1

Barcode GS1 dapat membawa beberapa nilai dalam satu pemindaian. Setiap Application Identifier (AI) GS1 menunjukkan arti data yang mengikutinya. Dalam `(01)09521234543213(17)271231(10)LOT-204B(21)00042`, AI (01) adalah GTIN, (17) adalah tanggal kedaluwarsa dalam format YYMMDD, (10) adalah nomor batch atau lot, dan (21) adalah nomor seri. Hasil mempertahankan angka nol di awal dan menampilkan setiap kolom pada baris tersendiri.

## Tempel hasil pemindai atau GS1 Digital Link

Tempel teks dari pemindai GS1-128, GS1 DataMatrix, atau GS1 QR, atau gunakan teks bertanda kurung yang tercetak di bawah barcode. URL GS1 Digital Link seperti `https://id.gs1.org/01/09521234543213/10/LOT-204B?17=271231` juga dapat diuraikan langsung di browser. Gunakan **Salin kolom** untuk menyimpan nilai yang telah diuraikan dalam bentuk yang mudah dibaca.

## Periksa batas kolom dan tanggal

Data hasil pemindaian mentah menggunakan pemisah grup setelah nilai dengan panjang variabel, seperti nomor batch, jika masih ada kolom berikutnya. Jika pemindai menghilangkan pemisah, gunakan teks bertanda kurung atau atur pemindai untuk mengirimkannya. Pengurai ini juga menerima `{GS}` sebagai pemisah grup yang terlihat dalam input mentah. Bandingkan AI (15), tanggal baik digunakan sebelum, dan AI (17), tanggal kedaluwarsa, dengan [referensi GS1 Application Identifier](https://ref.gs1.org/ai/).
