## Berapa waktu henti yang diizinkan oleh uptime 99,9%?

Perjanjian tingkat layanan (SLA) dapat menjanjikan ketersediaan 99,9%. Untuk layanan yang berjalan sepanjang waktu, 0,1% dari periode pengukuran tersedia untuk gangguan. Dalam 30 hari batasnya **43 menit 12 detik**, sedangkan dalam 31 hari **44 menit 38,4 detik**. Gunakan jumlah hari dalam perjanjian, termasuk 366 hari untuk tahun kabisat.

## Periksa insiden terhadap target

Pilih nilai preset atau masukkan persentase, lalu masukkan jumlah hari. Untuk memeriksa waktu aktif aktual, jumlahkan menit layanan tidak tersedia selama periode itu. Hitung insiden yang tumpang tindih hanya sekali. Misalnya, waktu henti 45 menit dalam 30 hari menghasilkan uptime sekitar 99,89583%, **1 menit 48 detik di atas** batas waktu henti untuk target 99,9%.

- Waktu henti yang diizinkan (menit) = hari × 1.440 × (1 − persentase target / 100).
- Waktu aktif aktual (%) = 100 × (1 − waktu henti dalam menit / total menit).

Gunakan [kalkulator waktu](../time-adder/) untuk menjumlahkan durasi gangguan. Bagi detik dengan 60 untuk mengubahnya menjadi menit. Kosongkan waktu henti untuk membandingkan target tanpa mencatat insiden.

## Apa yang dihitung sebagai waktu henti?

Perhitungan ini mengasumsikan layanan tersedia 24 jam sehari, 7 hari seminggu. Periksa cara penyedia menangani pemeliharaan terencana, gangguan parsial, dan periode yang dikecualikan. Perjanjian berdasarkan permintaan yang berhasil memerlukan jumlah permintaan. Untuk tenggat dukungan yang hanya berjalan selama jam kerja, gunakan [kalkulator jam kerja](../business-hours-calculator/).
