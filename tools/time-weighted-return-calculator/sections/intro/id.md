## Cara menghitung imbal hasil tertimbang waktu

Imbal hasil tertimbang waktu (TWR atau TWRR) mengukur kinerja portofolio dengan memisahkan pengaruh setoran dan penarikan. Bagi masa investasi menjadi beberapa periode setiap kali ada arus kas eksternal. Untuk tiap periode, bagi nilai portofolio tepat sebelum arus kas dengan nilai awal periode. Kalikan semua faktor pertumbuhan tersebut, lalu kurangi hasilnya dengan 1. Cara ini disebut perangkaian geometris.

Masukkan saldo awal secara terpisah. Tempel dua kolom secara kronologis tanpa judul kolom atau pemisah ribuan. Kolom pertama berisi nilai portofolio **tepat sebelum** penyetoran atau penarikan. Di kolom kedua, tulis setoran sebagai angka positif dan penarikan sebagai angka negatif. Setoran menambah nilai awal periode berikutnya, sedangkan penarikan menguranginya. Sertakan nilai akhir dengan arus kas 0 jika tidak ada dana masuk atau keluar di akhir periode.

## Contoh setoran dan penarikan

Mulai dengan **1.000** dalam satu mata uang dan masukkan baris berikut.

```text
1100 900
1900 -400
1650 0
```

- Nilai portofolio naik menjadi 1.100 dengan imbal hasil 10%. Setoran 900 membuat saldo menjadi 2.000.
- Nilai portofolio turun menjadi 1.900 dengan imbal hasil −5%. Setelah penarikan 400, tersisa 1.500.
- Nilai akhir mencapai 1.650 dengan imbal hasil 10% pada periode terakhir.

Imbal hasil kumulatifnya adalah `1,10 × 0,95 × 1,10 − 1 = 14,95%`. Keuntungan investasi dalam satuan mata uang adalah `1650 − 1000 − (900 − 400) = 150`. Kalkulator mengalikan semua faktor sebelum pembulatan.

## Imbal hasil mana yang sebaiknya dibandingkan?

Bandingkan TWR dengan tolok ukur untuk rentang tanggal yang sama. Gunakan cara yang sama untuk memperhitungkan biaya dan dividen. Dividen yang diinvestasikan kembali dan transaksi jual beli dalam rekening merupakan transaksi internal. Catat pembagian hasil yang dibayarkan ke luar rekening sebagai penarikan dan sertakan jumlahnya dalam nilai portofolio tepat sebelum pembayaran.

Hasil ini mencakup seluruh periode tanpa disetahunkan. Jika Anda hanya memiliki tanggal dan jumlah arus kas serta nilai akhir, gunakan [kalkulator XIRR](/id/tools/xirr-calculator/) untuk menghitung imbal hasil tertimbang uang yang disetahunkan. Laporan bulanan saja tidak cukup untuk menghitung TWR secara tepat jika ada arus kas di antara dua penilaian. Jika tidak ada arus kas eksternal, gunakan [kalkulator CAGR](/id/tools/cagr-calculator/) untuk menghitung tingkat pertumbuhan tahunan majemuk antara dua nilai.
