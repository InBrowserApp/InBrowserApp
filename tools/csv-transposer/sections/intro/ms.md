## Cara menukar baris dan lajur dalam fail CSV atau hamparan

Baris dan lajur bertukar tempat secara automatik apabila anda membuka fail CSV atau TSV. Jika anda menyalin sel daripada Excel atau Google Sheets, tampal data tersebut dan pilih **Tukar baris dan lajur**. Baris pertama menjadi lajur pertama. Senarai dalam satu lajur pula menjadi satu baris. Susunan nilai tidak berubah dan fail asal kekal pada peranti anda.

Contoh laporan jualan ini mempunyai tiga baris dan empat lajur.

```csv
Produk,Januari,Februari,Mac
Teh,18,21,16
Kopi,24,19,25
```

Selepas transposisi, setiap bulan mempunyai baris tersendiri. Jadual kini mempunyai empat baris dan tiga lajur.

```csv
Produk,Teh,Kopi
Januari,18,24
Februari,21,19
Mac,16,25
```

## Apakah yang berlaku kepada tajuk, tanda petikan dan sel yang tiada?

Setiap sel beralih bersama barisnya, termasuk sel yang mengandungi tajuk dan nilai berulang. Jika medan diapit tanda petikan, aksara pemisah dan baris baharu dalam medan itu kekal dalam sel yang sama. Dua tanda petikan berganda yang berturutan (`""`) dalam teks dipaparkan sebagai satu tanda petikan berganda. Alat ini menambah sel kosong di sebelah kanan setiap baris yang lebih pendek sehingga semua baris sama panjang dengan baris terpanjang. Had saiz jadual ialah 1,000,000 sel termasuk sel kosong yang ditambah.

Jika bilangan lajur dalam pratonton tidak betul, pilih sendiri pemisah yang sesuai. Pilihannya ialah koma, tab, koma bernoktah dan garis tegak. Gunakan **Tab** untuk julat sel yang disalin daripada hamparan. Anda boleh membuka fail UTF-8 atau fail UTF-16 yang mempunyai tanda tertib bait (BOM). Untuk menapis baris atau mengubah susunan lajur tertentu terlebih dahulu, buka [Penyunting CSV](/ms/tools/csv-editor/).

## Salin jadual atau muat turun fail

Pilih **Salin jadual** untuk menyalin data dengan tab sebagai pemisah antara sel supaya anda boleh menampalnya ke dalam hamparan. Dalam salinan ini, alat menambah tanda petikan tunggal (`'`) di hadapan ID seperti `00123` dan nilai yang bermula dengan `=`, `+`, `-` atau `@`. Dengan cara ini, aplikasi hamparan membaca nilai tersebut sebagai teks.

Muat turun fail CSV atau TSV untuk mengekalkan nilai asal setiap medan, termasuk sifar di hadapan. Apabila anda membuka fail, aplikasi hamparan mungkin mentafsir sesetengah nilai sebagai tarikh, nombor atau formula. Jika sumber data tidak boleh dipercayai, import data sebagai teks. Untuk menghasilkan buku kerja Excel, buka fail yang dimuat turun dalam [Penukar CSV / TSV ke XLSX](/ms/tools/csv-to-xlsx-converter/).
