## Cari grid Maidenhead anda

Masukkan latitud dahulu dan longitud kemudian dalam darjah perpuluhan. Contohnya, `41.7148, -72.727` menghasilkan `FN31pr` pada enam aksara. Untuk koma perpuluhan, pisahkan koordinat dengan koma bernoktah, seperti `41,7148; -72,727`. Tukar darjah, minit dan saat dengan [penukar latitud dan longitud](../dms-coordinate-converter/).

Pengendali radio amatur menggunakan pencari Maidenhead, juga dikenali sebagai pencari QTH, untuk bertukar anggaran lokasi dalam hubungan dan log pertandingan. Pencari mewakili suatu kawasan. Memasukkan `fn31PR` memberikan pusat kawasan itu, kira-kira `41.7291667, -72.7083333`. Koordinat asal stesen tidak dapat dipulihkan daripada kod.

## Sejauh mana tepatnya pencari?

Setiap pasangan mengekod longitud dahulu, kemudian latitud. Lebih banyak pasangan mengecilkan kawasan dan meningkatkan ketepatan lokasi. Pilih ketepatan yang diminta oleh pengendali lain atau peraturan pertandingan.

- `FN` ialah medan sepanjang 20° longitud dan 10° latitud.
- `FN31` ialah petak grid berukuran 2° × 1°.
- `FN31pr` ialah subpetak berukuran 5 × 2.5 minit arka.
- `FN31pr21` ialah petak lanjutan berukuran 30 × 15 saat arka.

Lebar dalam kilometer berkurangan ke arah kutub. Titik pada sempadan dalaman dimasukkan ke sel di utara atau timur. Had luar +90° dan +180° menggunakan baris dan lajur terakhir.

## Jarak dan azimut antara grid

Masukkan pencari kedua untuk menganggarkan jarak permukaan terpendek pada elipsoid WGS 84. Azimut awal diukur mengikut arah jam dari utara benar, bermula di pusat grid pertama. Kedua-dua titik menggunakan pusat grid walaupun koordinat dimasukkan, jadi perubahan panjang pencari boleh mengubah anggaran.

Jarak ini tidak memodelkan perambatan radio. Jika kedudukan stesen diketahui, gunakan [jarak antara koordinat GPS](../latitude-longitude-distance-calculator/). Semua pengiraan berjalan secara setempat tanpa meminta lokasi anda.
