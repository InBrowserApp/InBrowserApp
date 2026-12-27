## Seberapa jauh perbedaan kedua kelompok?

Cohen’s d menyatakan selisih dua rata-rata dalam satuan simpangan baku. Gunakan untuk membandingkan kelompok independen yang diukur pada skala yang sama, misalnya dua kelas yang mengikuti ujian yang sama. Masukkan ukuran sampel, rata-rata, dan simpangan baku sampel setiap kelompok. Jika laporan mencantumkan galat baku rata-rata, kalikan dengan akar kuadrat ukuran sampel untuk memperoleh simpangan baku sampel dari sampel acak sederhana.

Misalkan rata-rata 20 siswa kelompok A adalah 85 poin dan 20 siswa kelompok B adalah 80 poin. Kedua simpangan baku sampel adalah 10 poin. Selisih lima poin menghasilkan `d = (85 − 80) / 10 = 0.5` dan Hedges’ g sekitar 0.4901. Menukar kelompok membalik tanda keduanya tanpa mengubah besarnya. Efek positif belum tentu diinginkan jika nilai yang lebih rendah lebih baik.

## Cara menghitung Cohen’s d dan Hedges’ g

Simpangan baku gabungan adalah akar kuadrat dari rata-rata tertimbang varians sampel. Bobot setiap kelompok adalah ukuran sampelnya dikurangi satu. Kalkulator membagi rata-rata A dikurangi rata-rata B dengan simpangan baku gabungan. Jika kedua kelompok tidak memiliki variasi, tidak ada skala untuk pembagian.

Pada sampel kecil, Cohen’s d cenderung melebihkan besarnya efek populasi. Hedges’ g mengalikan d dengan faktor koreksi `J(ν) = Γ(ν/2) / (√(ν/2) × Γ((ν−1)/2))`, dengan Γ sebagai fungsi gamma dan `ν = nA + nB − 2`. Saat sampel membesar, kedua estimasi semakin mendekat.

## Memilih perbandingan yang tepat

Skala gabungan paling mudah ditafsirkan jika populasi memiliki variasi yang serupa. Nilai efek berdasarkan perbedaan yang bermakna dalam bidang Anda. Ukuran efek saja tidak membuktikan signifikansi statistik. Gunakan [uji t Welch](../two-sample-t-test-calculator/) untuk interval kepercayaan dan pengujian selisih rata-rata.

Untuk data pengamatan mentah, hitung dahulu [simpangan baku sampel](../standard-deviation-percentile-calculator/) setiap kelompok. Untuk nilai sebelum dan sesudah dari orang yang sama, gunakan [uji t berpasangan](../paired-t-test-calculator/) untuk menilai perubahan.
