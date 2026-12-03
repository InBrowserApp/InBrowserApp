## Periksa gambar potong laser sebelum mengirimkannya

Buka SVG atau DXF ASCII untuk memeriksa kontur vektor yang akan dipotong. Pratinjau menandai ujung terbuka dan segmen garis ganda, menampilkan lebar dan tinggi gambar, serta memperkirakan total panjang jalur potong. Coba gambar braket untuk mengenali penandanya sebelum memeriksa gambar Anda.

## Pahami penanda dan panjang jalur potong

- **Ujung terbuka** menandai titik ujung yang tidak menyambung ke segmen lain. Pastikan kontur yang akan dipotong tertutup, termasuk kontur lubang dan slot. Garis ukir dapat sengaja dibiarkan terbuka.
- **Segmen garis ganda** menandai segmen garis dengan pasangan titik ujung yang sama, sekalipun arahnya terbalik. Program pemotongan bisa melewati tepi tersebut lebih dari sekali. Garis yang hanya bertumpang tindih sebagian mungkin perlu diperiksa di editor.
- **Perkiraan panjang jalur potong** menjumlahkan panjang segmen vektor yang digambar, termasuk garis ganda dan jalur terbuka. Panjang kurva diukur dari bentuk pendekatannya. Jarak tempuh mesin, lintasan awal masuk, dan kompensasi lebar celah potong bergantung pada pengaturan pemotongan.

Teks, gambar raster, area berisi warna, dan objek lain yang tidak didukung mungkin dilewati. Ubah teks menjadi kontur jika teks termasuk dalam geometri yang akan dipotong. Ekspor kontur potong terpisah dari lapisan ukir atau garis konstruksi jika Anda ingin laporan hanya mencakup jalur potong.

## Pastikan skala gambar dan ukuran lembar bahan

Lebar dan tinggi diukur dari geometri gambar. Garis bingkai atau garis yang tidak sengaja tertinggal dapat membuat ukuran terukur lebih besar dari ukuran komponen. Gunakan **Bandingkan dengan ukuran lembar bahan** jika Anda tahu ukuran bahan yang tersedia sesuai orientasi gambar.

Pemeriksa membaca satuan gambar DXF jika tercantum. Jika tidak tercantum, pilih satuan yang Anda gunakan di editor CAD. Atribut panjang SVG mengikuti satuan standar SVG, dengan 96 piksel per inci. Bandingkan sebuah sisi yang panjangnya diketahui dengan ukuran yang ditampilkan di sini sebelum mengirim file.

[Panduan menyiapkan file dari SendCutSend](https://sendcutsend.com/guidelines/)
