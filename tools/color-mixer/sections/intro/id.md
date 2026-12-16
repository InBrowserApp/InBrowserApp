## Cara mencampur dua warna

Pilih dua warna atau tempel kode HEX masing-masing. Kode `#09F` dan `0099FF` menghasilkan warna biru yang sama. Gunakan penggeser untuk mengatur porsi warna kedua atau pilih sampel warna untuk mencoba rasio yang tersedia. Pada 0% Anda mendapatkan warna pertama, sedangkan pada 100% Anda mendapatkan warna kedua.

Untuk membuat latar tombol lebih terang, campurkan warna merek Anda dengan putih. Untuk warna yang lebih gelap, coba tambahkan hitam. Periksa kontras antara teks dan latar sebelum menggunakan hasilnya.

## Mengapa metode pencampuran memengaruhi hasil?

Metode **sRGB** menghitung rata-rata tertimbang dari nilai yang sudah dikodekan untuk setiap kanal merah, hijau, dan biru. Campuran 50% `#FF0000` dan 50% `#0000FF` menghasilkan `#800080` setelah pembulatan. Ini cara praktis untuk mencari titik tengah antara dua kode RGB.

Metode **sRGB linear** mengubah nilai setiap kanal menjadi intensitas cahaya sebelum pencampuran, lalu mengodekan kembali hasilnya. Campuran hitam dan putih dengan porsi yang sama menghasilkan `#BCBCBC` pada sRGB linear dan `#808080` pada sRGB biasa. Perbedaannya paling mudah terlihat ketika kedua warna sangat berbeda.

## Nilai mana yang perlu disalin?

HEX dan RGB menyatakan warna solid yang sama dengan nilai yang dibulatkan menjadi 8 bit per kanal. Salin ekspresi CSS jika Anda ingin mengubah metode dan rasio pencampuran nanti. Misalnya, `color-mix(in srgb, #FF0000 75%, #0000FF 25%)` mencampur tiga bagian merah dengan satu bagian biru. CSS dapat mempertahankan nilai pecahan tiap kanal hingga warna ditampilkan.

Alat ini mencampur warna layar tanpa transparansi. Hasil pencampuran cat bergantung pada pigmen dan pencahayaan, sehingga rasio yang sama bisa tampak berbeda di atas kertas.
