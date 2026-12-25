## Cara mengekalkan atau membuang baris yang mengandungi teks

Tampal log, lajur ID pesanan atau senarai laluan. Masukkan teks yang dicari dan pilih **Kekalkan** untuk mendapatkan baris sepadan atau **Buang** untuk mengecualikannya. Teks asal kekal seperti sedia ada. Salin baris yang ditapis atau simpan sebagai fail teks UTF-8.

Contohnya, cari `error` dalam tiga baris ini.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

Carian lalai mengekalkan dua baris terakhir kerana `error` juga terdapat dalam `errors`. Cari `ERROR` dengan **Padankan huruf besar dan kecil** dihidupkan untuk mengekalkan baris tamat masa sahaja.

## Padankan permulaan atau akhir baris

Pilih **Buang** dan **Bermula dengan**, kemudian masukkan `#` untuk membuang baris komen. Ruang sebelum `#` menghalang padanan. Pilih **Kekalkan** dan **Berakhir dengan**, kemudian masukkan `.pdf` untuk mengekalkan laluan PDF. Titik ditafsir secara literal dan ruang selepas sambungan mempengaruhi padanan.

Penapis mengekalkan susunan, ruang dan pendua baris yang dipilih. Baris kosong dikira, tetapi pemisah baris terakhir tidak menambah baris lain. Untuk membuang pendua atau mengisih hasil, gunakan [Pengisih Baris Teks](/ms/tools/text-line-sorter/).
