## Kira kadar pulangan dalaman

Masukkan pelaburan awal sebagai amaun positif. Kalkulator menganggapnya sebagai aliran keluar pada masa sifar. Tampal aliran tunai bersih selepas itu mengikut urutan, satu amaun setiap baris, menggunakan mata wang yang sama. Gunakan tanda tolak untuk perbelanjaan tambahan dan masukkan `0` bagi tempoh tanpa bayaran. Memadam sifar mengalihkan bayaran kemudian ke masa lebih awal dan mengubah pulangan.

Setiap baris mewakili akhir tempoh yang sama panjang. Bayaran tahunan menghasilkan IRR tahunan dan bayaran bulanan menghasilkan IRR bulanan. Untuk menukarkan kadar bulanan kepada tahunan, gunakan `(1 + r)^12 − 1`, dengan r ialah kadar bulanan dalam perpuluhan. Bagi tarikh tidak tetap, gunakan fungsi XIRR dalam hamparan.

## Formula IRR dan contoh

IRR ialah kadar diskaun yang menjadikan nilai kini bersih sifar. Bagi pelaburan 1,000 diikuti penerimaan tahunan 300, 400 dan 528, IRR tahunan ialah **10%**.

`−1000 + 300 / 1.1 + 400 / 1.1² + 528 / 1.1³ = 0`

Jumlah penerimaan ialah 1,228, memberikan untung sebelum diskaun sebanyak 228. Dalam Excel, letakkan `-1000`, `300`, `400` dan `528` dalam sel A1 hingga A4 dan gunakan `=IRR(A1:A4)`. Hasil negatif mungkin berlaku. Melabur 1,000 dan menerima hanya 900 setahun kemudian memberikan −10%.

## Bilakah IRR tunggal wujud?

Kalkulator ini menerima satu perubahan tanda, daripada aliran keluar kepada aliran masuk, dengan mengabaikan sifar. Perubahan seterusnya boleh menghasilkan lebih daripada satu IRR. Contohnya, aliran tunai `-100, 230, -132` mempunyai dua kadar, 10% dan 20%. Gunakan [Kalkulator NPV](/ms/tools/npv-calculator/) untuk membandingkan projek pada kadar diskaun pilihan, terutamanya apabila saiznya berbeza.

Jika anda hanya mempunyai nilai awal dan akhir tanpa bayaran perantaraan, cuba [Kalkulator CAGR](/ms/tools/cagr-calculator/).
