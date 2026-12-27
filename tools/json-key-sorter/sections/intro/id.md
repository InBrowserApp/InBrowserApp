## Urutkan kunci JSON sebelum membandingkan file

Tempel JSON atau buka file UTF-8. Secara default, kunci diurutkan secara menaik. Pilih urutan menurun untuk membalik perbandingan di setiap objek. Salin hasil yang diformat atau unduh file JSON. Pemrosesan berlangsung di browser Anda.

Misalnya, `{"z":2,"a":[{"y":1,"b":0},3]}` menjadi `{"a":[{"b":0,"y":1},3],"z":2}` dengan indentasi. Objek di dalam array juga diurutkan. Angka `3` tetap di posisi kedua karena urutan array dapat memiliki makna.

Terapkan urutan yang sama pada kedua versi file konfigurasi sebelum menggunakan [Perbandingan Teks](../text-diff/). Dengan begitu, perubahan nilai lebih mudah ditemukan. Untuk hanya mengubah spasi, gunakan [Pemformat JSON](../json-formatter/).

## Bagaimana nama properti dibandingkan?

Pengurut membandingkan nama yang telah didekode berdasarkan unit kode UTF-16 dengan membedakan huruf besar dan kecil. Dalam urutan menaik, `"10"` mendahului `"2"` dan `"Z"` mendahului `"a"`. Urutannya sama di semua bahasa antarmuka. String mempertahankan urutan escape, dan angka seperti `9007199254740993`, `-0`, dan `1.20e+3` mempertahankan penulisan aslinya.

## Mengapa masukan ditolak?

Nama duplikat dapat menyebabkan pembaca JSON membuang suatu nilai. Dalam objek yang sama, `"a"` dan `"\u0061"` menyatakan kunci yang sama. Atasi duplikasi sebelum mengurutkan. Setiap objek dalam array tetap dapat memiliki kunci `"a"` sendiri.

Gunakan JSON ketat dengan tanda kutip ganda. Untuk komentar, koma di akhir, atau tanda kutip yang hilang, tinjau perubahan yang disarankan oleh [Perbaikan JSON](../json-repair/). Batasnya adalah masukan 1 MiB, 50.000 nilai termasuk kontainer, 64 tingkat bersarang, dan keluaran terformat 2 MiB. Indentasi dapat membuat file yang sangat bersarang jauh lebih besar.
