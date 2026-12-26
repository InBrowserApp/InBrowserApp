## Cara menghapus aksen dari huruf Latin

Tempel daftar atau paragraf, lalu salin hasilnya. Contohnya, `Crème brûlée, São Paulo, Hà Nội` menjadi `Creme brulee, Sao Paulo, Ha Noi`. Huruf besar-kecil, tanda baca, dan baris baru tetap dipertahankan. Konversi berlangsung di browser Anda.

Ini dapat membantu mencocokkan nama antarlembar kerja atau menyiapkan kata pencarian untuk sistem yang mengabaikan aksen. Pertahankan ejaan asli untuk tampilan. Kata yang berbeda seperti `año` dan `ano` dalam bahasa Spanyol dapat menjadi sama, jadi periksa kecocokan sebelum menggabungkan rekaman.

## Mengapa beberapa huruf tetap sama?

Huruf seperti `ø` dan `ł` tidak terurai menjadi huruf dasar dan aksen dalam Unicode. Aktifkan penggantian tambahan untuk mengubah `Łódź` menjadi `Lodz` dan `Straße` menjadi `Strasse`. Opsi ini menggunakan penggantian pendekatan berikut, termasuk bentuk huruf besarnya jika ada.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Penggantian ini tidak menjamin hasil berupa ASCII. Sistem penulisan lain dan emoji tetap utuh. Untuk komponen URL huruf kecil dengan pemisah, gunakan [Pembuat Slug](../slug-generator/).

## Mengapa aksen yang sama dapat disimpan secara berbeda

Huruf `é` dapat berupa satu karakter atau `e` yang diikuti tanda aksen akut penggabung. Alat ini menggunakan dekomposisi kanonis Unicode untuk memisahkan aksen dari huruf Latin dan menghapus tanda tersebut dalam kedua bentuk. Untuk membandingkan titik kode tanpa menghilangkan aksen, coba [Penormal Unicode](../unicode-normalizer/).
