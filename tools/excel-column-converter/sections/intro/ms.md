## Tukar huruf lajur Excel kepada nombor dan sebaliknya

Masukkan label lajur seperti `AA`, nombor seperti `27` atau rujukan sel seperti `$AA$12`. Ketiga-tiganya menunjukkan lajur yang sama. Tampal beberapa entri untuk menukarnya mengikut turutan. Salin hasil yang diperlukan untuk menampal satu nilai bagi setiap baris ke dalam hamparan.

Contohnya, `Z AA 52 $BC$7` memberikan huruf **Z, AA, AZ, BC** dan nombor lajur **26, 27, 52, 55**. Penukar mengekalkan pendua dan mengabaikan baris apabila mengira lajur. Gunakan rujukan tunggal tanpa nama helaian atau julat.

## Mengapa AA muncul selepas Z?

Excel memberikan nilai 1 hingga 26 kepada A hingga Z. Setiap kedudukan di sebelah kiri bernilai 26 kali ganda. Contohnya, `BC = 2 × 26 + 3 = 55`. Untuk menukar nombor kembali kepada huruf, tolak satu sebelum mengira baki bahagi dengan 26. Dengan itu, baki sifar mewakili A.

Lembaran kerja Excel moden mempunyai lajur **A hingga XFD** (1 hingga 16384) dan sehingga 1048576 baris. Dalam Excel, `=COLUMN(BC7)` memberikan 55.

## Nombor lajur dan indeks berasaskan sifar

Excel mengira lajur pertama sebagai 1. Banyak bahasa pengaturcaraan mengira unsur pertama tatasusunan sebagai 0, maka BC sepadan dengan indeks 54 dalam baris yang bermula pada A. Bagi pilihan yang bermula kemudian, tolak nombor lajur pertama pilihan tersebut.

Gunakan [pemapar Excel](/tools/xlsx-viewer/) untuk menyemak buku kerja atau [editor CSV](/tools/csv-editor/) untuk memeriksa turutan medan dalam fail data.
