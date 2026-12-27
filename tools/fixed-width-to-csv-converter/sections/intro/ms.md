## Pisahkan laporan lebar tetap kepada lajur

Fail lebar tetap menyimpan setiap medan pada kedudukan diketahui. Nama boleh mengandungi ruang dan nilai hilang boleh menduduki seluruh lajur pelapik. Gunakan lebar medan daripada susun atur rekod untuk memisahkan setiap baris tanpa meneka sempadannya.

Tampal rekod atau buka fail UTF-8. Masukkan lebar dalam aksara termasuk pelapik. Dengan `4,12,*`, medan pertama mengambil aksara 1 hingga 4, kedua 5 hingga 16 dan terakhir semua dari kedudukan 17.

## Contoh dengan koma dalam nama

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

Selepas memangkas ruang sekitar medan, CSV kelihatan seperti berikut.

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Penukar memetik medan yang mengandungi koma dan menggandakan petikan berganda di dalamnya. Matikan pemangkasan untuk mengekalkan pelapik. Baris kosong dilangkau. Baris pendek mengekalkan teks sedia ada dan membiarkan medan hilang kosong. Jika rekod terlalu panjang, laraskan lebar atau tambah lajur wildcard terakhir sebelum eksport.

## Semak susun atur fail

Lebar mengira titik kod Unicode. Aksara lebar boleh menduduki dua kedudukan skrin dan aksen gabungan boleh menggunakan titik kod tambahan. Susun atur berasaskan bait mungkin menghasilkan sempadan berbeza. Untuk pengekodan lama gunakan [penukar pengekodan teks](/ms/tools/text-encoding-converter/). Untuk data dipisah tab gunakan [penukar pemisah CSV](/ms/tools/csv-delimiter-converter/).

Penukaran berjalan secara setempat. Program hamparan boleh membuang sifar di hadapan atau menjalankan formula. Import pengecam dan medan tidak dipercayai sebagai teks. Gunakan [editor CSV](/ms/tools/csv-editor/) untuk memeriksa rekod.
