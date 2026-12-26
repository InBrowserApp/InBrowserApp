## Berapa peluang mendapatkan jumlah 7 dengan dua dadu?

Pilih jumlah dadu, jumlah sisi setiap dadu, dan jumlah target. `2d6` berarti dua dadu bersisi enam. Setiap dadu adil, dilempar secara independen, dan sisinya bernomor dari 1 hingga jumlah sisi.

Dua dadu bersisi enam memiliki **36 hasil berurutan yang sama mungkin**. Enam menghasilkan jumlah 7: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), dan (6, 1). Peluangnya **6 dari 36**, atau sekitar **16.67%**. Jumlah 12 hanya memiliki satu hasil, (6, 6).

## Tepat, setidaknya, atau paling banyak?

- **Tepat 7** hanya menghitung lemparan dengan jumlah 7.
- **Setidaknya 7** mencakup 7 hingga 12. Ini berguna jika permainan mensyaratkan lemparan minimum untuk berhasil.
- **Paling banyak 7** mencakup 2 hingga 7. Gunakan jika lemparan harus berada pada atau di bawah batas.

Kedua rentang mencakup 7, sehingga masing-masing memiliki 21 hasil yang memenuhi dari 36. Menjumlahkan kedua probabilitas menghitung 7 dua kali.

## Cara menghitung distribusi

Kalkulator memulai dengan satu cara untuk setiap sisi. Untuk setiap dadu tambahan, setiap jumlah sebelumnya digabungkan dengan setiap sisi yang mungkin, lalu hasil dengan jumlah yang sama dijumlahkan. Batang membandingkan frekuensi setiap jumlah dengan jumlah yang paling sering muncul. Hitungan hasil tepat dan persentase yang ditampilkan dibulatkan.

Contohnya, pada `4d6` ada 10 cara mendapatkan 22 dari 1,296 hasil yang mungkin, atau sekitar 0.77%. Untuk lemparan acak, coba [Pelempar Dadu](/id/tools/dice-roller/). Untuk menghitung kemunculan sisi tertentu dalam lemparan berulang, gunakan model binomial di [Kalkulator Distribusi Probabilitas](/id/tools/probability-distribution-calculator/).
