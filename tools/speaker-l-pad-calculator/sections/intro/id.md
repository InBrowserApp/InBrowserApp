## Cara menghitung nilai resistor L-pad untuk tweeter

Jika sensitivitas tweeter 3 dB lebih tinggi daripada woofer pada kondisi pengujian yang sama, mulailah dengan redaman 3 dB. Masukkan impedansi driver yang ingin diredam dan besar redaman sebagai angka positif. Dengan menganggap beban bersifat resistif murni, kalkulator mencari dua nilai resistor yang menjaga impedansi masukan tetap sama dengan impedansi driver.

Pasang L-pad setelah filter high-pass pada [crossover speaker](../speaker-crossover-calculator/). Dua lingkaran di sebelah kiri adalah terminal masukan. Pasang R1 secara seri dengan driver dan R2 secara paralel langsung di antara kedua terminal driver. Pada skema, driver ditandai dengan Z. L-pad tidak menggantikan filter high-pass.

## Contoh untuk driver 8 Ω

Untuk redaman 6 dB, gunakan resistor sekitar 3,99 Ω secara seri dan 8,04 Ω secara paralel. Dengan daya 10 W yang masuk ke rangkaian, R1 melepas sekitar 4,99 W sebagai panas, R2 sekitar 2,50 W, dan driver menerima sekitar 2,51 W.

Untuk memeriksa komponen yang Anda miliki, pilih “Periksa resistor” dan masukkan nilai sebenarnya. Jika R1 bernilai 4 Ω dan R2 bernilai 8 Ω, driver yang sama menerima setengah tegangan masukan. Redamannya sekitar 6,02 dB dan impedansi masukannya 8 Ω.

## Rumus dan daya nominal

Untuk redaman A dalam desibel dan impedansi driver Z, rasio tegangannya adalah `k = 10^(−A/20)`. Nilai resistor ideal adalah `R1 = Z(1 − k)` dan `R2 = Zk/(1 − k)`. Untuk nilai lain, rangkaian paralel R2 dan Z membentuk bagian bawah [pembagi tegangan](../voltage-divider-calculator/). Tambahkan nilai R1 ke impedansi ekuivalen rangkaian paralel tersebut untuk mendapatkan impedansi masukan.

Dalam praktiknya, impedansi driver berubah sesuai frekuensi. Periksa beban yang dilihat oleh crossover dan amplifier, ukur respons frekuensi, dan perhitungkan toleransi komponen. Gunakan resistor daya dengan pendinginan yang memadai dan daya nominal di atas disipasi daya hasil perhitungan. Ikuti panduan produsen untuk menurunkan batas daya sesuai kondisi kerja.
