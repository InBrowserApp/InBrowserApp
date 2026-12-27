## Kapan menggunakan uji Mann–Whitney U

Uji Mann–Whitney U, disebut juga uji jumlah peringkat Wilcoxon, membandingkan dua sampel independen berdasarkan urutan pengamatan. Misalnya, bandingkan skor kepuasan dari dua kelompok pelanggan. Masukkan setiap jawaban satu kali, termasuk skor yang berulang. Gunakan skala yang sama untuk kedua kelompok.

Hipotesis nol menyatakan bahwa kedua kelompok berasal dari distribusi yang sama. Uji ini peka terhadap kecenderungan satu kelompok memiliki nilai lebih besar. Untuk menafsirkan perbedaan sebagai pergeseran median, bentuk dan sebaran distribusi harus serupa. Nilai p yang besar tidak membuktikan bahwa kedua kelompok setara.

## Membaca U dan ukuran efek

Coba A = `5 7 8 9 10` dan B = `1 2 3 4 6`. Dari 25 pasangan yang masing-masing berisi satu pengamatan dari setiap kelompok, A lebih besar pada 24 pasangan. Kalkulator memberikan **U(A) = 24**, **U(B) = 1**, nilai p dua sisi sekitar **0.01587**, dan korelasi biserial peringkat **0.92**.

Setiap pasangan bernilai sama memberikan setengah poin kepada masing-masing kelompok. Beberapa tabel hanya melaporkan U yang lebih kecil. Di sini tanda `2 × U(A) / (nA × nB) − 1` menunjukkan arah efek. Nilai positif menunjukkan kecenderungan skor A lebih tinggi. Tentukan hipotesis satu sisi sebelum melihat hasil.

## Cara menghitung nilai p

Jika total pengamatan paling banyak 40, kalkulator menggabungkan peringkat, memberikan peringkat rata-rata untuk nilai sama, dan menghitung semua kemungkinan pembagian kelompok dengan ukuran semula. Nilai p dua sisi adalah dua kali probabilitas ekor inklusif yang lebih kecil, dengan batas maksimum 1. Perangkat lunak lain mungkin menangani nilai sama secara berbeda.

Untuk sampel yang lebih besar, digunakan pendekatan normal dengan penyesuaian nilai sama dan koreksi kontinuitas 0,5. Berhati-hatilah jika satu kelompok kecil atau banyak pengamatan memiliki peringkat sama. Jika semua pengamatan sama, peringkat tidak memiliki variasi.

Untuk membandingkan rata-rata independen, lihat [uji t dua sampel](../two-sample-t-test-calculator/). Untuk pengukuran berulang pada orang yang sama, pertimbangkan [uji t berpasangan](../paired-t-test-calculator/) jika selisihnya mendekati normal, atau uji peringkat bertanda Wilcoxon jika distribusi selisih simetris.
