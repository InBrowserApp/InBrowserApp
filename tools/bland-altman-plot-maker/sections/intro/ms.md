## Bagaimanakah cara membaca plot Bland–Altman?

Gunakan dua kaedah untuk mengukur kuantiti yang sama dalam unit yang sama. Tampal satu pasangan setiap baris dengan bacaan kaedah A dahulu. Setiap pasangan mesti bebas daripada pasangan lain. Paksi mengufuk menunjukkan min setiap pasangan. Paksi mencancang menunjukkan beza dengan tanda positif atau negatif. Jika `A − B` positif, bacaan A lebih tinggi.

Pasangan pertama dalam contoh ialah 21 dan 20. Titiknya terletak pada min 20.5 dan beza 1. Apabila anda memilih `B − A`, beza menjadi −1 dan min kekal sama. Fail CSV menyimpan nombor baris input asal supaya anda boleh menyemak bacaan bagi setiap titik.

## Bagaimanakah had persetujuan 95% dikira?

Bias ialah min semua beza. Kira varians sampel bagi beza dengan `n − 1` sebagai penyebut, kemudian ambil punca kuasa duanya untuk mendapatkan sisihan piawai sampel. Tolak 1.96 kali sisihan piawai itu daripada bias untuk mendapatkan had bawah. Tambah nilai yang sama kepada bias untuk mendapatkan had atas.

Bagi 10 pasangan dalam contoh, bias ialah 1 dan sisihan piawai ialah 2. Had bawah ialah −2.92 dan had atas ialah 4.92. Beza pasangan terakhir ialah 6, melebihi had atas. Semak bacaan asal dan cara pengukuran sebelum memutuskan sama ada sesuatu pasangan patut dikecualikan.

## Bolehkah kedua-dua kaedah saling menggantikan?

Walaupun korelasi antara bacaan tinggi, bacaan satu kaedah mungkin sentiasa melebihi bacaan satu lagi dengan beza yang tetap. Sebelum melihat graf, tentukan julat beza yang boleh diterima untuk tujuan anda. Bandingkan julat itu dengan kedua-dua had. Bias yang kecil boleh menyembunyikan beza yang besar bagi pasangan tertentu.

Jika taburan beza menghampiri taburan normal serta min dan serakannya stabil di seluruh julat pengukuran, kira-kira 95% beza individu dianggarkan berada antara kedua-dua had ini. Had persetujuan berbeza daripada selang keyakinan bagi bias. Anggaran daripada sampel kecil mungkin kurang jitu. Pola titik yang condong atau melebar seperti kipas memerlukan penelitian lanjut. Pengukuran berulang pada objek yang sama memerlukan analisis yang mengambil kira kebergantungan antara bacaan.
