## Berapa banyak air yang dapat dialirkan saluran?

Pilih **Cari debit** untuk memperkirakan debit pada kedalaman air yang diketahui. Pilih **Cari kedalaman** untuk memperkirakan kedalaman normal bagi debit sasaran. Ukur kedalaman secara vertikal dari dasar hingga permukaan air. Mengganti satuan akan mengonversi dimensi dan debit.

- Untuk saluran persegi panjang, masukkan lebar bagian dalam dan atur kemiringan sisi ke 0.
- Untuk saluran trapesium dengan sisi yang melebar 2 m secara mendatar untuk setiap kenaikan 1 m, masukkan 2. Gunakan lebar dasar yang datar tanpa menyertakan tebing.
- Untuk saluran berbentuk V simetris, atur lebar dasar ke 0 dan masukkan kemiringan sisi positif.

Masukkan kemiringan memanjang dasar sebagai persentase. Penurunan 1 m dalam 1.000 m adalah 0,1%. Gunakan [kalkulator kemiringan](../slope-calculator/) jika penurunan dan jarak mendatar diketahui. Pilih n Manning sesuai lapisan dan kondisi saluran yang sebenarnya. Rumput dan sampah menambah hambatan, sehingga n yang lebih besar menghasilkan debit lebih kecil pada kedalaman yang sama.

## Contoh saluran persegi panjang

Dengan lebar dasar 2 m, kedalaman 1 m, dan dinding tegak, luas aliran adalah 2 m². Dasar dan kedua dinding basah menghasilkan keliling basah 4 m. Permukaan bebas tidak dihitung. Jadi jari-jari hidraulisnya 0,5 m. Pada kemiringan dasar 0,1% dan n sebesar 0,015, kecepatan rata-rata sekitar 1,328 m/s dan debit 2,656 m³/s.

## Persamaan Manning dan kedalaman normal

Untuk lebar dasar b, kedalaman air y, dan kemiringan sisi z, luasnya `A = y(b + zy)` dan keliling basahnya `P = b + 2y√(1 + z²)`. Jari-jari hidraulisnya `R = A/P`. Dengan kemiringan S dalam bentuk desimal, persamaan metriknya `V = R^(2/3) × √S / n` dan `Q = AV`. Ukuran dalam kaki dikonversi ke meter untuk perhitungan. Kalkulator mencari kedalaman normal dengan menyesuaikan y hingga debit terhitung sama dengan sasaran.

Perkiraan ini mengasumsikan kemiringan energi sama dengan kemiringan dasar. Aliran balik, tikungan, dan perubahan penampang dapat mengubah muka air. Perhitungkan tinggi jagaan secara terpisah saat membandingkan kedalaman dengan tinggi tebing. Untuk pipa penuh dengan kecepatan diketahui, gunakan [kalkulator debit pipa](../pipe-flow-rate-calculator/).
