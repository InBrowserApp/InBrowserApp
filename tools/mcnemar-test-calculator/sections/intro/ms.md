## Bila menggunakan ujian McNemar

Gunakan ujian ini apabila setiap orang atau item mempunyai dua hasil ya/tidak. Contohnya, bandingkan jawapan kepada soalan yang sama sebelum dan selepas bengkel. Pasangan mesti saling bebas dan hanya pasangan lengkap disertakan. Jumlah berasingan pada kedua-dua masa tidak menunjukkan berapa ramai yang mengubah jawapan.

Anda juga boleh membandingkan dua pengelas pada set ujian yang sama. Gunakan model pertama untuk baris dan model kedua untuk lajur. Kira ramalan betul sebagai Ya dan kesilapan sebagai Tidak. [Matriks kekeliruan](../confusion-matrix-calculator/) setiap model sahaja tidak menunjukkan sama ada kedua-duanya tersilap pada kes yang sama.

## Cara memasukkan jadual berpasangan

Tampal dua baris berikut ke dalam mana-mana sel atau muat contoh. Baris pertama mengandungi orang yang menjawab Ya sebelum, dan lajur pertama mengandungi orang yang menjawab Ya selepas.

```text
18  2
12  18
```

Daripada 50 orang, 18 menjawab Ya pada kedua-dua masa dan 18 menjawab Tidak pada kedua-dua masa. Dua berubah daripada Ya kepada Tidak, manakala 12 berubah daripada Tidak kepada Ya. Peratusan yang menjawab Ya meningkat daripada 40% kepada 60%, iaitu kenaikan 20 mata peratusan.

## Cara nilai p tepat dikira

Biarkan `b` mengira Ya kepada Tidak dan `c` mengira Tidak kepada Ya. Di bawah hipotesis nol bahawa perkadaran marginal adalah sama, kedua-dua arah sama mungkin dalam kalangan pasangan yang berubah. Dengan `X ~ Binomial(b + c, 0.5)`, nilai p dua hala ialah `min(1, 2 × P(X ≤ min(b, c)))`.

Di sini 14 pasangan berubah dan bilangan yang lebih kecil ialah 2, menghasilkan `p ≈ 0.01294`. Ini ialah bukti yang menentang perkadaran sama, tetapi tidak membuktikan bengkel menyebabkan perubahan. Apabila tiada perubahan, kalkulator memaparkan peratusan dan membiarkan nilai p kosong.

Ujian tepat boleh digunakan walaupun terdapat sedikit pasangan tidak sepadan. Perisian yang menggunakan penghampiran khi kuasa dua, dengan atau tanpa pembetulan keselanjaran, mungkin memberikan hasil berbeza. Untuk hasil binari bagi dua kumpulan bebas, gunakan [ujian tepat Fisher](../fishers-exact-test-calculator/). Untuk ukuran numerik berpasangan, pertimbangkan [ujian t berpasangan](../paired-t-test-calculator/).
