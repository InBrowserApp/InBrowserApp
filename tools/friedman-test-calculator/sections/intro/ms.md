## Bila menggunakan ujian Friedman

Gunakan ujian Friedman apabila orang yang sama menilai tiga atau lebih reka bentuk atau apabila item yang sama diukur dalam beberapa keadaan. Hasilnya boleh berupa penilaian bertertib atau ukuran berangka. Baris mesti saling bebas. Di bawah hipotesis nol, label keadaan boleh ditukar dalam setiap baris.

Tampal julat segi empat tepat daripada hamparan. Kekalkan urutan keadaan yang sama bagi setiap subjek. Buang pengepala dan lajur ID, gunakan pemisah perpuluhan setempat dan semak ukuran yang hilang pada sumber. Sifar juga dikira sebagai ukuran. Kalkulator berjalan secara setempat dan memerlukan baris yang lengkap.

## Contoh dengan penilaian sama

Muatkan contoh untuk membandingkan tiga reka bentuk yang dinilai oleh 12 orang. Orang pertama memberikan skor 2, 4 dan 4. Skor terendah mendapat pangkat 1. Skor yang sama berkongsi pangkat 2 dan 3, jadi setiap satu mendapat 2.5. Selepas setiap baris diberi pangkat secara berasingan, min pangkat ialah 1.125, 2.083 dan 2.792.

Statistik yang dibetulkan bagi nilai sama ialah Q ≈ 17.522 dengan 2 darjah kebebasan. Nilai p anggaran ialah 0.000157 dan W Kendall kira-kira 0.730. Reka bentuk ketiga cenderung mendapat penilaian lebih tinggi. Ujian keseluruhan sahaja tidak dapat menentukan pasangan yang berbeza.

## Membaca hasil

- Q mengukur sejauh mana jumlah pangkat menyimpang daripada jumlah yang sama. Nilai p anggaran diperoleh daripada ekor atas taburan khi kuasa dua dengan darjah kebebasan satu kurang daripada bilangan keadaan.
- W Kendall membahagikan Q dengan hasil darab bilangan baris dan darjah kebebasan. Julatnya daripada 0 apabila jumlah pangkat sama hingga 1 apabila urutan sepadan sepenuhnya. Jika semua nilai dalam setiap baris sama, tiada urutan untuk diuji.
- Jika bilangan baris atau keadaan kecil atau terdapat banyak nilai sama, semak penghampiran dengan ujian permutasi yang mengocok label dalam setiap baris. Amaran mengikuti [panduan saiz sampel SciPy](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Untuk dua keadaan berpasangan, pertimbangkan [ujian pangkat bertanda Wilcoxon](../wilcoxon-signed-rank-test-calculator/). Untuk beberapa perbandingan susulan, laraskan ujian berganda menggunakan kaedah seperti Holm. Untuk kumpulan bebas, gunakan [ujian Kruskal–Wallis](../kruskal-wallis-test-calculator/).
