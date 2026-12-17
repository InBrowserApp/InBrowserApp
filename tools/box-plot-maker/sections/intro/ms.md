## Hasilkan plot kotak daripada senarai nombor

Tampal satu lajur daripada hamparan atau taip nombor yang dipisahkan dengan ruang, koma bertitik atau baris baharu. Gunakan pemisah perpuluhan mengikut bahasa halaman dan abaikan pemisah ribu. Carta dikemas kini setiap kali anda menyunting data. Muat turun SVG supaya carta kekal jelas apabila saiznya diubah, atau salin statistik untuk laporan.

Cuba masukkan `1 2 3 4 5 6 7 8 20`. Nilai minimum ialah 1, kuartil pertama 3, median 5, kuartil ketiga 7 dan nilai maksimum 20. Kelima-lima nilai ini membentuk ringkasan lima nombor.

## Cara membaca kotak, misai dan nilai terpencil

Kotak merangkumi 50% data di bahagian tengah selepas data disusun, dari Q1 hingga Q3. Lebar kotak ialah julat antara kuartil, iaitu `IQR = Q3 − Q1`. Median membahagikan sampel yang disusun kepada dua bahagian yang sama besar. Jika kedua-dua kuartil sama, kotak menjadi satu garis.

Misai berakhir pada nilai cerapan terkecil dan terbesar dalam lingkungan `Q1 − 1.5 × IQR` hingga `Q3 + 1.5 × IQR`, termasuk kedua-dua had tersebut. Dalam contoh tadi, IQR ialah 4 dan hadnya ialah −3 dan 13. Misai berakhir pada 1 dan 8. Nilai 20 ialah nilai terpencil dan juga nilai maksimum.

Nilai terpencil yang sama ditandakan dengan satu bulatan tetapi setiap cerapan dikira secara berasingan. Nilai terpencil mungkin merupakan cerapan yang sah. Semak sumbernya sebelum membuang nilai itu.

## Mengapa nilai kuartil boleh berbeza?

Kalkulator menyusun data dan menggunakan interpolasi linear pada kedudukan `(n − 1) × p` dengan indeks bermula dari sifar. Nilai `p` ialah 0.25, 0.5 atau 0.75. Bagi `1 2 3 4`, Q1 ialah 1.75. Kaedah ini sepadan dengan fungsi QUARTILE.INC dalam Excel. Mengambil median bagi separuh bawah dan separuh atas data boleh memberikan hasil yang berbeza, terutamanya untuk sampel kecil.
