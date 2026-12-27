## Temukan grid Maidenhead Anda

Masukkan lintang lalu bujur dalam derajat desimal. Contohnya, `41.7148, -72.727` menghasilkan `FN31pr` pada enam karakter. Untuk koma desimal, pisahkan koordinat dengan titik koma, seperti `41,7148; -72,727`. Konversi derajat, menit, dan detik dengan [konverter lintang dan bujur](../dms-coordinate-converter/).

Amatir radio menggunakan lokator Maidenhead, juga disebut lokator QTH, untuk bertukar perkiraan lokasi dalam komunikasi dan log kontes. Lokator menunjukkan area. Memasukkan `fn31PR` menghasilkan pusat area tersebut, sekitar `41.7291667, -72.7083333`. Koordinat asli stasiun tidak dapat dipulihkan dari kode.

## Seberapa teliti lokator?

Setiap pasangan mengodekan bujur dahulu lalu lintang. Semakin banyak pasangan, semakin kecil area dan semakin teliti lokasinya. Pilih ketelitian yang diminta operator lain atau aturan kontes.

- `FN` adalah field seluas 20° bujur dan 10° lintang.
- `FN31` adalah grid seluas 2° × 1°.
- `FN31pr` adalah subsquare seluas 5 × 2,5 menit busur.
- `FN31pr21` adalah kotak lanjutan seluas 30 × 15 detik busur.

Lebar dalam kilometer berkurang menuju kutub. Titik pada batas internal masuk ke sel di utara atau timur. Batas luar +90° dan +180° menggunakan baris dan kolom terakhir.

## Jarak dan azimut antara grid

Masukkan lokator kedua untuk memperkirakan jarak permukaan terpendek pada elipsoid WGS 84. Azimut awal diukur searah jarum jam dari utara sejati, mulai dari pusat grid pertama. Kedua titik memakai pusat grid meskipun Anda memasukkan koordinat, sehingga perubahan panjang lokator dapat mengubah perkiraan.

Jarak ini tidak memodelkan propagasi radio. Jika posisi stasiun diketahui, gunakan [jarak antara koordinat GPS](../latitude-longitude-distance-calculator/). Semua perhitungan berjalan secara lokal tanpa meminta lokasi Anda.
