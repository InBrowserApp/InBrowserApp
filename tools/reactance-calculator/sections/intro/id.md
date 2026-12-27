## Cara menghitung reaktansi kapasitif dan induktif

Pilih **Kapasitor** atau **Induktor**, pilih besaran yang ingin dicari, lalu masukkan dua nilai yang diketahui. Pada sinyal sinusoidal, reaktansi menggambarkan hambatan komponen terhadap arus bolak-balik melalui penyimpanan dan pengembalian energi. Besarnya diukur dalam ohm (Ω).

- **Kapasitor** — `X_C = 1 / (2πfC)`. Kapasitor 100 nF pada 1 kHz memiliki reaktansi sekitar 1.591,55 Ω. Pada 10 kHz nilainya hanya 159,15 Ω. Gunakan [kalkulator kode kapasitor](../capacitor-code-calculator/) untuk membaca penanda seperti 104.
- **Induktor** — `X_L = 2πfL`. Induktor 10 mH pada 1 kHz memiliki reaktansi sekitar 62,83 Ω. Pada 10 kHz nilainya naik menjadi 628,32 Ω.

Rumus menggunakan frekuensi `f` dalam hertz, kapasitansi `C` dalam farad, dan induktansi `L` dalam henry. Periksa satuan di samping setiap nilai. Satu mikrofarad (µF) adalah 1.000 nanofarad (nF).

## Mencari nilai komponen atau frekuensi

Contohnya, untuk mendapatkan reaktansi kapasitif 100 Ω pada 1 kHz, pilih **Kapasitansi** dan masukkan kedua nilai tersebut. Kapasitansi yang diperlukan sekitar 1,592 µF. Induktor dengan besar reaktansi yang sama pada frekuensi tersebut memerlukan sekitar 15,92 mH.

Untuk mencari frekuensi, gunakan `f = 1 / (2πCX_C)` untuk kapasitor atau `f = X_L / (2πL)` untuk induktor.

## Mengapa impedansi kapasitor bertanda minus?

Kalkulator menggunakan besar reaktansi yang positif. Dalam konvensi fasor yang umum, impedansi kapasitor adalah `Z = −jX_C` dan impedansi induktor adalah `Z = +jX_L`. Satuan imajiner `j` menggambarkan pergeseran fase seperempat siklus. Dalam rangkaian seri, reaktansi yang berlawanan ini dapat saling meniadakan. Pelajari resonansi dengan [kalkulator diagram Bode RC dan RLC](../rc-rlc-bode-plot/).

Pada keadaan tunak DC, kapasitor ideal bertindak sebagai rangkaian terbuka dan induktor ideal sebagai hubung singkat. Gunakan frekuensi positif di sini. Komponen nyata memiliki resistansi dan efek parasitik, terutama di dekat resonansi dirinya. Periksa kurva impedansi pabrikan saat memilih komponen fisik.
