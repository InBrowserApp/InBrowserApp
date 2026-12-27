## Cara menghitung risiko relatif dari tabel 2×2

Bandingkan dua kelompok independen yang diamati selama periode yang sama. Masukkan jumlah kejadian di kolom pertama dan jumlah tanpa kejadian di kolom kedua. Hitung setiap pengamatan sekali saja. Kelompok B adalah acuan. Anda dapat menempel dua baris dari lembar kerja tanpa label atau total. Perhitungan berlangsung di browser Anda.

Misalnya, 20 dari 100 pesanan dari gudang A tiba terlambat, dibandingkan 10 dari 100 pesanan dari gudang B. Muat contoh atau tempel jumlah berikut.

```text
20 80
10 90
```

Risiko keterlambatan adalah 20% di A dan 10% di B. Risiko relatifnya 2, sehingga keterlambatan dua kali lebih mungkin terjadi di A. Selisih absolutnya 10 poin persentase. Jika baris ditukar, rasio risiko menjadi 0,5 dan selisihnya −10 poin persentase.

## Rasio risiko dan rasio odds

Risiko adalah jumlah kejadian dibagi total kelompok. Odds adalah jumlah kejadian dibagi jumlah tanpa kejadian. Dalam contoh, rasio odds adalah `(20/80)/(10/90) = 2.25`. Odds lebih tinggi 125%, sedangkan risiko lebih tinggi 100%. Kedua rasio dapat sangat berbeda jika hasil sering terjadi.

Jika pengamatan dipilih berdasarkan hasil, seperti dalam studi kasus-kontrol, proporsi per baris umumnya tidak dapat memperkirakan risiko populasi. Gunakan rasio odds untuk desain tersebut. Untuk pengamatan berpasangan pada subjek yang sama, pertimbangkan [uji McNemar](../mcnemar-test-calculator/).

## Membaca interval kepercayaan 95%

Kalkulator menggunakan metode log Katz untuk risiko relatif dan metode log Woolf untuk rasio odds sampel. Setiap interval dihitung pada skala log lalu ditransformasikan kembali. Pada contoh, interval perkiraannya 0,987 hingga 4,05 untuk RR dan 0,994 hingga 5,09 untuk OR. Keduanya mencakup 1, sehingga data masih sesuai dengan tidak adanya perbedaan meskipun estimasi titiknya berbeda.

Sel bernilai nol membuat kedua interval tidak ditampilkan. Kalkulator mempertahankan jumlah asli tanpa menambahkan 0,5. Untuk sampel independen kecil, [uji eksak Fisher](../fishers-exact-test-calculator/) memberikan uji asosiasi yang eksak. Untuk memperkirakan satu tingkat kejadian, gunakan [kalkulator interval kepercayaan](../confidence-interval-calculator/).
