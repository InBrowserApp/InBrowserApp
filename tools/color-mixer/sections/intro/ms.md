## Cara mencampurkan dua warna

Pilih dua warna atau tampal kod HEX bagi setiap warna. Kedua-dua kod `#09F` dan `0099FF` menghasilkan warna biru yang sama. Gerakkan peluncur untuk menetapkan peratus warna kedua atau pilih sampel warna untuk mencuba nisbah yang tersedia. Pada 0% anda mendapat warna pertama, manakala pada 100% anda mendapat warna kedua.

Untuk mencerahkan latar belakang butang, campurkan warna jenama anda dengan putih. Cuba tambahkan hitam untuk mendapatkan tona yang lebih gelap. Semak kontras antara teks dengan latar belakang sebelum menggunakan warna tersebut.

## Mengapa kaedah campuran mempengaruhi hasilnya?

Kaedah **sRGB** mengira purata berwajaran bagi nilai yang telah dikodkan untuk setiap saluran merah, hijau dan biru. Campuran 50% `#FF0000` dan 50% `#0000FF` menghasilkan `#800080` selepas pembundaran. Ini cara mudah untuk mencari titik tengah antara dua kod RGB.

Kaedah **sRGB linear** menukarkan nilai setiap saluran kepada keamatan cahaya sebelum warna dicampurkan, kemudian mengekodkan semula hasilnya. Campuran hitam dan putih dalam bahagian yang sama menghasilkan `#BCBCBC` dalam sRGB linear dan `#808080` dalam sRGB biasa. Perbezaannya paling ketara apabila kedua-dua warna asal jauh berbeza.

## Nilai manakah yang patut disalin?

HEX dan RGB mewakili warna legap yang sama dengan nilai yang dibundarkan kepada 8 bit bagi setiap saluran. Salin ungkapan CSS jika anda mahu mengubah kaedah dan nisbah campuran kemudian. Contohnya, `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` mencampurkan tiga bahagian merah dengan satu bahagian biru. CSS boleh mengekalkan nilai pecahan bagi setiap saluran sehingga warna dipaparkan.

Alat ini mencampurkan warna legap pada skrin. Hasil campuran cat bergantung pada pigmen dan pencahayaan, jadi nisbah yang sama mungkin memberikan warna yang berbeza di atas kertas.
