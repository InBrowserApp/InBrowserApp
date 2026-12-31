## Eksport Google Tasks ke Excel atau Google Sheets

Dalam [Google Takeout](https://takeout.google.com/), nyahpilih semua produk, pilih Google Tasks dan buat eksport. Muat turun arkib dan ekstrak kandungannya, kemudian buka fail `Tasks.json` daripada folder Tasks di sini. Semak pratonton dan muat turun CSV. Penukaran dilakukan dalam pelayar tanpa mengakses akaun Google anda.

## Cara senarai tugasan dan subtugasan dipaparkan dalam baris

Setiap tugasan mendapat baris tersendiri mengikut turutan dalam fail. Contohnya, jika “Tempah bilik” ialah subtugasan bagi “Rancang bengkel”, kedua-duanya dipaparkan dalam hamparan. Pada baris subtugasan, lajur `Parent task` memaparkan “Rancang bengkel”. ID tugasan induk dipadankan dalam senarai yang sama. Jika tugasan induk tiada atau beberapa tugasan berkongsi ID itu, ruangan tajuk tugasan induk dibiarkan kosong tetapi ID induk tetap dieksport.

Tajuk lajur CSV menggunakan bahasa Inggeris dan kod status seperti `needsAction` dan `completed` dikekalkan. Fail CSV turut mengandungi tugasan yang telah selesai serta entri yang dipadam atau disembunyikan jika masih terdapat dalam fail asal. Untuk mengecualikan entri tersebut, gunakan penapis pada lajur `Deleted` dan `Hidden`. Entri hanya dilangkau jika tajuk, nota dan ID semuanya kosong.

## Tarikh akhir dan waktu mula yang dijadualkan

Tarikh akhir mungkin berbeza daripada waktu mula yang dirancang. CSV menyimpan tarikh akhir dalam lajur `Due` dan waktu mula dalam lajur `Scheduled start`. Penukar menggunakan waktu mula yang ditandakan sebagai jadual semasa. Jika tiada penanda, waktu mula pertama yang tersedia digunakan. Tarikh mengekalkan zon waktu asal. Fail ini mencerminkan keadaan semasa eksport dan tidak mencipta semula peringatan berulang.

Import CSV dengan pengekodan UTF-8 dan tetapkan format lajur ID serta tarikh kepada teks untuk mengelakkan perubahan automatik. Tanda petik tunggal ditambah pada awal nilai yang mungkin dibaca sebagai formula. Semak nota peribadi dalam [penyunting CSV](/ms/tools/csv-editor/) sebelum berkongsi atau [tukar CSV kepada XLSX](/ms/tools/csv-to-xlsx-converter/) untuk menghasilkan buku kerja Excel.
