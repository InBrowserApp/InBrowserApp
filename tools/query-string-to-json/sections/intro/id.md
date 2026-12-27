## Ubah parameter URL menjadi JSON

Tempel string kueri, isi formulir yang dikodekan sebagai `application/x-www-form-urlencoded`, atau URL HTTP atau HTTPS lengkap. Hasil diperbarui saat Anda mengetik. Hanya kueri yang dikonversi; alamat halaman dan fragmen setelah `#` tidak disertakan. Konversi berlangsung di browser tanpa membuka URL atau mengunggah data.

Misalnya, `?q=C%2B%2B+guide&tag=web&tag=api&page=02` menjadi `{"q":"C++ guide","tag":["web","api"],"page":"02"}`. Ini berguna untuk mereproduksi permintaan API atau memeriksa filter yang menerima beberapa nilai.

- Tanda tambah mewakili spasi. Gunakan `%2B` untuk tanda tambah literal, `%26` untuk ampersand di dalam nilai, dan `%23` untuk tanda pagar. Nilai didekode sekali menggunakan UTF-8.
- Kunci tanpa nilai seperti `flag` atau `flag=` menghasilkan string kosong. Angka dan boolean tetap berupa teks, sehingga ID seperti `007` mempertahankan nol di depannya.
- Kunci berulang membentuk array sesuai urutan kemunculan nilainya. Kurung siku dan titik merupakan bagian dari kunci. Misalnya, `item[]=a&item[]=b` menghasilkan `{"item[]":["a","b"]}`.

## Ubah JSON kembali menjadi string kueri

Gunakan “Ubah arah” untuk menempatkan hasil di kotak input, atau ubah arah sebelum menempel JSON. Masukkan objek datar seperti `{"active":true,"id":[7,8]}`. Hasilnya adalah `active=true&id=7&id=8` tanpa tanda tanya di awal. Gunakan [pembuat URL](../url-parser-builder/) untuk menggabungkannya dengan alamat halaman.

Array menjadi parameter berulang. Objek bersarang, null, dan array kosong tidak memiliki satu representasi formulir standar. Pilih format yang diharapkan API sebelum mengonversinya. Untuk string JSON yang disisipkan dalam satu parameter, gunakan [encoder komponen URL](../url-component-encoder-decoder/).

## Apa yang berubah saat konversi bolak-balik?

Nilai tunggal menjadi string meskipun awalnya berupa angka atau array dengan satu elemen. Nilai dengan kunci yang sama dikelompokkan, dan spasi ditulis sebagai `+`. Penulisan dan urutan parameter dapat berubah. Simpan URL asli jika layanan memerlukan kecocokan persis, misalnya pada tautan unduhan bertanda tangan.
