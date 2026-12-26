## Bandingkan min beberapa kumpulan

Analisis varians sehala (ANOVA) membandingkan hasil berangka antara kumpulan bebas yang ditentukan oleh satu faktor. Contohnya, bandingkan markah peperiksaan tiga kelas yang diajar menggunakan kaedah berbeza. Tampal satu kumpulan bagi setiap lajur tanpa baris pengepala. Setiap kumpulan memerlukan sekurang-kurangnya dua nilai dan saiz kumpulan boleh berbeza. Sel kosong dalam hamparan dilangkau dalam lajur masing-masing.

## Baca jadual ANOVA

Dalam contoh ini, kumpulannya ialah `1, 2, 3`, `3, 4, 5` dan `5, 6, 7`. Minnya masing-masing ialah 2, 4 dan 6. Hipotesis nol menyatakan semua min populasi adalah sama.

Jumlah kuasa dua (SS) antara kumpulan ialah 24 dan SS dalam kumpulan ialah 6. Bahagikan setiap satu dengan darjah kebebasannya (df) untuk memperoleh min kuasa dua (MS). Bagi tiga kumpulan dan sembilan pemerhatian, darjah kebebasannya ialah 2 dan 6. Nisbah kedua-dua min kuasa dua memberikan **F(2, 6) = 12** dan **nilai p ekor kanan 0.008**.

Eta kuasa dua (η²) ialah SS antara kumpulan dibahagi dengan jumlah SS. Di sini, 24 / 30 = 0.8, jadi keanggotaan kumpulan menerangkan 80% variasi yang diperhatikan. Ini sahaja tidak membuktikan hubungan sebab akibat.

## Bilakah ujian ini sesuai?

Ujian F klasik mengandaikan pemerhatian bebas, residual yang hampir bertaburan normal dan varians populasi yang sama. Bandingkan sisihan piawai sampel dan periksa pencilan, khususnya apabila saiz kumpulan berbeza. Bagi dua kumpulan bebas dengan varians tidak sama, gunakan [ujian t dua sampel Welch](../two-sample-t-test-calculator/). Bagi ukuran sebelum dan selepas pada orang yang sama, gunakan [ujian t berpasangan](../paired-t-test-calculator/).

Nilai p yang kecil ialah bukti bahawa sekurang-kurangnya satu min berbeza, tetapi tidak menunjukkan kumpulan yang berbeza. Gunakan prosedur perbandingan berganda seperti ujian Tukey untuk menyiasat pasangan individu.
