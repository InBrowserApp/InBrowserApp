## Mode timer 555 mana yang digunakan?

Pilih **Astabil** untuk sinyal berulang, seperti lampu LED berkedip atau pembangkit nada. Pilih **Monostabil** untuk satu pulsa setelah pemicu. Masukkan setiap nilai resistansi dan kapasitansi pengatur waktu, lalu pilih satuannya. Grafik menunjukkan keluaran ideal pada pin 3. Siklus kerja adalah persentase waktu keluaran berada pada tingkat tinggi dalam setiap periode.

## Frekuensi dan siklus kerja astabil

Pada osilator NE555 standar, RA menghubungkan catu daya positif ke pin pelepasan 7. RB menghubungkan pin 7 ke pin 2 dan 6 yang disatukan. Kapasitor terhubung dari titik itu ke ground. Kapasitor mengisi melalui kedua resistor dari sepertiga hingga dua pertiga tegangan catu, lalu membuang muatan melalui RB.

Dengan resistansi dalam ohm dan kapasitansi dalam farad, waktu dinyatakan dalam detik. Waktu tinggi adalah `ln(2) × (RA + RB) × C` dan waktu rendah adalah `ln(2) × RB × C`. Jumlah keduanya adalah periode; frekuensi adalah kebalikan periode. Bagi waktu tinggi dengan periode untuk memperoleh rasio siklus kerja.

Untuk **10 kΩ, 47 kΩ dan 10 µF**, keluaran tinggi selama sekitar 395.1 ms dan rendah selama 325.8 ms. Hasilnya **1.387 Hz** dengan siklus kerja **54.81%**. Dengan resistor bernilai positif, siklus kerja rangkaian ini selalu lebih dari 50% karena pengisian memerlukan waktu lebih lama daripada pelepasan.

## Lebar pulsa monostabil

Dalam mode satu pulsa, resistor menghubungkan catu daya ke pin 6 dan 7, sedangkan kapasitor menghubungkan titik itu ke ground. Pulsa rendah singkat pada pin 2 memulai interval waktu. Kapasitor mengisi dari nol hingga dua pertiga tegangan catu. Pulsa keluaran berlangsung selama `ln(3) × R × C`, yang sering dibulatkan menjadi `1.1 × R × C`. Dengan 10 kΩ dan 10 µF, waktunya sekitar **109.86 ms**.

Perkiraan ini mengasumsikan ambang ideal dan rangkaian standar tanpa dioda pengarah. Toleransi komponen, kebocoran kapasitor dan keterlambatan pensaklaran memengaruhi waktu sebenarnya. Periksa lembar data komponen Anda. Gunakan [kalkulator konstanta waktu RC](../rc-time-constant-calculator/) untuk mempelajari tegangan kapasitor atau [kalkulator resistor LED](../led-resistor-calculator/) untuk memilih resistor pembatas arus.
