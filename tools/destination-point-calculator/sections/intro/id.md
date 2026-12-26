## Cari koordinat dari azimut dan jarak

Untuk memproyeksikan titik dari petunjuk geocaching atau catatan lapangan, masukkan lintang awal dahulu, lalu bujur dalam derajat desimal, misalnya `51.5074, -0.1278`. Jika memakai koma desimal, pisahkan kedua angka dengan titik koma. Konversi [derajat, menit, dan detik](../dms-coordinate-converter/) dahulu jika perlu.

Masukkan arah searah jarum jam dari utara sejati. Arah 0° atau 360° menunjuk utara, 90° timur, 180° selatan, dan 270° barat. Pembacaan kompas magnetis memerlukan koreksi deklinasi magnetis setempat. Pilih satuan jarak dan salin tujuan atau gunakan sebagai awal tahap berikutnya. Koordinat tetap di browser.

## Cara titik akhir dihitung

Perhitungan mengikuti geodesik pada elipsoid WGS 84. Mulai dari `0, 0` dan bergerak ke timur sejauh 111319,49 m sepanjang khatulistiwa membawa Anda sekitar `0, 1`. Saat melintasi meridian 180°, bujur berganti antara timur dan barat.

Arah akhir adalah arah perjalanan saat tiba. Arah ini dapat berbeda dari arah awal karena meridian bertemu. Perhitungan mengabaikan jalan, ketinggian, dan medan. Untuk jarak permukaan terpendek dan arah awal antara dua titik yang diketahui, gunakan [jarak antara koordinat GPS](../latitude-longitude-distance-calculator/).
