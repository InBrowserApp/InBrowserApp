## Cara mengira risiko relatif daripada jadual 2×2

Bandingkan dua kumpulan bebas yang diperhatikan dalam tempoh yang sama. Masukkan bilangan kejadian dalam lajur pertama dan bilangan tanpa kejadian dalam lajur kedua. Kira setiap pemerhatian sekali sahaja. Kumpulan B ialah rujukan. Anda boleh menampal dua baris daripada hamparan tanpa label atau jumlah. Pengiraan dilakukan dalam pelayar anda.

Contohnya, 20 daripada 100 pesanan dari gudang A tiba lewat, berbanding 10 daripada 100 pesanan dari gudang B. Muatkan contoh atau tampal bilangan ini.

```text
20 80
10 90
```

Risiko penghantaran lewat ialah 20% bagi A dan 10% bagi B. Risiko relatif ialah 2, jadi penghantaran lewat dua kali lebih mungkin berlaku di A. Perbezaan mutlak ialah 10 mata peratusan. Jika baris ditukar, nisbah risiko menjadi 0.5 dan perbezaan menjadi −10 mata peratusan.

## Nisbah risiko dan nisbah odds

Risiko ialah bilangan kejadian dibahagi jumlah kumpulan. Odds ialah bilangan kejadian dibahagi bilangan tanpa kejadian. Dalam contoh, nisbah odds ialah `(20/80)/(10/90) = 2.25`. Odds lebih tinggi sebanyak 125%, manakala risiko lebih tinggi sebanyak 100%. Kedua-dua nisbah boleh berbeza dengan ketara apabila hasil kerap berlaku.

Jika pemerhatian dipilih berdasarkan hasil, seperti dalam kajian kes-kawalan, perkadaran baris biasanya tidak dapat menganggarkan risiko populasi. Gunakan nisbah odds untuk reka bentuk ini. Bagi pemerhatian berpasangan pada subjek yang sama, pertimbangkan [ujian McNemar](../mcnemar-test-calculator/).

## Membaca selang keyakinan 95%

Kalkulator menggunakan kaedah log Katz untuk risiko relatif dan kaedah log Woolf untuk nisbah odds sampel. Setiap selang dikira pada skala log dan ditukar kembali. Dalam contoh, selang anggaran ialah 0.987 hingga 4.05 untuk RR dan 0.994 hingga 5.09 untuk OR. Kedua-duanya merangkumi 1, jadi data masih selaras dengan tiada perbezaan walaupun anggaran titik berbeza.

Sel bernilai sifar menyebabkan kedua-dua selang tidak dipaparkan. Kalkulator mengekalkan bilangan asal tanpa menambah 0.5. Bagi sampel bebas yang kecil, [ujian tepat Fisher](../fishers-exact-test-calculator/) menyediakan ujian perkaitan yang tepat. Untuk menganggarkan satu kadar kejadian, gunakan [kalkulator selang keyakinan](../confidence-interval-calculator/).
