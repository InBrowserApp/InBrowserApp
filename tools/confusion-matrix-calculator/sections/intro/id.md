## Cara membaca confusion matrix

Jadikan kelas yang ingin dideteksi sebagai positif, misalnya spam. Email biasa adalah negatif. Baris menunjukkan kelas aktual dan kolom menunjukkan prediksi. Masukkan **jumlah kasus** pada satu ambang keputusan, dengan 0 untuk hasil yang tidak terjadi.

Dari 200 email, filter meloloskan 90 email biasa dengan benar (TN) dan mendeteksi 80 spam (TP). Filter salah menandai 10 email biasa (FP) dan melewatkan 20 spam (FN).

Jika prediksi ada di baris, tukar baris dan kolom. Dengan kelas negatif dahulu, baris atas adalah `TN, FP` dan bawah `FN, TP`. Periksa urutan kelas sebelum menyalin dari scikit-learn.

## Presisi, recall, dan skor F1

- **Presisi** mengukur berapa banyak email yang ditandai benar-benar spam. `TP / (TP + FP)` menghasilkan 80 dari 90 atau **88,89%**.
- **Recall** (sensitivitas) mengukur bagian spam yang terdeteksi. `TP / (TP + FN)` menghasilkan 80 dari 100 atau **80%**.
- **F1** adalah rata-rata harmonik presisi dan recall saat keduanya positif. Rumus `2 × TP / (2 × TP + FP + FN)` menghasilkan **84,21%**.

Utamakan presisi jika memblokir email penting merugikan, atau recall jika spam yang lolos lebih merugikan. Gunakan matriks terpisah untuk tiap ambang.

## Kapan akurasi menyesatkan?

Akurasi adalah proporsi prediksi benar `(TP + TN) / total`. Jika hanya 1% email berupa spam, meloloskan semua email memberi akurasi 99% tanpa mendeteksi satu pun spam.

Spesifisitas adalah `TN / (TN + FP)` dan tingkat positif palsu adalah `FP / (TN + FP)`. Akurasi seimbang merata-ratakan spesifisitas dan recall agar kedua kelas berbobot sama. Lihat pengaruh tingkat dasar terhadap presisi di [kalkulator teorema Bayes](../bayes-theorem-calculator/).

Tanda pisah berarti penyebut nol. Tanpa prediksi positif, presisi tidak terdefinisi. Jika ada kasus positif aktual, recall dan F1 saat itu nol. Akurasi seimbang memerlukan minimal satu kasus aktual per kelas.
