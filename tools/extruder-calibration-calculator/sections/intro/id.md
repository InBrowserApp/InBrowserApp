## Cara mengukur pengumpanan filamen

Setelah mengganti roda penggerak atau ekstruder, periksa seberapa jauh printer menarik filamen saat diminta panjang tertentu. Baca E-steps per mm di Marlin atau `rotation_distance` pada konfigurasi ekstruder Klipper. Jangan ubah rasio roda gigi dan microstep selama tes.

Ikuti prosedur printer untuk mengumpankan filamen perlahan. Tandai filamen cukup jauh dari masukan agar tanda tetap terlihat. Ukur dari masukan ke tanda sebelum dan sesudah pengumpanan. Jika panjang gerak sudah diketahui, pilih panjang aktual. Ukur filamen masuk, bukan untaian yang keluar dari nozzle.

Contohnya minta 100 mm. Jika tanda bergerak dari 120 mm ke 24 mm, pengumpanan aktual `120 − 24 = 96 mm`, kurang 4 mm atau 4%.

## Mengapa koreksi Marlin dan Klipper berlawanan

- **Marlin** menyimpan jumlah langkah per milimeter. Kalikan nilai saat ini dengan permintaan dibagi aktual. Di sini `93 × 100 / 96 = 96.875` langkah per mm.
- **Klipper** menggunakan jarak per putaran. Kalikan nilai saat ini dengan aktual dibagi permintaan. Di sini `22.68 × 96 / 100 = 21.7728` dan dibulatkan tiga desimal menjadi `21.773`.

Kalkulator hanya menyalin angka dengan titik desimal dan tidak terhubung ke printer. Terapkan pengaturan sesuai dokumentasi firmware lalu uji kembali. Lihat [panduan rotation distance Klipper](https://www.klipper3d.org/Rotation_Distance.html).

## Kapan mengulangi pengukuran

Jika hasil berubah antar tes, periksa roda gigi selip, hambatan gulungan, atau sumbatan sebagian sebelum kalibrasi. Pengumpanan yang konsisten tetap dapat menghasilkan cetakan buruk jika pengali aliran slicer salah atau hotend tidak dapat melelehkan filamen cukup cepat. Periksa [laju aliran volumetrik](/id/tools/3d-printing-flow-rate-calculator/) secara terpisah. Untuk cetakan berikutnya [perkirakan sisa filamen pada gulungan](/id/tools/remaining-filament-calculator/).
