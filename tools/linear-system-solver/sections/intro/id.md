## Cara memasukkan sistem persamaan linear

Pilih 2 × 2 untuk dua persamaan dengan variabel x dan y (SPLDV), atau 3 × 3 untuk tiga persamaan dengan variabel x, y, dan z (SPLTV). Pindahkan semua suku yang memuat variabel ke ruas kiri dan konstanta ke ruas kanan. Masukkan koefisien dengan urutan yang sama di setiap baris. Untuk `x − 2y = 5`, masukkan `1`, `-2`, dan `5`. Jika suatu variabel tidak muncul, isi koefisiennya dengan 0. Gunakan pecahan seperti `1/3` untuk menghindari pembulatan.

Misalkan sebuah toko menjual tujuh tiket. Harga tiket anak 2 dan harga tiket dewasa 3. Total penjualan 18. Jika x menyatakan jumlah tiket anak dan y jumlah tiket dewasa, persamaannya adalah `x + y = 7` dan `2x + 3y = 18`. Solusinya adalah tiga tiket anak dan empat tiket dewasa. Substitusikan kedua nilai untuk memeriksa jumlah tiket `3 + 4 = 7` dan hasil penjualan `2 × 3 + 3 × 4 = 18`.

## Mengikuti langkah eliminasi

Setiap baris matriks diperbesar mewakili satu persamaan. Kolom terakhir berisi nilai ruas kanan. Dalam eliminasi Gauss–Jordan, kita dapat menukar dua baris, membagi satu baris dengan bilangan selain nol, atau menambahkan kelipatan satu baris ke baris lain. Setiap operasi mempertahankan himpunan solusi.

Pada contoh tiket, `R2 ← R2 − 2 × R1` berarti mengurangi baris kedua dengan dua kali baris pertama. Hasilnya `y = 4`. Kurangi 7 dengan nilai tersebut untuk memperoleh `x = 3`.

## Berapa banyak solusinya?

- **Solusi tunggal** berarti setiap variabel memiliki satu nilai pasti.
- **Tidak ada solusi** jika suatu baris menghasilkan kontradiksi seperti `0 = 3`.
- **Tak hingga banyak solusi** berarti ada setidaknya satu variabel bebas dan tidak ada kontradiksi. Pada `x + y = 7` dan `2x + 2y = 14`, pilih sembarang bilangan real t sebagai nilai y. Maka `x = 7 − t`.
