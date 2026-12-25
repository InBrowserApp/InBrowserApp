## Mengapa tarikh Excel saya menjadi nombor?

Excel menyimpan tarikh sebagai bilangan hari. Eksport CSV atau sel yang diformat sebagai nombor boleh memaparkan nilai itu. Tampal satu lajur untuk menukar setiap nombor kepada tarikh dan setiap tarikh kepada nombor siri, kemudian salin hasilnya ke helaian anda. Baris kosong dikekalkan supaya lajur kekal sejajar, dan data kekal dalam pelayar anda.

Dalam sistem **1900**, `40729` bermaksud `2011-07-05`. Bahagian pecahan ialah masa, jadi `40729.5` bermaksud `2011-07-05 12:00:00`. Sebaliknya, `2011-07-05 06:00` memberikan `40729.25`. Masa dibundarkan kepada saat terdekat tanpa pelarasan zon waktu.

## Sistem tarikh manakah yang patut dipilih?

Kebanyakan buku kerja menggunakan sistem **1900**, dengan `1` sebagai `1900-01-01`. Sesetengah buku kerja Mac lama menggunakan sistem **1904**, dengan `0` sebagai `1904-01-01`. Nombor siri bagi tarikh yang sama berbeza sebanyak **1,462 hari**. Contohnya, `2011-07-05` ialah `39267` dalam sistem 1904. Jika tarikh berbeza kira-kira empat tahun, semak tetapan buku kerja sebelum mengubah data.

Untuk keserasian dengan perisian hamparan lama, Excel mengira hari lompat rekaan pada tahun 1900. Nombor `59` ialah 28 Februari dan `61` ialah 1 Mac. Penukar menandakan hari `60` dan tidak memberikan tarikh yang salah.

## Cara menampal tarikh semula ke Excel

Gunakan turutan tahun-bulan-hari untuk mengelakkan kekaburan. Masukkan nombor tanpa pemisah ribu; gunakan titik sebagai pemisah perpuluhan. Formatkan sel destinasi sebagai **Tarikh** atau **Masa** untuk memaparkan nombor siri sebagai tarikh atau masa. Untuk mengekalkan teks tarikh yang ditukar seperti yang dipaparkan, formatkan destinasi sebagai **Teks** sebelum menampal.

Untuk saat sejak 1970, gunakan [penukar cap masa Unix](/tools/unix-timestamp-converter/). Untuk memeriksa pemformatan sel asal, buka buku kerja dalam [pemapar Excel](/tools/xlsx-viewer/).
