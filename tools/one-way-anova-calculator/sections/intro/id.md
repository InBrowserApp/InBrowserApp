## Bandingkan rata-rata beberapa kelompok

Analisis varians satu arah (ANOVA) membandingkan hasil numerik di antara kelompok independen yang ditentukan oleh satu faktor. Misalnya, bandingkan nilai ujian tiga kelas yang diajar dengan metode berbeda. Tempel satu kelompok per kolom tanpa baris header. Setiap kelompok memerlukan setidaknya dua nilai dan ukuran kelompok boleh berbeda. Sel kosong pada lembar kerja dilewati di kolomnya masing-masing.

## Membaca tabel ANOVA

Dalam contoh, kelompoknya adalah `1, 2, 3`, `3, 4, 5`, dan `5, 6, 7`. Rata-ratanya masing-masing 2, 4, dan 6. Hipotesis nol menyatakan bahwa semua rata-rata populasi sama.

Jumlah kuadrat (SS) antarkelompok adalah 24 dan SS dalam kelompok adalah 6. Bagi masing-masing dengan derajat kebebasannya (df) untuk mendapatkan kuadrat tengah (MS). Dengan tiga kelompok dan sembilan pengamatan, derajat kebebasannya adalah 2 dan 6. Perbandingan kedua kuadrat tengah menghasilkan **F(2, 6) = 12** dan **nilai p ekor kanan sebesar 0,008**.

Eta kuadrat (η²) adalah SS antarkelompok dibagi SS total. Di sini, 24 / 30 = 0,8, sehingga keanggotaan kelompok menjelaskan 80% variasi yang diamati. Ini saja tidak membuktikan hubungan sebab akibat.

## Kapan uji ini sesuai?

Uji F klasik mengasumsikan pengamatan independen, residual yang mendekati distribusi normal, dan varians populasi yang sama. Bandingkan simpangan baku sampel dan periksa pencilan, terutama jika ukuran kelompok berbeda. Untuk dua kelompok independen dengan varians berbeda, gunakan [uji t dua sampel Welch](../two-sample-t-test-calculator/). Untuk pengukuran sebelum dan sesudah pada orang yang sama, gunakan [uji t berpasangan](../paired-t-test-calculator/).

Nilai p yang kecil merupakan bukti bahwa setidaknya satu rata-rata berbeda, tetapi tidak menunjukkan kelompok mana yang berbeda. Gunakan prosedur perbandingan berganda seperti uji Tukey untuk menyelidiki pasangan kelompok.
