## Cara menghitung nilai harapan dari distribusi peluang

Masukkan satu nilai yang mungkin terjadi beserta peluangnya di setiap baris. Anda bisa menempelkan dua kolom dari spreadsheet tanpa judul kolom atau pemisah ribuan. Gunakan tanda minus untuk kerugian. Peluang `1/4` juga bisa ditulis sebagai `0,25` atau `25%`. Saat memasukkan persentase, sertakan tanda %.

Nilai harapan atau ekspektasi **E(X) = Σ x · P(x)** adalah rata-rata jangka panjang. Kalikan setiap nilai dengan peluangnya, lalu jumlahkan semua hasil perkalian. Setiap percobaan hanya menghasilkan satu nilai. Nilai harapan belum tentu muncul dalam satu percobaan.

## Contoh mencari satu peluang yang belum diketahui

Sebuah warung rugi 20 saat sepi, untung 10 pada hari biasa, dan untung 60 saat ramai. Masukkan tiga baris berikut dengan tanda `?` untuk peluang warung ramai.

```text
-20 25%
10 1/2
60 ?
```

Jumlah peluang yang diketahui adalah 0,75. Jadi, peluang warung ramai adalah **0,25**. Kontribusi ketiga hasil tersebut adalah −5, 5, dan 15. Nilai harapan laba harian adalah **15**, meskipun warung itu tidak pernah memperoleh laba tepat 15 dalam sehari.

## Apa arti varians dan simpangan baku?

Varians adalah rata-rata kuadrat selisih tiap nilai dari E(X), dengan peluang masing-masing sebagai bobot. Pada contoh ini, **Var(X) = 825**. Akar kuadrat varians menghasilkan simpangan baku sekitar **28,72** dalam satuan yang sama dengan laba. Dua pilihan dengan nilai harapan yang sama bisa memiliki sebaran hasil yang sangat berbeda.

Kalkulator memeriksa jumlah peluang dengan pecahan eksak sebelum membulatkan hasil untuk ditampilkan. Jika tiga hasil memiliki peluang yang sama, masukkan `1/3` tiga kali. Tiga nilai `0,333` hanya berjumlah 0,999. Jika data Anda berupa bobot relatif atau frekuensi, gunakan [kalkulator rata-rata tertimbang](../weighted-average-calculator/). Untuk mencari peluang dari distribusi normal, binomial, atau Poisson, gunakan [kalkulator distribusi probabilitas](../probability-distribution-calculator/).
