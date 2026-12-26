## Cara menguji hubungan antara dua pemboleh ubah kategori

Gunakan satu baris bagi setiap kumpulan dan satu lajur bagi setiap jawapan yang mungkin. Masukkan kekerapan pemerhatian bebas. Setiap orang atau item hanya boleh muncul dalam satu sel. Jangan masukkan peratusan, tajuk atau jumlah. Anda boleh menampal sel terus daripada hamparan.

Katakan dua kedai masing-masing meninjau 60 pelanggan yang berlainan tentang pilihan penghantaran mereka. Lajur mewakili ambil sendiri, penghantaran standard dan penghantaran ekspres mengikut turutan.

```text
30  20  10
10  20  30
```

## Cara mengira kekerapan jangkaan dan χ²

Jika kedai dan pilihan adalah bebas, setiap kekerapan jangkaan bersamaan jumlah baris didarab dengan jumlah lajur dan dibahagi dengan saiz sampel. Di sini kekerapan jangkaan setiap sel ialah 60 × 40 ÷ 120 = **20**. Jadual jangkaan mengikut turutan input.

Bagi setiap sel, bahagikan kuasa dua perbezaan antara kekerapan diperhatikan dengan kekerapan jangkaan dengan kekerapan jangkaan. Sumbangan sel pertama ialah (30 − 20)² ÷ 20 = 5. Jumlah keenam-enam sumbangan ialah **χ² = 20**. Darjah kebebasan ialah (bilangan baris − 1) × (bilangan lajur − 1), iaitu **2**.

## Apakah maksud nilai p?

Dengan andaian kebebasan, kebarangkalian anggaran untuk mendapat statistik sekurang-kurangnya sebesar ini ialah **0.0000454**. Ini ialah bukti hubungan, tetapi tidak membuktikan sebab dan akibat. V Cramér menerangkan kekuatan hubungan pada skala 0 hingga 1. Dalam contoh ini nilainya kira-kira **0.408**.

Kalkulator menggunakan ujian Pearson tanpa pembetulan kesinambungan Yates, jadi hasil jadual 2 × 2 mungkin berbeza daripada perisian yang menggunakannya. Kekerapan jangkaan yang kecil mengurangkan kebolehpercayaan penghampiran. Pertimbangkan ujian tepat Fisher untuk jadual 2 × 2 yang jarang. Untuk membandingkan min dua kumpulan dan bukannya kekerapan, gunakan [ujian t dua sampel](../two-sample-t-test-calculator/).
