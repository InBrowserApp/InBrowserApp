## Menala rangkaian LC

Pilih besaran yang akan dihitung dan masukkan dua nilai yang diketahui. Contohnya, induktor 10 µH dan kapasitor 100 pF beresonansi pada sekitar **5.033 MHz**. Untuk menala kumparan tersebut ke **5 MHz**, pilih kapasitansi lalu masukkan 5 MHz dan 10 µH. Nilai idealnya sekitar **101.32 pF**. Gunakan [kalkulator kombinasi kapasitor](../series-parallel-capacitor-calculator/) untuk mencoba nilai komponen yang tersedia.

## Bagaimana resonansi LC bekerja?

Energi berpindah antara medan magnet induktor dan medan listrik kapasitor. Saat resonansi, [besar reaktansi](../reactance-calculator/) keduanya sama. Rangkaian LC seri ideal memiliki impedansi nol saat resonansi, sedangkan rangkaian resonansi LC paralel ideal memiliki impedansi tak terhingga.

- Frekuensi resonansi dalam hertz — `f = 1 / (2π√(LC))`
- Induktansi dalam henry — `L = 1 / ((2πf)²C)`
- Kapasitansi dalam farad — `C = 1 / ((2πf)²L)`

Menggandakan salah satu nilai komponen saja membagi frekuensi dengan √2. Menggandakan keduanya membuat frekuensi menjadi setengahnya.

## Seberapa besar toleransi komponen menggeser frekuensi?

Pilih toleransi simetris setiap komponen, atau atur ke 0% untuk mempertahankan nilainya. Untuk 10 µH ±5% dan 100 pF ±10%, frekuensi terendah sekitar **4.683 MHz** ketika kedua nilai maksimum. Frekuensi tertinggi sekitar **5.443 MHz** ketika keduanya minimum.

Ini adalah batas kondisi terburuk untuk model ideal. Saat menghitung nilai komponen, rentang menggunakan nilai hasil perhitungan sebelum pembulatan. Kapasitansi parasit, rugi kumparan, dan beban dapat mengubah respons terukur. Gunakan [plot Bode RLC](../rc-rlc-bode-plot/) untuk mempelajari resistansi dan lebar pita.
