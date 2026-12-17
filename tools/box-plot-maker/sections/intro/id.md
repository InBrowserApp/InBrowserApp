## Membuat box plot dari daftar angka

Tempel satu kolom dari spreadsheet atau ketik angka yang dipisahkan dengan spasi, titik koma, atau baris baru. Gunakan pemisah desimal sesuai bahasa halaman dan hilangkan pemisah ribuan. Diagram diperbarui setiap kali data berubah. Unduh SVG agar diagram tetap tajam saat ukurannya diubah, atau salin statistik untuk laporan.

Coba masukkan `1 2 3 4 5 6 7 8 20`. Nilai minimum 1, kuartil pertama 3, median 5, kuartil ketiga 7, dan nilai maksimum 20. Kelima nilai ini membentuk ringkasan lima angka.

## Membaca kotak, garis, dan pencilan

Kotak mencakup 50% bagian tengah data yang sudah diurutkan, dari Q1 hingga Q3. Lebarnya adalah jangkauan antarkuartil, yaitu `IQR = Q3 − Q1`. Median membagi sampel terurut menjadi dua bagian sama besar. Jika kedua kuartil sama, kotak menyusut menjadi satu garis.

Garis di kedua sisi kotak berakhir pada nilai pengamatan terkecil dan terbesar yang berada di antara `Q1 − 1.5 × IQR` dan `Q3 + 1.5 × IQR`, termasuk kedua batas tersebut. Dalam contoh ini, IQR bernilai 4 dan batasnya −3 serta 13. Ujung garis berada di 1 dan 8. Nilai 20 merupakan pencilan sekaligus nilai maksimum.

Pencilan yang nilainya sama ditandai dengan satu lingkaran, tetapi setiap kemunculan dihitung terpisah. Pencilan bisa saja merupakan pengamatan yang sah. Periksa sumbernya sebelum menghapusnya.

## Mengapa hasil kuartil bisa berbeda?

Kalkulator mengurutkan data dan menggunakan interpolasi linear pada posisi `(n − 1) × p`, dengan indeks mulai dari nol. Nilai `p` adalah 0,25, 0,5, atau 0,75. Untuk `1 2 3 4`, Q1 bernilai 1,75. Metode ini sama dengan fungsi QUARTILE.INC di Excel. Mengambil median dari separuh data terbawah dan separuh data teratas dapat memberikan hasil berbeda, terutama untuk sampel kecil.
