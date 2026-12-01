## Cara menghitung simpangan baku dan persentil

Tempel daftar nilai pengamatan ke kolom **Kumpulan data**. Saat menyalin kolom dari spreadsheet, letakkan satu nilai per baris agar pemisah ribuan tetap utuh. Jika angkanya tidak menggunakan pemisah ribuan, pisahkan nilai dengan spasi atau titik koma. Pertahankan tanda minus pada angka negatif. Pilih **Sampel** atau **Populasi**, lalu masukkan persentil dari 0 hingga 100.

Misalnya, masukkan lima nilai `2`, `4`, `6`, `8`, dan `10`. Rata-rata dan median sama-sama bernilai `6`. Varians sampel adalah `10` dan simpangan bakunya sekitar `3,1623`. Jika memilih **Populasi**, variansnya `8` dan simpangan bakunya sekitar `2,8284`. Persentil ke-90 bernilai `9,2` untuk keduanya.

## Simpangan baku sampel dan populasi

Simpangan baku mengukur sebaran nilai di sekitar rata-rata dan memiliki satuan yang sama dengan data asli. Varians adalah kuadrat simpangan baku. Untuk menghitung varians populasi, bagi jumlah kuadrat selisih terhadap rata-rata dengan banyaknya nilai, yaitu `n`. Untuk menaksir varians populasi dari sampel, bagi dengan `n − 1`. Simpangan baku adalah akar kuadrat varians. Jika hanya ada satu nilai, simpangan baku populasi adalah nol. Simpangan baku sampel memerlukan setidaknya dua nilai.

## Cara kalkulator menentukan persentil

Kalkulator mengurutkan nilai, lalu menghitung posisi `(n − 1) × p/100` dengan penomoran mulai dari 0. Di sini, `p` adalah angka persentil yang diminta. Jika posisi berada di antara dua nilai, kalkulator menggunakan interpolasi linear. Pada contoh di atas, persentil ke-90 ada di posisi `3,6`, yakni 60% dari selisih antara `8` dan `10` dihitung mulai dari 8. Hasilnya adalah `9,2`. Nilai minimum, median, dan maksimum berturut-turut adalah persentil ke-0, ke-50, dan ke-100. Metode lain dapat memberikan hasil berbeda, terutama untuk kumpulan data kecil.
