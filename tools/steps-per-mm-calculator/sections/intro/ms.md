## Berapa denyut langkah menggerakkan paksi sejauh 1 mm?

Gunakan bilangan langkah penuh motor, tetapan mikrolangkah pemacu dan jarak gerakan kereta bagi satu putaran motor. Bahagikan bilangan denyut per putaran dengan jarak itu untuk mendapatkan **langkah per milimeter**.

Motor 1.8° mengambil `360 / 1.8 = 200` langkah penuh setiap putaran. Pada mikrolangkah 1/16, pengawal menghantar `200 × 16 = 3200` denyut setiap putaran. Gunakan pembahagian yang dikonfigurasi untuk input langkah pemacu. Interpolasi dalaman kepada resolusi lebih tinggi tidak mengubah bilangan denyut ini.

## Tali sawat pemasaan dan skru pemacu

Untuk paksi tali sawat, darabkan jarak antara gigi tali sawat dengan bilangan gigi pada **takal pemacu**. Dengan pic 2 mm dan 20 gigi, satu putaran menggerakkan tali sawat sejauh 40 mm. Tetapannya ialah `3200 / 40 = 80` langkah/mm. Satu denyut mewakili jarak nominal 0.0125 mm atau 12.5 µm.

Untuk paksi skru, masukkan **lead** secara terus jika spesifikasi memberikan jarak per putaran. Jika tidak, darabkan pic ulir dengan bilangan permulaan ulir. Pic ialah jarak paksi antara ulir bersebelahan. Kira permulaan ulir yang berasingan pada hujung skru. Pic 2 mm dengan empat permulaan ulir memberikan `2 × 4 = 8 mm` setiap putaran dan `3200 / 8 = 400` langkah/mm. Menggunakan 2 mm sebagai lead menjadikan tetapan empat kali terlalu tinggi.

## Nilai mana yang dimasukkan ke dalam pengawal?

Marlin dan GRBL menggunakan langkah per milimeter untuk paksi linear. Klipper menggunakan `rotation_distance` dalam milimeter dengan bilangan langkah motor dan mikrolangkah dikonfigurasi secara berasingan. Dalam contoh di atas, jaraknya ialah 40 untuk tali sawat dan 8 untuk skru. Menukar tetapan mikrolangkah mengubah bilangan denyut tetapi tidak mengubah jarak mekanikal per putaran.

Pengiraan ini mengandaikan takal atau skru disambung terus dan gerakan kereta sama dengan gerakan tali sawat atau nat. Pengurangan gear dan sistem takal bergerak memerlukan nisbah transmisi sebenar. Kelompangan, lenturan dan beban motor boleh mengehadkan ketepatan kedudukan. Periksa tetapan dengan gerakan pendek dan perlahan apabila paksi mempunyai ruang untuk bergerak. Untuk suapan filamen yang diukur, gunakan [kalkulator penentukuran ekstruder](/ms/tools/extruder-calibration-calculator/).
