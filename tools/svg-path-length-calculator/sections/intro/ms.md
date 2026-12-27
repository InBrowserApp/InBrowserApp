## Cara mengukur laluan SVG

Salin teks dalam atribut `d` satu elemen `<path>` dan tampal tanpa petikan. Pelayar menganggarkan panjang dalam unit pengguna SVG setempat dengan `getTotalLength()`. Pratonton diskalakan agar muat tanpa mengubah ukuran. Kotak sempadan memberikan batas geometri sebelum lebar lejang, penanda dan transformasi.

Cuba `M0 0 H3 V4 Z`. Dua sisi pertama berukuran 3 dan 4 unit. Arahan penutup `Z` menambah pepenjuru 5 unit lalu perimeter menjadi 12. Buang `Z` dan panjang menjadi 7.

## Cari titik sepanjang lengkung

Gerakkan peluncur untuk meletakkan penanda pada peratus jarak keseluruhan. Pada 50% segi tiga tertutup, penanda 6 unit dari mula pada `(3, 3)`. Pada lengkung Bézier, separuh jarak mungkin berbeza daripada titik parameter 0.5. Pelayar menggunakan `getPointAtLength()`. Arahan gerak baharu memulakan sublaluan berasingan. Jurang tidak menambah panjang maka penanda boleh melompat.

## Gunakan panjang untuk animasi lejang

Bagi satu laluan berterusan, tetapkan `stroke-dasharray` dan `stroke-dashoffset` kepada panjang disalin lalu animasikan ofset ke sifar dengan [bingkai utama CSS](/ms/tools/css-animation-generator/). Gunakan nilai tanpa unit. Jika elemen menetapkan `pathLength`, gunakan skala itu untuk nilai sempang. Setiap sublaluan memulakan semula corak sempang.

Laluan sama boleh kelihatan lebih besar atau kecil mengikut viewBox, saiz CSS dan transformasi. Unit pengguna tidak semestinya piksel skrin. Semak karya lengkap dalam [pemapar SVG](/ms/tools/svg-viewer/). Anggaran lengkung dan lengkok mungkin berbeza sedikit antara pelayar.
