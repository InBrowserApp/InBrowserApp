## Berapa banyak air boleh dibawa oleh saluran?

Pilih **Cari aliran** untuk menganggarkan kadar aliran pada kedalaman air yang diketahui. Pilih **Cari kedalaman** untuk menganggarkan kedalaman normal bagi kadar aliran sasaran. Ukur kedalaman secara menegak dari dasar ke permukaan air. Menukar unit akan menukarkan dimensi dan kadar aliran.

- Untuk saluran segi empat tepat, masukkan lebar dalam dan tetapkan cerun sisi kepada 0.
- Untuk saluran trapezium dengan sisi yang melebar 2 m secara mengufuk bagi setiap kenaikan 1 m, masukkan 2. Gunakan lebar dasar rata tanpa tebing.
- Untuk saluran berbentuk V simetri, tetapkan lebar dasar kepada 0 dan masukkan cerun sisi positif.

Masukkan cerun memanjang dasar sebagai peratusan. Penurunan 1 m dalam 1,000 m ialah 0.1%. Gunakan [kalkulator cerun](../slope-calculator/) jika penurunan dan jarak mengufuk diketahui. Pilih n Manning berdasarkan lapisan dan keadaan sebenar saluran. Rumput dan serpihan meningkatkan rintangan, jadi n yang lebih tinggi menghasilkan aliran yang lebih kecil pada kedalaman yang sama.

## Contoh saluran segi empat tepat

Dengan lebar dasar 2 m, kedalaman 1 m dan dinding tegak, luas aliran ialah 2 m². Dasar dan kedua-dua dinding basah menghasilkan perimeter basah 4 m. Permukaan bebas tidak termasuk. Maka jejari hidraulik ialah 0.5 m. Pada cerun dasar 0.1% dan n sebanyak 0.015, halaju purata kira-kira 1.328 m/s dan kadar aliran 2.656 m³/s.

## Persamaan Manning dan kedalaman normal

Bagi lebar dasar b, kedalaman air y dan cerun sisi z, luas ialah `A = y(b + zy)` dan perimeter basah ialah `P = b + 2y√(1 + z²)`. Jejari hidraulik ialah `R = A/P`. Dengan cerun S dalam bentuk perpuluhan, persamaan metrik ialah `V = R^(2/3) × √S / n` dan `Q = AV`. Ukuran dalam kaki ditukar kepada meter untuk pengiraan. Kalkulator mencari kedalaman normal dengan melaraskan y sehingga kadar aliran yang dikira sama dengan sasaran.

Anggaran ini mengandaikan cerun tenaga sama dengan cerun dasar. Air balik, selekoh dan perubahan keratan boleh mengubah paras air. Ambil kira tinggi bebas secara berasingan apabila membandingkan kedalaman dengan ketinggian tebing. Untuk paip penuh dengan halaju yang diketahui, gunakan [kalkulator kadar aliran paip](../pipe-flow-rate-calculator/).
