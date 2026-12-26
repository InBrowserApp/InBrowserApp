## Cara membuang aksen daripada huruf Latin

Tampal senarai atau perenggan dan salin hasilnya. Contohnya, `Crème brûlée, São Paulo, Hà Nội` menjadi `Creme brulee, Sao Paulo, Ha Noi`. Huruf besar dan kecil, tanda baca serta pemisah baris dikekalkan. Penukaran berlaku dalam pelayar anda.

Ini boleh membantu memadankan nama antara hamparan atau menyediakan istilah carian untuk sistem yang mengabaikan aksen. Kekalkan ejaan asal untuk paparan. Perkataan berbeza seperti `año` dan `ano` dalam bahasa Sepanyol boleh menjadi sama, jadi semak padanan sebelum menggabungkan rekod.

## Mengapa sesetengah huruf kekal sama?

Huruf seperti `ø` dan `ł` tidak terurai menjadi huruf asas dan aksen dalam Unicode. Hidupkan penggantian tambahan untuk menukar `Łódź` kepada `Lodz` dan `Straße` kepada `Strasse`. Pilihan ini menggunakan penggantian anggaran berikut, termasuk bentuk huruf besarnya jika berkenaan.

```text
æ → ae   œ → oe   ß → ss   þ → th
ø → o    ł → l    đ → d    ð → d
ħ → h    ı → i
```

Penggantian ini tidak menjamin output ASCII. Sistem tulisan lain dan emoji kekal seperti asal. Untuk komponen URL huruf kecil yang mempunyai pemisah, gunakan [Penjana Slug](../slug-generator/).

## Mengapa aksen yang sama boleh disimpan dengan cara berbeza

Huruf `é` boleh menjadi satu aksara atau `e` yang diikuti aksen akut penggabung. Alat ini menggunakan penguraian kanonik Unicode untuk memisahkan aksen pada huruf Latin dan membuang tanda dalam kedua-dua bentuk. Untuk membandingkan titik kod tanpa membuang aksen, cuba [Penormal Unicode](../unicode-normalizer/).
