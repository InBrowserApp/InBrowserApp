## Bagaimana cara menghitung koefisien Gini dari daftar nilai?

Masukkan setiap pengamatan nonnegatif satu kali, termasuk yang bernilai nol. Jika nilai yang sama sudah dihitung frekuensinya di spreadsheet, pilih Nilai dan frekuensi. Misalnya, `10;2` berarti ada dua pengamatan yang masing-masing bernilai 10. Frekuensi 0 tidak menambah jumlah pengamatan. Isikan nilai per pengamatan, bukan jumlah untuk seluruh kelompok.

Contoh berisi lima nilai, yaitu 0, 10, 10, 20 dan 60, dengan jumlah 100. Koefisien Gini atau rasio Gini pada skala 0–1 adalah 0,52. Indeks Gini pada skala 0–100 adalah 52. Mengalikan semua nilai dengan bilangan positif yang sama tidak mengubah kedua hasil tersebut.

## Bagaimana cara membaca kurva Lorenz dan pangsa tiap desil?

Sumbu horizontal menunjukkan persentase kumulatif pengamatan yang diurutkan dari nilai terendah ke tertinggi. Sumbu vertikal menunjukkan pangsa kumulatifnya terhadap nilai total. Pada contoh, 40% terbawah menguasai 10% dari total, sedangkan 20% teratas menguasai 60%. Makin jauh kurva di bawah garis diagonal, makin terkonsentrasi distribusi nilainya.

Setiap kelompok desil mencakup sepersepuluh dari seluruh pengamatan. Untuk lima pengamatan, batas 50% jatuh di tengah pengamatan ketiga. Dengan menghitung separuh nilai ketiga, pangsa 50% terbawah menjadi 15% dari total. File CSV memuat koordinat kurva mulai dari titik asal, lalu satu titik untuk setiap nilai yang berbeda.

## Mengapa koefisien Gini kurang dari 1 saat satu orang memiliki semuanya?

Kalkulator ini menggunakan rumus populasi. Nilai 1 dikurangi dua kali luas daerah di bawah kurva Lorenz. Untuk n pengamatan berbobot sama, nilai maksimumnya adalah `(n − 1) / n`. Jika empat dari lima pengamatan bernilai nol dan satu bernilai positif, hasilnya 0,8. Tidak ada koreksi untuk sampel kecil.

Jika semua nilai positif dan sama, hasilnya 0. Jika semuanya nol, pangsa tidak terdefinisi. Nilai negatif tidak didukung. Menambahkan konstanta yang sama ke semua nilai untuk menghilangkan nilai negatif akan mengubah hasil. Saat membandingkan pendapatan, gunakan periode, populasi, dan definisi pendapatan yang sama.
