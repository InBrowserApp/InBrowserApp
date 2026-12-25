## Kapan memakai uji t dua sampel?

Gunakan uji t Welch untuk membandingkan rata-rata dua grup independen, meskipun ukuran atau variansnya berbeda. Misalnya, bandingkan nilai ujian dua kelompok siswa. Jika siswa yang sama mengikuti kedua tes, gunakan uji berpasangan. Pengamatan dalam setiap grup juga harus independen. Untuk sampel kecil, cari distribusi yang mendekati normal tanpa pencilan ekstrem.

Masukkan ukuran, rata-rata, dan **simpangan baku sampel** setiap grup menggunakan `n − 1`. Jika nilai individual tersedia, hitung ringkasan masing-masing dengan [kalkulator simpangan baku](../standard-deviation-percentile-calculator/). Kedua simpangan sampel harus positif di sini.

## Membaca nilai p dan selang kepercayaan

Misalkan 30 siswa di A rata-rata mendapat 85 poin dengan simpangan baku 10. Di B, 25 siswa rata-rata mendapat 79 dengan simpangan baku 12. Selisih teramati **6 poin**. Selang kepercayaan 95% untuk selisih rata-rata populasi sekitar −0,07 hingga 12,07 poin.

Galat bakunya `SE = √(10²/30 + 12²/25)`. Membagi 6 dengan galat ini menghasilkan `t ≈ 1,99`. Rumus Welch memberi sekitar 46,83 derajat kebebasan. Dengan rata-rata populasi sama dan asumsi uji terpenuhi, probabilitas melihat statistik t setidaknya seekstrem ini pada salah satu arah sekitar **5,25%**.

Pada taraf signifikansi 5%, hasil ini belum cukup untuk menolak kesamaan rata-rata. Selang mencakup nol dan juga memungkinkan keunggulan besar bagi A. Uji ini tidak membuktikan kesetaraan. Untuk memperkirakan satu rata-rata populasi, gunakan [kalkulator selang kepercayaan](../confidence-interval-calculator/).
