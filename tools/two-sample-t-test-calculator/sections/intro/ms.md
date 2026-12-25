## Bila menggunakan ujian t dua sampel?

Gunakan ujian t Welch untuk membandingkan min dua kumpulan bebas walaupun saiz atau variansnya berbeza. Contohnya, bandingkan markah peperiksaan dua kumpulan pelajar. Jika pelajar sama mengambil kedua-dua ujian, gunakan ujian berpasangan. Pemerhatian dalam setiap kumpulan juga mesti bebas. Bagi sampel kecil, cari taburan hampir normal tanpa nilai terpencil yang ketara.

Masukkan saiz, min dan **sisihan piawai sampel** setiap kumpulan menggunakan `n − 1`. Jika markah individu tersedia, kira ringkasan secara berasingan dengan [kalkulator sisihan piawai](../standard-deviation-percentile-calculator/). Kedua-dua sisihan sampel mesti positif di sini.

## Membaca nilai p dan selang keyakinan

Katakan 30 pelajar dalam A memperoleh purata 85 mata dengan sisihan piawai 10. Dalam B, 25 pelajar memperoleh purata 79 dengan sisihan piawai 12. Beza diperhatikan ialah **6 mata**. Selang keyakinan 95% bagi beza min populasi ialah kira-kira −0.07 hingga 12.07 mata.

Ralat piawai ialah `SE = √(10²/30 + 12²/25)`. Membahagi 6 dengan ralat ini memberikan `t ≈ 1.99`. Formula Welch memberikan kira-kira 46.83 darjah kebebasan. Dengan min populasi sama dan andaian ujian dipenuhi, kebarangkalian melihat statistik t sekurang-kurangnya seekstrem ini dalam mana-mana arah ialah kira-kira **5.25%**.

Pada aras keertian 5%, hasil ini tidak mencukupi untuk menolak kesamaan min. Selang merangkumi sifar dan juga membenarkan kelebihan besar bagi A. Ujian tidak membuktikan kesetaraan. Untuk menganggar satu min populasi, gunakan [kalkulator selang keyakinan](../confidence-interval-calculator/).
