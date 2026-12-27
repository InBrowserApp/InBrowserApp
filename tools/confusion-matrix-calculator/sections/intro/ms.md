## Cara membaca matriks kekeliruan

Kelas positif ialah kelas yang mahu dikesan, misalnya spam. E-mel biasa ialah kelas negatif. Baris menunjukkan kelas sebenar dan lajur menunjukkan ramalan. Masukkan **bilangan kes** bagi satu ambang keputusan dan 0 bagi hasil yang tiada.

Daripada 200 e-mel, penapis meluluskan 90 e-mel biasa dengan betul (TN) dan mengesan 80 spam (TP). Penapis tersilap menandai 10 e-mel biasa (FP) dan terlepas 20 spam (FN).

Jika ramalan berada pada baris, tukar baris dengan lajur. Apabila kelas negatif didahulukan, baris atas ialah `TN, FP` dan bawah `FN, TP`. Semak susunan kelas sebelum menyalin daripada scikit-learn.

## Kejituan, sensitiviti dan skor F1

- **Kejituan** mengukur bahagian e-mel bertanda yang benar-benar spam. `TP / (TP + FP)` memberikan 80 daripada 90 atau **88.89%**.
- **Sensitiviti** (recall) mengukur bahagian spam yang dikesan. `TP / (TP + FN)` memberikan 80 daripada 100 atau **80%**.
- **F1** ialah min harmonik kejituan dan sensitiviti apabila kedua-duanya positif. Formula `2 × TP / (2 × TP + FP + FN)` memberikan **84.21%**.

Utamakan kejituan jika menyekat e-mel penting membawa kerugian, atau sensitiviti jika spam yang terlepas lebih merugikan. Gunakan matriks berasingan bagi setiap ambang.

## Apabila ketepatan keseluruhan mengelirukan

Ketepatan keseluruhan ialah bahagian ramalan betul `(TP + TN) / total`. Jika hanya 1% e-mel ialah spam, meluluskan semuanya memberikan ketepatan 99% tanpa mengesan sebarang spam.

Kekhususan ialah `TN / (TN + FP)` dan kadar positif palsu ialah `FP / (TN + FP)`. Ketepatan seimbang ialah purata kekhususan dan sensitiviti dengan pemberat sama bagi kedua-dua kelas. Terokai kesan kadar asas terhadap kejituan melalui [kalkulator teorem Bayes](../bayes-theorem-calculator/).

Sempang menandakan penyebut sifar. Tanpa ramalan positif, kejituan tidak ditakrifkan. Jika ada kes positif sebenar, sensitiviti dan F1 ketika itu sifar. Ketepatan seimbang memerlukan sekurang-kurangnya satu kes sebenar setiap kelas.
