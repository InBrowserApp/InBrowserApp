## Berapa banyak pengunjung yang dibutuhkan untuk uji A/B?

Gunakan tingkat konversi terbaru untuk A. Untuk B, masukkan tingkat yang mewakili perubahan terkecil yang layak dideteksi. Jika 10% pengunjung mendaftar dan kenaikan relatif 20% cukup untuk meluncurkannya, masukkan 10 dan 12. Efek minimum yang dapat dideteksi (MDE) adalah **2 poin persentase**. Target yang lebih rendah juga bisa digunakan.

Dengan signifikansi 5% dan kuasa uji 80%, contoh ini memerlukan sekitar **3.841 pengunjung per varian**, atau total 7.682. Jika kedua varian mendapat total 1.000 pengunjung baru yang memenuhi syarat per hari, sediakan setidaknya 8 hari untuk perekrutan. Hitung setiap pengunjung sekali saja. Kosongkan lalu lintas harian jika hanya membutuhkan ukuran sampel.

## Arti kuasa uji dan signifikansi

Dengan kuasa uji 80%, sekitar 80 dari 100 uji serupa akan mendeteksi perbedaan jika tingkat sebenarnya sama dengan kedua masukan. Tingkat signifikansi 5% berarti sekitar 5 hasil positif palsu dalam 100 uji ketika kedua tingkat sama. Menaikkan kuasa, menurunkan tingkat signifikansi, atau mendeteksi perubahan yang lebih kecil memerlukan lebih banyak lalu lintas.

Perkiraan ini mengasumsikan satu hasil biner per pengunjung independen, pembagian acak dengan proporsi yang sama, dan ukuran sampel tetap. Berikan waktu bagi pengunjung untuk melakukan konversi setelah direkrut dan pertimbangkan pola lalu lintas mingguan. Memeriksa hasil berulang kali dan berhenti saat pertama kali memperoleh nilai p kecil meningkatkan tingkat positif palsu. Setelah mengumpulkan jumlah pengamatan yang direncanakan, gunakan [kalkulator signifikansi uji A/B](../ab-test-significance-calculator/).

## Rumus ukuran sampel untuk dua proporsi

Misalkan `a` dan `b` adalah dua tingkat sebagai proporsi dan `m = (a + b) / 2`. Untuk setiap varian, bulatkan hasil ekspresi berikut ke atas menjadi jumlah pengunjung bulat.

`n = ((z₁ √(2m(1−m)) + z₂ √(a(1−a) + b(1−b))) / (b−a))²`

Kuantil normal standar diambil pada `1 − α/2` untuk z₁ dan pada kuasa yang diinginkan untuk z₂. Pendekatan normal dua sisi ini tidak menggunakan koreksi kontinuitas. Jika salah satu kelompok memperkirakan kurang dari 10 konversi atau nonkonversi, hasil tidak ditampilkan. Untuk presisi satu proporsi survei, gunakan [kalkulator ukuran sampel survei](../survey-sample-size-calculator/).
