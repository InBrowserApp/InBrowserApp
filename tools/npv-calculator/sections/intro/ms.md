## Cara mengira nilai kini bersih

Masukkan amaun yang anda bayar hari ini sebagai nilai positif dalam medan pelaburan awal. Masukkan sifar jika tiada kos awal. Tampal aliran tunai bersih mengikut urutan, satu amaun pada setiap baris. Setiap amaun diterima atau dibayar pada akhir tempoh yang sama panjang. Gunakan tanda negatif untuk kos dan masukkan `0` pada baris bagi setiap tempoh tanpa aliran tunai. Gunakan mata wang yang sama untuk semua amaun.

Kadar diskaun mesti sepadan dengan tempoh aliran tunai. Gunakan kadar tahunan untuk aliran tunai tahunan atau kadar bulanan untuk aliran tunai bulanan. Contohnya, jika setiap baris mewakili satu tahun, masukkan `10` untuk kadar diskaun 10% setahun.

## Rumus dan contoh pengiraan NPV

Bahagikan setiap aliran tunai masa hadapan dengan `(1 + r)^t`. Dalam rumus ini, `r` ialah kadar diskaun dalam bentuk perpuluhan dan `t` ialah nombor tempoh. Jumlahkan semua nilai kini, kemudian tolak pelaburan awal. Aliran tunai pada tempoh 0 tidak didiskaunkan. Kalkulator membundarkan setiap amaun yang dipaparkan kepada dua tempat perpuluhan dan menggunakan nilai sebelum pembundaran untuk mengira jumlah keseluruhan.

Katakan harga peralatan hari ini ialah 10,000 dan peralatan itu menjana 3,000, 4,200 dan 6,800 masing-masing pada akhir tahun pertama, kedua dan ketiga. Pada kadar diskaun 10%, nilai kini semua penerimaan itu ialah 11,307.29. Selepas harga belian ditolak, NPV ialah **1,307.29**. Rumus yang setara dalam Excel versi bahasa Inggeris ialah `=NPV(10%,3000,4200,6800)-10000`. Tolak kos awal di luar fungsi NPV.

## Cara mentafsir hasil

NPV positif bermakna nilai kini aliran tunai yang diunjurkan melebihi kos awal pada kadar diskaun yang dipilih. NPV negatif bermakna nilainya kurang daripada kos awal. Cuba naikkan kadar diskaun atau kurangkan unjuran penerimaan untuk melihat sejauh mana perubahan andaian mempengaruhi hasil.

Jika selang antara tarikh bayaran tidak tetap, gunakan fungsi XNPV dalam hamparan. Untuk menganggarkan pertumbuhan baki dengan deposit berkala, gunakan [Kalkulator faedah kompaun](/ms/tools/compound-interest-calculator/).
