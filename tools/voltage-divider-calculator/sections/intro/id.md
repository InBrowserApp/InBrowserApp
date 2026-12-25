## Cara menghitung pembagi tegangan

Pilih nilai yang belum diketahui. Masukkan tegangan masukan dan kedua resistor, atau tegangan keluaran target dan satu resistor. R1 menghubungkan sumber ke titik keluaran, sedangkan R2 menghubungkan titik tersebut ke ground. Pilih Ω, kΩ, atau MΩ di samping setiap resistansi sesuai nilai komponen.

Tanpa beban, arus yang sama mengalir melalui kedua resistor. Tegangan keluaran adalah tegangan pada R2.

`Vout = Vin × R2 / (R1 + R2)`

Misalnya, masukan 5 V dengan R1 dan R2 masing-masing 10 kΩ menghasilkan **2,5 V**. Untuk mendapatkan 2 V dari 5 V dengan R1 sebesar 15 kΩ, pilih R2. Resistansi bawah yang diperlukan adalah **10 kΩ**.

## Mengapa tegangan keluaran turun saat berbeban

Beban resistif RL dari keluaran ke ground terpasang paralel dengan R2. Ganti R2 dalam rumus dengan `R2 × RL / (R2 + RL)`. Pada contoh dua resistor 10 kΩ di atas, penambahan beban 10 kΩ menurunkan resistansi cabang bawah menjadi 5 kΩ. Tegangan keluaran turun menjadi sekitar **1,667 V** dan sumber memasok sekitar 0,333 mA.

Saat mencari R2, resistansi cabang bawah yang diperlukan adalah `R1 × Vout / (Vin − Vout)`. Nilainya harus lebih kecil dari RL. Jika tidak, tidak ada nilai R2 positif dan berhingga yang dapat mencapai target.

## Memilih nilai resistor yang praktis

Model ini mengasumsikan sumber DC ideal dan resistansi tetap. Gunakan pembagi untuk sinyal atau referensi. Perangkat yang menarik arus berubah-ubah dapat mengubah tegangan secara signifikan. Periksa toleransi resistor dan batas masukan sebelum menghubungkan perangkat keras.

Gunakan [hukum Ohm](/tools/ohms-law-calculator/) untuk memeriksa disipasi daya atau pelajari penurunan tegangan masing-masing di [Lab Rangkaian DC](/tools/dc-circuit-lab/).
