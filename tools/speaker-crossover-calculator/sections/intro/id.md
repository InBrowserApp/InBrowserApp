## Cara menghitung komponen crossover pasif speaker dua jalur

Masukkan frekuensi crossover dalam hertz dan impedansi tiap driver dalam ohm. Jika tersedia kurva impedansi, gunakan besar impedansi di dekat titik crossover sebagai perkiraan. Impedansi nominal hanya memberi gambaran awal. Resistansi DC yang diukur dengan multimeter bisa jauh berbeda.

Kedua cabang terhubung ke keluaran amplifier yang sama. Dua lingkaran di sebelah kiri setiap diagram adalah terminal masukan. Persegi panjang di kanan mewakili driver sebagai beban resistif. Induktor (L) dipasang seri dengan woofer untuk meredam frekuensi tinggi. Kapasitor (C) dipasang seri dengan tweeter untuk meredam frekuensi rendah. Pada filter orde kedua, satu komponen tambahan dipasang paralel dengan tiap driver.

## Filter mana yang sebaiknya dipilih?

Level sinyal turun 6 dB per oktaf pada filter orde pertama dan 12 dB per oktaf pada kedua jenis filter orde kedua. Kemiringan ini berlaku di daerah stopband yang jauh dari titik crossover. Pada frekuensi crossover, level setiap cabang turun sekitar 3 dB untuk filter orde pertama maupun Butterworth orde kedua. Pada Linkwitz–Riley orde kedua, penurunannya sekitar 6 dB per cabang.

Misalnya, pada 2.500 Hz dengan woofer 8 Ω dan tweeter 6 Ω, filter Butterworth orde kedua menggunakan **induktor 0,7203 mH secara seri dan kapasitor 5,627 µF secara paralel** pada woofer. Pada tweeter, pasang **kapasitor 7,503 µF secara seri dan induktor 0,5402 mH secara paralel**.

## Rumus dan batasan praktis

Dengan frekuensi sudut `ω = 2πf` dan resistansi cabang `R`, filter orde pertama menggunakan `L = R/ω` untuk woofer dan `C = 1/(ωR)` untuk tweeter. Untuk orde kedua, gunakan `L = R/(ωQ)` dan `C = Q/(ωR)` pada setiap cabang. Gunakan `Q = 1/√2` untuk Butterworth dan `Q = 0.5` untuk Linkwitz–Riley. Hasilnya adalah induktansi dalam henry dan kapasitansi dalam farad.

Pada frekuensi crossover, kedua keluaran filter orde kedua yang ideal memiliki beda fase 180°. Pada Linkwitz–Riley orde kedua dengan pusat akustik kedua driver sejajar, polaritas salah satu driver biasanya dibalik. Polaritas yang tepat bergantung pada respons dan posisi driver. Periksa frekuensi crossover minimum dan kemiringan yang disarankan untuk tweeter, rating komponen, serta beban amplifier. Ukur respons speaker setelah dirakit karena impedansi, sensitivitas, dan resistansi kumparan memengaruhi hasil.

Gunakan [kalkulator reaktansi](../reactance-calculator/) untuk memeriksa komponen pada frekuensi tertentu dan [kalkulator SPL speaker](../speaker-spl-calculator/) untuk memperkirakan tingkat suara di posisi dengar.
