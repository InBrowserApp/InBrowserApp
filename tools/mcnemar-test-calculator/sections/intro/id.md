## Kapan menggunakan uji McNemar

Gunakan uji ini saat setiap orang atau objek memiliki dua hasil ya/tidak. Misalnya, bandingkan jawaban atas pertanyaan yang sama sebelum dan sesudah lokakarya. Pasangan harus saling independen dan hanya pasangan lengkap yang disertakan. Total terpisah untuk kedua waktu tidak menunjukkan berapa orang yang mengubah jawabannya.

Anda juga dapat membandingkan dua pengklasifikasi pada set uji yang sama. Gunakan model pertama untuk baris dan model kedua untuk kolom. Hitung prediksi benar sebagai Ya dan kesalahan sebagai Tidak. [Matriks konfusi](../confusion-matrix-calculator/) masing-masing model saja tidak menunjukkan apakah keduanya salah pada kasus yang sama.

## Cara memasukkan tabel berpasangan

Tempel dua baris berikut ke sel mana pun atau muat contoh. Baris pertama berisi orang yang menjawab Ya sebelum, dan kolom pertama berisi orang yang menjawab Ya sesudah.

```text
18  2
12  18
```

Dari 50 orang, 18 menjawab Ya pada kedua waktu dan 18 menjawab Tidak pada kedua waktu. Dua berubah dari Ya ke Tidak, sedangkan 12 berubah dari Tidak ke Ya. Persentase yang menjawab Ya naik dari 40% ke 60%, atau naik 20 poin persentase.

## Cara menghitung nilai p eksak

Misalkan `b` adalah jumlah Ya ke Tidak dan `c` jumlah Tidak ke Ya. Di bawah hipotesis nol bahwa proporsi marginal sama, kedua arah sama mungkin di antara pasangan yang berubah. Dengan `X ~ Binomial(b + c, 0.5)`, nilai p dua sisi adalah `min(1, 2 × P(X ≤ min(b, c)))`.

Di sini 14 pasangan berubah dan jumlah yang lebih kecil adalah 2, sehingga `p ≈ 0.01294`. Ini merupakan bukti yang menentang proporsi yang sama, tetapi tidak membuktikan bahwa lokakarya menyebabkan perubahan. Jika tidak ada yang berubah, kalkulator menampilkan persentase dan membiarkan nilai p kosong.

Uji eksak tetap dapat digunakan dengan sedikit pasangan tidak sesuai. Perangkat lunak yang menggunakan pendekatan chi-kuadrat, dengan atau tanpa koreksi kontinuitas, dapat memberikan hasil berbeda. Untuk hasil biner dari dua kelompok independen, gunakan [uji eksak Fisher](../fishers-exact-test-calculator/). Untuk pengukuran numerik berpasangan, pertimbangkan [uji t berpasangan](../paired-t-test-calculator/).
