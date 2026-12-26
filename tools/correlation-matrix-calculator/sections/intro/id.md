## Cara menghitung matriks korelasi

Salin kolom dari lembar kerja beserta namanya di baris pertama. Setiap baris mewakili satu pengamatan, misalnya penjualan dan cuaca pada hari yang sama. Hilangkan tanggal, ID, dan label lain. Jika tidak ada judul kolom, nonaktifkan opsi baris pertama untuk memakai A, B, C, dan seterusnya. Jika memakai koma desimal, pisahkan kolom dengan tab atau titik koma.

Baca sel di perpotongan dua variabel. Dalam contoh enam hari, korelasi Pearson antara suhu dan penjualan minuman dingin sekitar **0,951**, sedangkan untuk minuman panas **−0,922**. Matriks ini simetris. Diagonal membandingkan setiap kolom dengan dirinya sendiri.

## Pearson atau Spearman?

**Koefisien r Pearson** mengukur hubungan linear. Jumlah hasil kali simpangan berpasangan dari rata-rata masing-masing dibagi dengan akar kuadrat dari hasil kali kedua jumlah kuadrat simpangan. Satu pencilan saja bisa sangat memengaruhi hasil. Periksa diagram pencar sepasang variabel di [kalkulator regresi linear](../linear-regression-calculator/).

**Koefisien ρ Spearman** mengukur seberapa konsisten satu variabel naik atau turun saat variabel lain naik. Rumus Pearson diterapkan pada peringkat. Nilai yang sama mendapat peringkat rata-rata. Saat dibandingkan dengan penjualan minuman dingin, kedua hari bersuhu 22 derajat sama-sama mendapat peringkat 4,5.

## Apa arti warna dan ukuran sampel?

Nilai mendekati +1 menunjukkan hubungan positif yang kuat, sedangkan nilai mendekati −1 menunjukkan hubungan negatif yang kuat. Nilai nol masih bisa menyembunyikan hubungan berbentuk kurva. Korelasi saja tidak membuktikan sebab akibat.

Setiap sel hanya memakai baris yang memiliki kedua nilai. Peringkat dihitung ulang untuk baris tersebut. Karena jumlah pengunjung satu hari tidak tersedia, pasangan terkait hanya memiliki lima pengamatan. Jika hanya ada dua pengamatan dan kedua variabel berubah, koefisien selalu +1 atau −1. Periksa **n** sebelum menarik kesimpulan. Korelasi dengan kolom konstan tidak terdefinisi.

Salin koefisien ke lembar kerja atau unduh CSV. Hasil ekspor menyertakan nama kolom dan mengosongkan nilai yang tidak terdefinisi. Bandingkan sebaran tiap variabel dengan [pembuat box plot](../box-plot-maker/).
