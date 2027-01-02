## Resistor mana yang mengatur tegangan keluaran LM317?

LM317 mempertahankan tegangan sekitar 1,25 V antara OUT dan ADJ. Pasang R1 antara OUT dan ADJ serta R2 antara ADJ dan ground. Arus yang melewati R1 adalah `1,25 / R1` ampere. Pin penyetelan menambahkan sedikit arus yang mengalir melalui R2. Makin besar nilai R2, makin terasa pengaruh arus tambahan ini terhadap tegangan.

- Untuk memeriksa sepasang resistor, gunakan `Vout = 1,25 + R2 × (1,25 / R1 + Iadj)`.
- Untuk memilih R2 sesuai tegangan target, gunakan `R2 = (Vout − 1,25) / (1,25 / R1 + Iadj)`.

Gunakan ohm dan ampere dalam rumus. Kalkulator menerima masukan dalam mikroampere, jadi 50 µA sama dengan 0,00005 A. Untuk target 1,25 V, nilai R2 adalah nol dan ADJ terhubung langsung ke ground.

## Seberapa dekat hasilnya dengan 5 V?

Dengan R1 sebesar 240 Ω dan arus penyetelan tipikal 50 µA, target 5 V memerlukan resistansi sekitar **713,15 Ω**. Nilai E24 terdekat adalah 680 Ω, yang menghasilkan **4,82567 V**. Jika jarak ke dua nilai sama, kalkulator memilih resistansi yang lebih rendah. Untuk mendekati target, coba [kalkulator kombinasi resistor](../resistor-combination-calculator/) lalu periksa pasangan yang diperoleh di sini.

Dengan R2 sebesar 720 Ω, rumus sederhana menghasilkan 5 V saat Anda memasukkan 0 µA. Pada 50 µA, pasangan resistor yang sama menghasilkan **5,036 V**. Angka ini merupakan nilai nominal. Tegangan referensi, arus penyetelan, dan toleransi resistor memengaruhi tegangan keluaran yang terukur.

## Mengapa hasil pengukuran bisa berbeda?

[Lembar data LM317 dari TI](https://www.ti.com/lit/ds/symlink/lm317.pdf) mencantumkan kebutuhan arus beban minimum hingga 10 mA pada selisih tegangan masukan dan keluaran sebesar 40 V. Jika nilai R1 sebesar 240 Ω, arus yang melewati R1 hanya sekitar 5,21 mA. Tanpa beban tambahan yang cukup, tegangan keluaran bisa naik melebihi perkiraan.

Agar regulator menjaga tegangan tetap stabil, tegangan masukan mungkin perlu hingga 3 V lebih tinggi daripada keluaran. Periksa selisih tegangan masukan dan keluaran, arus beban, serta batas daya komponen. Daya yang terdisipasi sebagai panas pada regulator kira-kira sama dengan penurunan tegangan dikali arus beban. Gunakan [kalkulator heatsink](../heat-sink-calculator/) untuk memperkirakan suhu junction.
