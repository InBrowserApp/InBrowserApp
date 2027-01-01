## Cara mengira pulangan berwajaran masa

Pulangan berwajaran masa (TWR atau TWRR) mengukur prestasi portfolio dengan mengasingkan kesan deposit dan pengeluaran. Bahagikan tempoh pelaburan kepada beberapa tempoh kecil berdasarkan setiap aliran tunai luaran. Bagi setiap tempoh, bahagikan nilai portfolio sejurus sebelum aliran tunai dengan nilai pada awal tempoh. Darabkan semua faktor pertumbuhan itu, kemudian tolak 1 daripada hasil darab. Kaedah ini dikenali sebagai perantaian geometri.

Masukkan baki awal secara berasingan. Tampal dua lajur mengikut urutan masa tanpa tajuk lajur atau pemisah ribu. Lajur pertama mengandungi nilai portfolio **sejurus sebelum** wang dimasukkan atau dikeluarkan. Dalam lajur kedua, masukkan deposit sebagai amaun positif dan pengeluaran sebagai amaun negatif. Deposit menambah nilai awal tempoh seterusnya manakala pengeluaran mengurangkannya. Sertakan penilaian akhir dengan aliran tunai 0 jika tiada wang masuk atau keluar pada akhir tempoh.

## Contoh deposit dan pengeluaran

Mulakan dengan **1,000** dalam satu mata wang dan masukkan baris berikut.

```text
1100 900
1900 -400
1650 0
```

- Nilai portfolio meningkat kepada 1,100 dengan pulangan 10%. Deposit sebanyak 900 menjadikan baki 2,000.
- Nilai portfolio turun kepada 1,900 dengan pulangan −5%. Selepas pengeluaran sebanyak 400, bakinya ialah 1,500.
- Nilai akhir ialah 1,650 dengan pulangan 10% bagi tempoh terakhir.

Pulangan terkumpul ialah `1.10 × 0.95 × 1.10 − 1 = 14.95%`. Keuntungan pelaburan dalam unit mata wang ialah `1650 − 1000 − (900 − 400) = 150`. Kalkulator mendarabkan semua faktor sebelum membuat pembundaran.

## Pulangan manakah yang patut dibandingkan?

Bandingkan TWR dengan penanda aras bagi julat tarikh yang sama. Gunakan kaedah yang sama untuk mengambil kira fi dan dividen. Dividen yang dilaburkan semula dan urus niaga dalam akaun ialah transaksi dalaman. Catat agihan yang dibayar keluar daripada akaun sebagai pengeluaran dan sertakan amaun itu dalam nilai portfolio sejurus sebelum pembayaran.

Hasil ini meliputi keseluruhan tempoh tanpa ditukar kepada kadar tahunan. Jika anda hanya mempunyai tarikh dan amaun aliran tunai serta nilai akhir, gunakan [kalkulator XIRR](/ms/tools/xirr-calculator/) untuk mengira pulangan berwajaran wang pada kadar tahunan. Penyata bulanan sahaja tidak mencukupi untuk mengira TWR dengan tepat jika berlaku aliran tunai antara dua penilaian. Jika tiada aliran tunai luaran, gunakan [kalkulator CAGR](/ms/tools/cagr-calculator/) untuk mengira kadar pertumbuhan tahunan terkompaun antara dua nilai.
