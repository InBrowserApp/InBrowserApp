## Cara mengira reaktans kapasitif dan induktif

Pilih **Kapasitor** atau **Induktor**, pilih kuantiti yang hendak dicari dan masukkan dua nilai yang diketahui. Untuk isyarat sinus, reaktans menerangkan tentangan komponen terhadap arus ulang-alik melalui penyimpanan dan pemulangan tenaga. Magnitudnya diukur dalam ohm (Ω).

- **Kapasitor** — `X_C = 1 / (2πfC)`. Kapasitor 100 nF pada 1 kHz mempunyai reaktans kira-kira 1,591.55 Ω. Pada 10 kHz nilainya hanya 159.15 Ω. Gunakan [kalkulator kod kapasitor](../capacitor-code-calculator/) untuk membaca tanda seperti 104.
- **Induktor** — `X_L = 2πfL`. Induktor 10 mH pada 1 kHz mempunyai reaktans kira-kira 62.83 Ω. Pada 10 kHz nilainya meningkat kepada 628.32 Ω.

Rumus menggunakan frekuensi `f` dalam hertz, kapasitans `C` dalam farad dan induktans `L` dalam henry. Semak unit di sebelah setiap nilai. Satu mikrofarad (µF) bersamaan 1,000 nanofarad (nF).

## Cari nilai komponen atau frekuensi

Contohnya, untuk mendapatkan reaktans kapasitif 100 Ω pada 1 kHz, pilih **Kapasitans** dan masukkan kedua-dua nilai itu. Kapasitans yang diperlukan ialah kira-kira 1.592 µF. Induktor dengan magnitud reaktans yang sama pada frekuensi itu memerlukan kira-kira 15.92 mH.

Untuk mencari frekuensi, gunakan `f = 1 / (2πCX_C)` bagi kapasitor atau `f = X_L / (2πL)` bagi induktor.

## Mengapa impedans kapasitor bertanda negatif?

Kalkulator menggunakan magnitud positif. Mengikut konvensyen fasor yang lazim, impedans kapasitor ialah `Z = −jX_C` dan impedans induktor ialah `Z = +jX_L`. Unit khayalan `j` menerangkan anjakan fasa sebanyak suku kitaran. Dalam litar siri, kedua-dua reaktans yang bertentangan ini boleh saling membatalkan. Terokai resonans dengan [kalkulator plot Bode RC dan RLC](../rc-rlc-bode-plot/).

Pada keadaan mantap DC, kapasitor ideal bertindak sebagai litar terbuka dan induktor ideal sebagai litar pintas. Gunakan frekuensi positif di sini. Komponen sebenar mempunyai rintangan dan kesan parasit, terutamanya berhampiran resonans kendiri. Semak lengkung impedans pengeluar apabila memilih komponen sebenar.
