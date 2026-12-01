## Cara mengira sisihan piawai dan persentil

Tampal senarai nilai cerapan ke dalam ruang **Set data**. Apabila menyalin lajur daripada hamparan, letakkan satu nilai pada setiap baris untuk mengekalkan pemisah ribuan. Jika nombor tiada pemisah ribuan, pisahkan nilai dengan ruang atau koma bertitik. Kekalkan tanda tolak bagi nilai negatif. Pilih **Sampel** atau **Populasi**, kemudian masukkan persentil antara 0 dengan 100.

Sebagai contoh, masukkan lima nilai `2`, `4`, `6`, `8` dan `10`. Min dan median masing-masing ialah `6`. Varians sampel ialah `10` dan sisihan piawainya kira-kira `3.1623`. Jika **Populasi** dipilih, variansnya ialah `8` dan sisihan piawainya kira-kira `2.8284`. Persentil ke-90 ialah `9.2` dalam kedua-dua kes.

## Sisihan piawai sampel dan populasi

Sisihan piawai mengukur serakan nilai di sekitar min dalam unit yang sama dengan data asal. Varians ialah kuasa dua sisihan piawai. Untuk mengira varians populasi, bahagikan jumlah kuasa dua sisihan daripada min dengan bilangan nilai, `n`. Untuk menganggarkan varians populasi daripada sampel, bahagikan dengan `n − 1`. Sisihan piawai ialah punca kuasa dua varians. Jika hanya ada satu nilai, sisihan piawai populasi ialah sifar. Sisihan piawai sampel memerlukan sekurang-kurangnya dua nilai.

## Cara kalkulator menentukan persentil

Kalkulator menyusun nilai dan menentukan kedudukan `(n − 1) × p/100` dengan kiraan kedudukan bermula pada 0. Dalam rumus ini, `p` ialah persentil yang diminta. Jika kedudukan jatuh di antara dua nilai, kalkulator menggunakan interpolasi linear. Dalam contoh tadi, persentil ke-90 berada pada kedudukan `3.6`, iaitu 60% daripada jarak dari `8` ke `10`. Hasilnya ialah `9.2`. Nilai minimum, median dan maksimum masing-masing ialah persentil ke-0, ke-50 dan ke-100. Kaedah lain boleh memberikan hasil yang berbeza, terutamanya untuk set data yang kecil.
