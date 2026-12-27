## Bandingkan rata-rata sampel dengan target

Uji t satu sampel menanyakan apakah rata-rata populasi berbeda dari nilai tertentu ketika simpangan baku populasi tidak diketahui. Tempelkan pengamatan atau masukkan ukuran sampel, rata-rata, dan simpangan baku sampel. Gunakan simpangan baku yang dihitung dengan penyebut varians `n − 1`. Semua perhitungan berjalan di browser Anda.

Misalkan tim pengiriman ingin memeriksa target 30 menit. Delapan waktu pengiriman dalam menit adalah `29 30 31 32 32 33 34 35`. Rata-ratanya 32 dan simpangan baku sampelnya 2. Selisihnya **2 menit**. Dengan 7 derajat kebebasan, statistik t sekitar 2.828 dan nilai p dua sisi sekitar 0.0255. Interval kepercayaan 95% dua sisi untuk rata-rata populasi sekitar 30.33 hingga 33.67 menit.

## Satu sisi atau dua sisi?

Pilih hipotesis alternatif sebelum melihat data. Gunakan uji dua sisi jika perbedaan di kedua arah penting. Jika pertanyaan awalnya apakah rata-rata melebihi 30 menit, nilai p sisi atas sekitar 0.0127. Menguji rata-rata di bawah 30 menghasilkan sekitar 0.9873. Mengubah hipotesis alternatif mengubah nilai p. Interval yang ditampilkan selalu dua sisi.

Galat baku adalah `s / √n`. Bagi rata-rata sampel dikurangi target dengan galat baku ini untuk mendapatkan t. Dengan asumsi hipotesis nol dan asumsi uji berlaku, nilai p mengukur peluang statistik yang setidaknya sama ekstrem dalam arah yang dipilih. Nilai p yang besar tidak membuktikan kesetaraan.

## Kapan menggunakan uji lain

Pengamatan harus independen. Untuk sampel kecil, periksa kemencengan yang kuat dan pencilan, dan gunakan uji ini hanya jika populasi mendekati normal. Untuk dua kelompok independen, gunakan [uji t Welch](../two-sample-t-test-calculator/). Untuk dua pengukuran pada unit yang sama, gunakan [uji t berpasangan](../paired-t-test-calculator/). Untuk memperkirakan rata-rata tanpa menguji target, gunakan [kalkulator interval kepercayaan](../confidence-interval-calculator/).
