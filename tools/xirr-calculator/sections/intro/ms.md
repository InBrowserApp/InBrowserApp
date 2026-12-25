## Cara mengira XIRR berdasarkan tarikh pelaburan

XIRR mengukur kadar pulangan tahunan dengan mengambil kira amaun dan tarikh setiap aliran tunai. Wang yang dilaburkan pada bulan Julai mempunyai masa yang lebih singkat untuk menjana pulangan berbanding wang yang dilaburkan pada bulan Januari.

Tampal dua lajur daripada hamparan tanpa pengepala. Masukkan tarikh dahulu, diikuti amaun dalam mata wang yang sama. Gunakan tanda negatif untuk pembelian dan fi. Masukkan pengeluaran dan agihan sebagai amaun positif. Bagi pelaburan yang masih dipegang, tambahkan nilai pasaran sebagai amaun positif pada tarikh penilaian. Abaikan dividen yang dilaburkan semula tanpa keluar daripada akaun.

## Contoh dengan pelaburan tambahan

```text
2025-01-01 -1000
2025-07-01 -500
2026-01-01 1650
```

Anda melabur sebanyak 1,500 dan nilai akhirnya ialah 1,650. Keuntungan 150 bersamaan 10% daripada jumlah pelaburan. XIRR ialah kira-kira **12.0487%** kerana amaun kedua dilaburkan selama 184 hari sahaja. Untuk menyemak dalam Excel atau Google Sheets, masukkan tarikh dalam A1:A3 dan amaun dalam B1:B3, kemudian gunakan `=XIRR(B1:B3,A1:A3)`.

## Kesan tarikh terhadap hasil pengiraan

XIRR mencari kadar tahunan `r` yang menjadikan jumlah `amount / (1 + r)^(days / 365)` bagi semua urus niaga sama dengan sifar. Nilai amount ialah amaun berserta tandanya, manakala days ialah bilangan hari sejak aliran tunai pertama. Tarikh 29 Februari turut dikira tetapi pembahaginya kekal 365. Tempoh pegangan yang singkat boleh menghasilkan kadar pulangan tahunan yang sangat tinggi.

Baris disusun mengikut tarikh. Jumlah dikira berdasarkan setiap urus niaga, manakala kadar pulangan dan bilangan hari menggunakan aliran tunai bersih harian yang bukan sifar. Kalkulator ini menerima pelaburan bersih yang diikuti oleh penerimaan bersih. Jika tanda berubah berulang kali, pengiraan mungkin menghasilkan beberapa kadar atau tiada penyelesaian.

Gunakan [Kalkulator IRR](/tools/irr-calculator/) jika selang masa antara aliran tunai adalah sama. Jika anda hanya tahu nilai awal dan akhir, cuba [Kalkulator CAGR](/tools/cagr-calculator/). Semua pengiraan dilakukan dalam pelayar anda.
