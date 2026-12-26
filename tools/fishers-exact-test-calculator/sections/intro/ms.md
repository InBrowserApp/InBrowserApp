## Bila hendak menggunakan ujian tepat Fisher

Gunakan ujian ini untuk membandingkan dua kumpulan bebas apabila setiap pemerhatian mempunyai satu daripada dua hasil. Ia sesuai untuk kiraan kecil, termasuk sel sifar, apabila [penghampiran khi kuasa dua](../chi-square-test-calculator/) mungkin tidak boleh dipercayai. Kira setiap pemerhatian sekali. Respons berpasangan daripada orang yang sama sebelum dan selepas perubahan memerlukan kaedah berpasangan seperti ujian McNemar.

## Cara memasukkan jadual kontingensi 2×2

Katakan 1 daripada 10 pelanggan kumpulan A memperbaharui langganan, berbanding 11 daripada 14 dalam kumpulan B. Masukkan bilangan yang memperbaharui di bawah **Ya** dan yang tidak di bawah **Tidak**. Tampal dua baris ini ke mana-mana sel atau muatkan contoh.

```text
1   9
11  3
```

Nisbah odds sampel ialah `(1 × 3) / (9 × 11)`, kira-kira **0.0303**. Ini membandingkan odds, bukan peratusan yang memperbaharui. Pengangka sifar memberikan 0 dan penyebut sifar memberikan ∞. Tiada pembetulan ditambah. Perisian yang melaporkan anggaran nisbah odds bersyarat boleh memberikan angka berbeza.

## Cara mentafsir nilai p

Apabila jumlah baris dan lajur ditetapkan, bilangan pembaharuan dalam A mengikut taburan hipergeometri di bawah andaian kebebasan. Nilai p dua hala menjumlahkan kebarangkalian semua jadual yang kebarangkaliannya sama dengan atau lebih rendah daripada jadual yang diperhatikan. Di sini **p ≈ 0.00275946**. Ini ialah bukti hubungan, tetapi tidak menunjukkan punca perbezaan itu.

Gunakan ujian satu hala hanya jika arah dipilih sebelum melihat data. Untuk odds A lebih rendah, kira jadual dengan paling banyak satu pembaharuan dalam A. Untuk odds lebih tinggi, kira jadual dengan sekurang-kurangnya satu. Kedua-dua hujung merangkumi jadual yang diperhatikan. Untuk eksperimen lebih besar yang bertujuan mengukur peningkatan penukaran, cuba [kalkulator ujian A/B](../ab-test-significance-calculator/).
