## Kapan menggunakan uji Kruskal–Wallis

Gunakan uji peringkat ini untuk membandingkan kelompok independen berdasarkan hasil yang berurutan, seperti skor kepuasan pelanggan di tiga toko atau waktu tunggu di beberapa klinik. Uji ini cocok untuk penilaian ordinal dan pengukuran yang menceng. Setiap pengamatan harus independen. Untuk pengukuran berulang pada orang yang sama dalam tiga kondisi atau lebih, pertimbangkan uji Friedman.

Tempel satu kelompok per kolom dari lembar kerja. Hapus header dan gunakan pemisah desimal sesuai bahasa Anda. Ukuran kelompok boleh berbeda. Biarkan sel yang hilang kosong dengan tab agar nilai berikutnya tetap di kolom yang benar. Spasi memisahkan nilai tetapi tidak dapat menandai sel yang hilang. Kalkulator membutuhkan setidaknya dua pengamatan per kolom dan berjalan di browser.

## Contoh dengan skor yang sama

Muat contoh untuk membandingkan tiga kelompok yang masing-masing berisi lima skor. Kelompok pertama memiliki skor 1, 2, 2, 3, dan 4. Setelah semua 15 skor digabung, dua skor 2 menempati peringkat 2 dan 3 sehingga masing-masing mendapat peringkat 2,5. Peringkat rata-rata ketiga kelompok adalah 3,4; 8,1; dan 12,5.

Statistik yang dikoreksi untuk peringkat sama adalah H ≈ 10,5051 dengan 2 derajat kebebasan. Nilai p pendekatannya 0,00523. Pada taraf signifikansi 5%, ini merupakan bukti yang menentang hipotesis nol bahwa semua kelompok memiliki distribusi yang sama. Peringkat rata-rata yang lebih besar menunjukkan kecenderungan nilai yang lebih tinggi.

## Cara menafsirkan H dan nilai p

H mengukur selisih peringkat rata-rata setiap kelompok dari peringkat rata-rata keseluruhan, dengan bobot berdasarkan ukuran kelompok. Kalkulator mengoreksi nilai yang sama dan menggunakan ekor atas distribusi chi-kuadrat dengan derajat kebebasan satu kurang dari jumlah kelompok. Jika semua nilai sama, tidak ada variasi peringkat untuk diuji.

- Pendekatan dapat tidak andal jika ada kelompok dengan kurang dari lima pengamatan atau banyak nilai yang sama. Pertimbangkan uji permutasi untuk sampel kecil.
- Nilai p yang rendah tidak menunjukkan pasangan mana yang berbeda. Untuk perbandingan lanjutan, pertimbangkan uji Dunn dengan penyesuaian pengujian berganda seperti metode Holm.
- Perbedaan peringkat dapat mencerminkan perbedaan sebaran atau bentuk distribusi. Tafsirkan sebagai pergeseran median hanya jika bentuk dan sebaran distribusinya serupa. Nilai p yang besar tidak membuktikan kesamaan.

Untuk dua kelompok independen, [uji Mann–Whitney U](../mann-whitney-u-test-calculator/) menawarkan perbandingan dua kelompok. Untuk membandingkan rata-rata dengan asumsi normalitas dan varians sama yang lazim, gunakan [ANOVA satu arah](../one-way-anova-calculator/).
