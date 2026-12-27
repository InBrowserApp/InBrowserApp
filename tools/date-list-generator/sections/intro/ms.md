## Cara menyenaraikan semua tarikh antara dua tarikh

Pilih tarikh mula dan akhir. Biarkan **Hari** pada selang **1** untuk setiap hari kalendar, atau pilih **Minggu** dan masukkan **2** untuk jadual setiap dua minggu bermula pada tarikh pertama. Tarikh akhir hanya muncul jika sepadan dengan jadual. Untuk menyenaraikan hari bekerja atau hujung minggu sahaja, pilih hari yang berkenaan.

Contohnya, dari Jumaat `2026-05-01` hingga Selasa `2026-05-05`, **Isnin hingga Jumaat** menghasilkan 1, 4 dan 5 Mei. Cuti umum disertakan. Untuk mengira hari bekerja tanpa cuti tertentu, gunakan [kalkulator hari bekerja](../business-days-calculator/).

## Apakah yang berlaku pada 29, 30 atau 31 haribulan?

Tarikh bulanan mengikut hari asal dalam bulan. Senarai bulanan yang bermula pada `2024-01-31` diteruskan dengan `2024-02-29`, `2024-03-31` dan `2024-04-30`. Jika bermula pada 30 April, tarikh seterusnya ialah 30 Mei, walaupun 30 April ialah hari terakhir bulan itu. Untuk peraturan kalendar yang lebih rumit, cuba [penguji RRULE](../rrule-tester/).

## Tampal tarikh ke dalam Excel atau Google Sheets

Format lalai `YYYY-MM-DD` mengekalkan susunan tahun, bulan dan hari apabila diisih sebagai teks. Tarikh seperti `03/04/2026` boleh bermaksud 4 Mac atau 3 April, bergantung pada tetapan rantau. Tetapkan lajur destinasi sebagai teks sebelum menampal untuk mengekalkan paparan tepat.

Tambah lajur hari untuk meletakkan nama hari selepas tab. Salin senarai atau muat turun fail teks UTF-8 dengan satu tarikh setiap baris. Senarai boleh mengandungi sehingga 10,000 tarikh. Tarikh mengikut tahun lompat kalendar Gregory dan tidak berubah akibat waktu jimat siang.
