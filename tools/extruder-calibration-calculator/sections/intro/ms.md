## Cara mengukur suapan filamen

Selepas menukar gear pemacu atau penyemperit, periksa sejauh mana pencetak menarik filamen apabila panjang tertentu diminta. Baca E-steps setiap mm dalam Marlin atau `rotation_distance` dalam konfigurasi penyemperit Klipper. Kekalkan nisbah gear dan tetapan mikrostep sepanjang ujian.

Ikuti prosedur pencetak untuk menyuap filamen perlahan. Tandakan filamen cukup jauh dari masukan supaya tanda kekal kelihatan. Ukur dari masukan ke tanda sebelum dan selepas suapan. Jika panjang sebenar sudah diketahui, pilih panjang sebenar. Ukur filamen masuk, bukan untaian yang keluar dari muncung.

Contohnya minta 100 mm. Jika tanda bergerak dari 120 mm ke 24 mm, suapan sebenar ialah `120 − 24 = 96 mm`, kurang 4 mm atau 4%.

## Mengapa pembetulan Marlin dan Klipper berlawanan

- **Marlin** menyimpan bilangan langkah bagi setiap milimeter. Darab nilai semasa dengan suapan diminta dibahagi suapan sebenar. Dalam contoh `93 × 100 / 96 = 96.875` langkah setiap mm.
- **Klipper** menggunakan jarak setiap putaran. Darab nilai semasa dengan suapan sebenar dibahagi suapan diminta. Di sini `22.68 × 96 / 100 = 21.7728` dan dibundarkan kepada tiga perpuluhan menjadi `21.773`.

Kalkulator hanya menyalin nombor dengan titik perpuluhan dan tidak bersambung kepada pencetak. Gunakan dokumentasi perisian tegar untuk menerapkan tetapan dan uji semula. Lihat [panduan rotation distance Klipper](https://www.klipper3d.org/Rotation_Distance.html).

## Bila perlu mengulangi pengukuran

Jika bacaan berubah antara ujian, periksa gear tergelincir, seretan gelendong atau sumbatan separa sebelum penentukuran. Suapan konsisten masih boleh menghasilkan cetakan buruk jika pengganda aliran slicer salah atau hotend tidak mencairkan filamen cukup cepat. Semak [kadar aliran isipadu](/ms/tools/3d-printing-flow-rate-calculator/) secara berasingan. Untuk cetakan seterusnya [anggar baki filamen pada gelendong](/ms/tools/remaining-filament-calculator/).
