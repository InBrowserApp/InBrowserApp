## Kapan menggunakan uji Friedman

Gunakan uji Friedman ketika orang yang sama menilai tiga atau lebih desain atau ketika objek yang sama diukur dalam beberapa kondisi. Hasilnya dapat berupa penilaian berurutan atau pengukuran numerik. Antarbaris harus independen. Di bawah hipotesis nol, label kondisi dapat dipertukarkan dalam setiap baris.

Tempel rentang persegi panjang dari lembar kerja. Pertahankan urutan kondisi yang sama untuk setiap subjek. Hapus tajuk dan kolom ID, gunakan pemisah desimal setempat, dan periksa pengukuran yang hilang pada sumbernya. Nol dihitung sebagai pengukuran. Kalkulator berjalan secara lokal dan membutuhkan baris lengkap.

## Contoh dengan nilai yang sama

Muat contoh untuk membandingkan tiga desain yang dinilai oleh 12 orang. Orang pertama memberi nilai 2, 4, dan 4. Nilai terendah mendapat peringkat 1. Kedua nilai yang sama berbagi peringkat 2 dan 3, sehingga masing-masing mendapat 2.5. Setelah setiap baris diberi peringkat secara terpisah, peringkat rata-ratanya adalah 1.125, 2.083, dan 2.792.

Statistik terkoreksi nilai sama adalah Q ≈ 17.522 dengan 2 derajat kebebasan. Nilai p pendekatan adalah 0.000157 dan W Kendall sekitar 0.730. Desain ketiga cenderung mendapat nilai lebih tinggi. Uji keseluruhan saja tidak dapat menunjukkan pasangan mana yang berbeda.

## Membaca hasil

- Q mengukur seberapa jauh jumlah peringkat menyimpang dari jumlah yang sama. Nilai p pendekatan berasal dari ekor atas distribusi chi-kuadrat dengan derajat kebebasan satu lebih kecil daripada jumlah kondisi.
- W Kendall membagi Q dengan hasil kali jumlah baris dan derajat kebebasan. Nilainya berkisar dari 0 saat jumlah peringkat sama hingga 1 saat urutan sepenuhnya selaras. Jika semua nilai dalam setiap baris sama, tidak ada urutan yang dapat diuji.
- Jika baris atau kondisi sedikit atau banyak nilai sama, periksa pendekatan dengan uji permutasi yang mengacak label dalam setiap baris. Peringatan mengikuti [panduan ukuran sampel SciPy](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.friedmanchisquare.html).

Untuk dua kondisi berpasangan, pertimbangkan [uji peringkat bertanda Wilcoxon](../wilcoxon-signed-rank-test-calculator/). Untuk beberapa perbandingan lanjutan, sesuaikan pengujian berganda dengan metode seperti Holm. Untuk kelompok independen, gunakan [uji Kruskal–Wallis](../kruskal-wallis-test-calculator/).
