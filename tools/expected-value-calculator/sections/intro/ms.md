## Cara mengira nilai jangkaan daripada taburan kebarangkalian

Masukkan satu nilai yang mungkin bersama kebarangkaliannya pada setiap baris. Anda boleh menampal dua lajur daripada hamparan tanpa tajuk lajur atau pemisah ribu. Gunakan tanda negatif untuk kerugian. Kebarangkalian `1/4` juga boleh ditulis sebagai `0.25` atau `25%`. Sertakan tanda % jika menggunakan peratusan.

Nilai jangkaan **E(X) = Σ x · P(x)** ialah min jangka panjang. Darabkan setiap nilai dengan kebarangkaliannya, kemudian jumlahkan semua hasil darab. Setiap percubaan memberikan satu hasil sahaja. Nilai jangkaan tidak semestinya salah satu daripada hasil yang mungkin bagi satu percubaan.

## Contoh mencari satu kebarangkalian yang tidak diketahui

Sebuah gerai rugi 20 pada hari kurang pelanggan, untung 10 pada hari biasa dan untung 60 pada hari ramai pelanggan. Masukkan tiga baris berikut. Gunakan `?` untuk kebarangkalian gerai itu menerima ramai pelanggan.

```text
-20 25%
10 1/2
60 ?
```

Jumlah kebarangkalian yang diketahui ialah 0.75. Bakinya ialah **0.25**, maka sumbangan setiap hasil ialah −5, 5 dan 15. Jangkaan keuntungan harian ialah **15** walaupun gerai itu tidak pernah mencatatkan keuntungan tepat 15 dalam sehari.

## Apakah yang ditunjukkan oleh varians dan sisihan piawai?

Varians ialah min bagi kuasa dua beza antara setiap nilai dengan E(X), dengan kebarangkalian masing-masing sebagai wajaran. Dalam contoh ini, **Var(X) = 825**. Punca kuasa dua varians memberikan sisihan piawai kira-kira **28.72**, dengan unit yang sama seperti keuntungan. Dua pilihan dengan nilai jangkaan yang sama boleh mempunyai serakan hasil yang sangat berbeza.

Kalkulator menyemak jumlah kebarangkalian menggunakan pecahan yang tepat sebelum membundarkan hasil untuk paparan. Jika tiga hasil mempunyai kebarangkalian yang sama, masukkan `1/3` tiga kali. Jumlah tiga nilai `0.333` hanyalah 0.999. Jika anda mempunyai wajaran relatif atau kekerapan, gunakan [kalkulator purata berwajaran](../weighted-average-calculator/). Untuk mencari kebarangkalian daripada taburan normal, binomial atau Poisson, gunakan [kalkulator taburan kebarangkalian](../probability-distribution-calculator/).
