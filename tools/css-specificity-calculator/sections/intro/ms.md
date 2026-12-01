## Kira dan bandingkan pemilih CSS

Tampal satu pemilih atau senarai yang dipisahkan koma untuk melihat pemberat secara bersebelahan. Cuba `#app .link, nav a:hover`. Pemberat tertinggi ditandakan apabila membandingkan beberapa pemilih. Jika beberapa pemberat tertinggi sama, semuanya ditandakan.

## Fahami tiga kiraan kekhususan

Kiraan pertama ialah untuk pemilih ID, yang kedua untuk pemilih kelas, atribut dan kelas pseudo, dan yang ketiga untuk pemilih jenis dan unsur pseudo. Bandingkan kiraan dari kiri ke kanan. Contohnya, `(1, 0, 0)` mengatasi `(0, 10, 0)` kerana kiraan pertama berbeza. Pemilih universal `*` dan penggabung tidak menambah pemberat.

## Ambil kira kelas pseudo berfungsi

`:where()` menyumbang sifar, termasuk semua yang ada di dalamnya. `:is()`, `:not()` dan `:has()` menggunakan pemilih paling khusus dalam senarai argumennya. `:nth-child()` dan `:nth-last-child()` mengira kelas pseudo itu sendiri dan menambah kekhususan tertinggi daripada senarai `of` jika ada. Untuk pemilih bersarang seperti `& .link`, gantikan `&` dengan senarai induk di dalam `:is()`. Contohnya, gunakan `:is(#app, .panel) .link` untuk peraturan yang bersarang di bawah `#app, .panel`.

## Fahami kekhususan dalam konteks

Kekhususan membandingkan pemilih bagi pengisytiharan yang mempunyai asal, kepentingan dan lapisan lata yang sama serta sepadan dengan unsur yang sama. Kedekatan skop dan urutan sumber boleh menentukan keputusan apabila nilainya sama. Gunakan alat pembangun pelayar untuk melihat keseluruhan lata bagi sesuatu unsur, termasuk gaya sebaris.
