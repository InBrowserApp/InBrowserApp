## Cara menggabungkan dua lajur baris demi baris

Tampal setiap senarai ke dalam lajur masing-masing mengikut urutan yang sama. Baris pertama digabungkan dengan baris pertama, baris kedua dengan baris kedua, dan seterusnya. Anda boleh memadankan nama dengan alamat e-mel, menggabungkan nama pertama dan nama akhir, atau menambah label pada kod produk tanpa formula hamparan.

Contohnya, tampal kod produk dan label berikut ke dalam lajur berasingan. Pilih **Tersuai** dan masukkan `-` dengan satu ruang pada setiap sisi sempang.

| Lajur pertama | Lajur kedua | Teks gabungan |
| ------------- | ----------- | ------------- |
| A01           | Blue        | A01 - Blue    |
| A02           |             | A02 -         |
| A03           | Red         | A03 - Red     |

Baris kosong memastikan `Red` kekal dipadankan dengan `A03`. Hasil kedua masih berakhir dengan pemisah, termasuk ruang terakhirnya.

## Apa berlaku jika panjang senarai berbeza?

Senarai yang lebih panjang menentukan bilangan baris hasil. Entri yang tiada dibiarkan kosong dan pemisah kekal pada setiap baris. Satu pemisah baris di hujung lajur menamatkan baris terakhir. Setiap pemisah baris tambahan menambah satu baris kosong. Ruang dan entri pendua dikekalkan.

Pilih **Tab** untuk menampal hasil ke dalam dua lajur hamparan, **Ruang** untuk nama atau **Tiada** untuk menyambung cebisan kod secara terus. Gunakan **Tukar lajur** untuk membalikkan urutan. Salin hasil atau muat turun fail teks UTF-8. Nilai ialah teks biasa, jadi periksa data yang tidak dipercayai sebelum menampalnya ke dalam hamparan yang melaksanakan formula.

## Apabila urutan baris berbeza

Jika senarai disusun secara berbeza, [gabungkan fail CSV mengikut lajur yang sepadan](../join-csv-files/), seperti ID produk. Untuk memadankan setiap entri dengan semua pilihan yang mungkin, gunakan [Penjana Gabungan Senarai](../list-combination-generator/). Untuk menyambung keseluruhan dokumen secara berturutan, [gabungkan fail teks](../merge-text-files/).
