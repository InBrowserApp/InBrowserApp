## Ubah teks ke biner dan sebaliknya

Ketik di salah satu kolom. Teks menjadi urutan byte UTF-8 yang ditulis dengan nol dan satu. Tempel string biner untuk mendekode ke arah sebaliknya. Gunakan **Hapus spasi** untuk string berkelanjutan atau **Kelompokkan byte** untuk blok delapan bit. Konversi berlangsung di browser.

Misalnya, `Hi` menjadi `01001000 01101001`. Byte pertama adalah 72 dalam desimal, kode ASCII untuk `H`. Yang kedua adalah 105, kode untuk `i`. Pertahankan nol di depan agar setiap byte memiliki delapan bit.

## Berapa bit dalam satu karakter?

Setiap karakter ASCII menggunakan satu byte dalam UTF-8. Karakter Unicode lain dapat memerlukan lebih banyak. Misalnya, `é` menjadi `11000011 10101001` dan `😀` memerlukan empat byte, atau 32 bit. Satu simbol yang terlihat juga dapat mengandung beberapa titik kode Unicode.

Spasi dalam teks adalah data dan menjadi `00100000`. Spasi, tab, dan baris baru pada kolom biner adalah pemisah dan diabaikan saat dekode. Mengedit teks menormalkan pemisah baris CRLF dan CR menjadi LF.

## Mengapa string biner gagal didekode?

Pastikan jumlah bit merupakan kelipatan delapan dan byte membentuk UTF-8 yang valid. Misalnya, `11111111` adalah byte lengkap tetapi tidak dapat muncul dalam teks UTF-8. Konverter memproses hingga 65.536 byte sekaligus.

Untuk mengubah bilangan seperti `72` ke basis dua, gunakan [Konverter Basis Bilangan](/id/tools/number-base-converter/). Di sini teks `72` terdiri atas dua karakter, sehingga menghasilkan `00110111 00110010`. Untuk representasi teks byte yang lebih ringkas, coba [Base64](/id/tools/base64-encoder-decoder/).
