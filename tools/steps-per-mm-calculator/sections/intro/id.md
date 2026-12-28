## Berapa pulsa langkah untuk menggerakkan sumbu 1 mm?

Gunakan jumlah langkah penuh motor, pengaturan mikrolangkah driver, dan jarak tempuh kereta dalam satu putaran motor. Bagi jumlah pulsa per putaran dengan jarak tersebut untuk mendapatkan **langkah per milimeter**.

Motor 1,8° memerlukan `360 / 1.8 = 200` langkah penuh per putaran. Pada mikrolangkah 1/16, pengontrol mengirim `200 × 16 = 3200` pulsa per putaran. Gunakan pembagian yang dikonfigurasi pada input langkah driver. Interpolasi internal ke resolusi lebih tinggi tidak mengubah jumlah pulsa ini.

## Sabuk timing dan sekrup penggerak

Untuk sumbu sabuk, kalikan jarak antargigi sabuk dengan jumlah gigi pada **puli penggerak**. Dengan pitch 2 mm dan 20 gigi, satu putaran menggerakkan sabuk sejauh 40 mm. Pengaturannya adalah `3200 / 40 = 80` langkah/mm. Satu pulsa mewakili jarak nominal 0,0125 mm atau 12,5 µm.

Untuk sumbu sekrup, masukkan **lead** secara langsung jika spesifikasi mencantumkan jarak per putaran. Jika tidak, kalikan pitch ulir dengan jumlah ulir awal. Pitch adalah jarak aksial antara ulir yang bersebelahan. Hitung awal ulir yang terpisah di ujung sekrup. Pitch 2 mm dengan empat ulir awal menghasilkan `2 × 4 = 8 mm` per putaran dan `3200 / 8 = 400` langkah/mm. Menggunakan 2 mm sebagai lead akan membuat pengaturan empat kali terlalu tinggi.

## Nilai mana yang dimasukkan ke pengontrol?

Marlin dan GRBL menggunakan langkah per milimeter untuk sumbu linear. Klipper menggunakan `rotation_distance` dalam milimeter dengan jumlah langkah motor dan mikrolangkah yang diatur secara terpisah. Pada contoh di atas, jaraknya 40 untuk sabuk dan 8 untuk sekrup. Mengubah pengaturan mikrolangkah mengubah jumlah pulsa tetapi tidak mengubah jarak mekanis per putaran.

Perhitungan ini mengasumsikan puli atau sekrup terhubung langsung dan jarak gerak kereta sama dengan jarak gerak sabuk atau mur. Reduksi roda gigi dan sistem puli bergerak memerlukan rasio transmisi sebenarnya. Kelonggaran, lenturan, dan beban motor dapat membatasi akurasi posisi. Periksa pengaturan dengan gerakan pendek dan lambat saat sumbu memiliki ruang untuk bergerak. Untuk umpan filamen yang diukur, gunakan [kalkulator kalibrasi ekstruder](/id/tools/extruder-calibration-calculator/).
