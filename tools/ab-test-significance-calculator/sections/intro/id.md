## Cara membandingkan dua tingkat konversi

Gunakan satu baris data per kelompok. Untuk uji pendaftaran, masukkan jumlah pengunjung unik yang ditetapkan ke setiap versi dan jumlah yang mendaftar. Gunakan periode pengamatan dan definisi konversi yang sama untuk kedua kelompok. Pengunjung yang mendaftar dua kali tetap dihitung sekali.

Dalam contoh, 100 dari 1000 pengunjung berkonversi pada A dan 120 dari 1000 pada B. Tingkatnya 10% dan 12%.

- **Selisih absolut** adalah B dikurangi A: naik 2 poin persentase.
- **Perubahan relatif** membagi selisih dengan A: naik 20%. Jika A nol, rasio ini tidak terdefinisi, tetapi selisih poin tetap berlaku.

## Apakah perbedaannya signifikan secara statistik?

Uji z dua sisi menanyakan apakah tingkat berbeda ke salah satu arah. Dengan hipotesis probabilitas konversi sama, gabungkan pengunjung yang berkonversi dari kedua kelompok dan bagi dengan total pengunjung untuk memperoleh r. Untuk ukuran kelompok nA dan nB, galat baku adalah `√(r × (1 − r) × (1/nA + 1/nB))`. Bagi selisih proporsi dengan galat ini untuk memperoleh z.

Nilai p adalah probabilitas, dengan hipotesis tersebut, memperoleh statistik uji setidaknya sama ekstrem ke salah satu arah. Pada contoh nilainya sekitar 0,153, di atas ambang 0,05. Data tidak membuktikan adanya perbedaan; ini juga tidak membuktikan kinerja kedua versi sama. Perubahan signifikan pun bisa terlalu kecil untuk membenarkan peluncuran.

## Kapan menggunakan uji ini

Gunakan kelompok independen yang ditetapkan secara acak dan satu perbandingan yang direncanakan sebelumnya. Memeriksa berulang kali dan berhenti segera setelah p di bawah 0,05 meningkatkan positif palsu. Beberapa varian atau metrik juga memerlukan penyesuaian.

Kalkulator hanya melakukan uji z jika setiap kelompok memiliki setidaknya 10 konversi dan 10 nonkonversi, baik pada jumlah teramati maupun yang diharapkan dengan asumsi tingkat konversi sama. Untuk menghitung jumlah yang diharapkan, kalikan ukuran setiap kelompok dengan tingkat gabungan r untuk konversi dan dengan 1−r untuk nonkonversi. Untuk jumlah kecil, pertimbangkan uji eksak Fisher. Untuk probabilitas ekor normal, jelajahi [kalkulator distribusi probabilitas](/id/tools/probability-distribution-calculator/).
