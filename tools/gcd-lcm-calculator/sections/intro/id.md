## Cara mencari FPB dan KPK dari beberapa bilangan

Masukkan setidaknya dua bilangan bulat. Anda juga bisa menempelkan satu kolom dari spreadsheet. Spasi, koma, dan baris baru memisahkan bilangan. Jadi, tulis `1200` untuk seribu dua ratus. Kedua hasil langsung diperbarui saat Anda mengetik. Buka **Langkah perhitungan** untuk melihat bagaimana setiap bilangan baru memengaruhi hasilnya.

Pilih **Coba contoh** atau masukkan `12, 18, 24`. Faktor persekutuan terbesar (FPB) ketiga bilangan tersebut adalah **6** dan kelipatan persekutuan terkecilnya (KPK) adalah **72**. Dalam bahasa Inggris, FPB juga dikenal dengan singkatan GCD, GCF, atau HCF.

## Kapan menggunakan FPB atau KPK?

**Membagi barang secara merata.** Anda punya 12 pensil, 18 stiker, dan 24 kartu. Jika setiap kantong harus berisi barang yang sama jenis dan jumlahnya, Anda bisa mengisi paling banyak 6 kantong tanpa sisa. Setiap kantong berisi 2 pensil, 3 stiker, dan 4 kartu. FPB adalah bilangan terbesar yang dapat membagi ketiga jumlah tersebut tanpa sisa.

**Menentukan jadwal berikutnya yang bertepatan.** Tiga bus berangkat bersamaan. Bus pertama berangkat setiap 12 menit, bus kedua setiap 18 menit, dan bus ketiga setiap 24 menit. Ketiganya akan berangkat bersamaan lagi untuk pertama kalinya setelah 72 menit. Untuk bilangan bulat positif, KPK adalah kelipatan positif terkecil yang sama bagi semua bilangan tersebut. KPK dari ketiga penyebut pecahan `1/12`, `1/18`, dan `1/24` juga merupakan penyebut bersama terkecilnya. Gunakan [Kalkulator Pecahan](/id/tools/fraction-calculator/) untuk menjumlahkan dua pecahan per langkah atau menyederhanakan hasilnya.

## Cara menghitung FPB dan KPK

Algoritma Euclid mencari FPB dengan menggunakan sisa pembagian. Untuk 18 dan 12, langkah pertama menghasilkan `18 = 1 × 12 + 6`, lalu `12 = 2 × 6 + 0`. Sisa pembagian terakhir yang bukan nol adalah 6. Untuk mencari KPK, bagi salah satu bilangan dengan 6 lalu kalikan hasilnya dengan bilangan yang lain. Hasilnya `12 ÷ 6 × 18 = 36`.

Saat memasukkan bilangan berikutnya, lanjutkan kedua perhitungan secara terpisah. FPB dari 6 dan 24 tetap 6. Untuk mencari KPK dari **36** dan **24**, gunakan FPB kedua bilangan ini, yaitu 12. Jadi, `36 ÷ 12 × 24 = 72`.

## Bagaimana jika ada bilangan negatif atau nol?

Kalkulator menggunakan nilai mutlak sehingga `-12, 18` menghasilkan FPB 6 dan KPK 36. Jika ada satu saja bilangan nol, KPK menjadi nol. FPB dari 0 dan 18 adalah 18. Jika semua bilangan bernilai nol, kalkulator ini menetapkan kedua hasilnya sebagai 0. Perhitungan dengan bilangan bulat menjaga hasil tetap eksak meski angkanya besar. Semua digit ikut tersalin saat Anda menyalin hasil.
