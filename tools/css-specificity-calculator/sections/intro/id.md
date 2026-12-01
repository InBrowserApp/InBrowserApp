## Hitung dan bandingkan spesifisitas selektor CSS

Tempel satu selektor atau daftar yang dipisahkan koma untuk membandingkan bobotnya. Coba `#app .link, nav a:hover`. Saat Anda membandingkan beberapa selektor, bobot tertinggi akan ditandai. Jika ada beberapa selektor dengan bobot tertinggi yang sama, semuanya ditandai.

## Baca tiga komponen spesifisitas

Angka pertama menghitung selektor ID. Angka kedua menghitung selektor kelas, selektor atribut, dan kelas semu. Angka ketiga menghitung selektor tipe dan elemen semu. Bandingkan angka dari kiri ke kanan. Misalnya, `(1, 0, 0)` lebih tinggi daripada `(0, 10, 0)` karena angka pertamanya berbeda. Selektor universal `*` dan kombinator berbobot nol.

## Perhitungkan kelas semu fungsional

Bobot `:where()` adalah nol, termasuk seluruh isinya. `:is()`, `:not()`, dan `:has()` menggunakan selektor dengan spesifisitas tertinggi dalam daftar argumennya. `:nth-child()` dan `:nth-last-child()` menghitung kelas semu itu sendiri lalu menambahkan spesifisitas tertinggi dari daftar `of` jika ada. Untuk selektor bersarang seperti `& .link`, ganti `&` dengan daftar selektor induk di dalam `:is()`. Misalnya, gunakan `:is(#app, .panel) .link` untuk aturan yang bersarang di bawah `#app, .panel`.

## Pahami peran spesifisitas dalam kaskade

Spesifisitas membandingkan selektor yang cocok dengan elemen yang sama jika deklarasinya memiliki asal, tingkat kepentingan, dan lapisan kaskade yang sama. Jika spesifisitasnya sama, kedekatan ke akar cakupan dan urutan dalam kode sumber dapat menentukan hasilnya. Gunakan alat pengembang browser untuk melihat seluruh kaskade suatu elemen, termasuk gaya inline.
