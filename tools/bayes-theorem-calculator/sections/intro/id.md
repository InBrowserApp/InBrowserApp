## Berapa peluang cacat nyata setelah peringatan?

Misalkan 1% komponen cacat. Pemindai menandai 90% komponen cacat dan 5% komponen baik. Dari 10.000 komponen, diperkirakan ada 90 peringatan benar dari 100 komponen cacat dan 495 peringatan palsu dari 9.900 komponen baik. Hanya 90 dari 585 komponen yang ditandai benar-benar cacat, sekitar 15,38%. Tingkat positif palsu kecil pun penting ketika komponen baik jauh lebih umum.

## Masukkan tiga probabilitas

Gunakan tingkat dasar dalam populasi yang diuji sebagai probabilitas prior. Tingkat positif benar juga disebut sensitivitas. Jika mengetahui spesifisitas, kurangi dari 100% untuk memperoleh tingkat positif palsu. Misalnya, spesifisitas 95% berarti 5% positif palsu di antara komponen baik.

## Teorema Bayes

Misalkan `A` berarti cacat dan `B` peringatan. Probabilitas peringatan adalah `P(B) = P(A) × P(B|A) + (1 − P(A)) × P(B|¬A)`. Bagi probabilitas cacat dan peringatan dengan total itu untuk mendapatkan probabilitas posterior `P(A|B) = P(A) × P(B|A) / P(B)`.

Jika peringatan mustahil, posterior tidak terdefinisi. Jumlah yang diharapkan dapat berupa pecahan. Untuk memperkirakan peluang sejumlah peringatan dalam pemeriksaan independen dengan probabilitas sama, gunakan opsi binomial di [kalkulator distribusi probabilitas](../probability-distribution-calculator/).
