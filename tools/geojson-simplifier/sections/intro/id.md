## Cara menyederhanakan file GeoJSON

Buka file GeoJSON dengan koordinat bujur dan lintang WGS 84. Atur persentase simpul yang dapat dihapus untuk dipertahankan, lalu terapkan. Beralih antara Asli dan Disederhanakan di peta, bandingkan jumlah simpul dan ukuran file yang ditampilkan, lalu unduh hasilnya. Menyederhanakan garis dan batas poligon dapat membuat file lebih mudah dimuat di peta web.

## Arti persentase

Persentase berlaku untuk simpul yang dapat dihapus. Misalnya, 35% meminta alat mempertahankan sekitar 35% simpul yang dapat dihapus. Ujung garis dan persimpangan yang harus dipertahankan dapat membuat persentase dari total simpul lebih tinggi. Batas bersama yang selaras disederhanakan bersama. Proses berupaya mempertahankan setiap fitur poligon, meskipun lubang kecil dan bagian fitur multibagian dapat kehilangan detail.

## Apa yang dipertahankan dalam GeoJSON

Alat mempertahankan ID fitur, properti, dan koordinat titik. Garis dan poligon yang disederhanakan menggunakan bujur dan lintang, jadi gunakan file asli jika membutuhkan elevasi pada bentuk tersebut. Bandingkan hasil pada skala tampilan yang diinginkan sebelum menggunakan persentase rendah. File asli, pratinjau peta, dan konversi tetap berada di browser Anda.
