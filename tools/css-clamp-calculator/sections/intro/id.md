## Buat ukuran CSS yang menyesuaikan lebar viewport

Masukkan dua lebar viewport dan ukuran yang diinginkan pada masing-masing lebar. Misalnya, atur ukuran judul menjadi `16px` pada viewport `320px` dan `32px` pada `1280px`. Salin ekspresi `clamp()` ke properti yang menerima nilai panjang, seperti `font-size`, `padding`, atau `gap`.

## Cara kerja ekspresi clamp()

CSS menggunakan nilai minimum, nilai pilihan, dan nilai maksimum. Nilai pilihan menggabungkan bagian tetap dengan bagian bersatuan `vw` untuk menginterpolasi ukuran di antara titik awal dan akhir. Di luar rentang tersebut, ukuran mengikuti titik terdekat. Agar ukuran mengecil saat viewport melebar, gunakan ukuran akhir yang lebih kecil. Ukuran yang lebih kecil tetap menjadi argumen pertama dalam ekspresi CSS.

## Pilih px atau rem

Gunakan `px` untuk menyatakan kedua batas dalam piksel. Pilih `rem` untuk menetapkan batas relatif terhadap ukuran font elemen akar situs Anda, lalu masukkan ukuran font yang digunakan desain Anda. Dengan ukuran font elemen akar `16px`, `24px` setara dengan `1.5rem`. Jika ukuran font elemen akar berubah, nilai aktual dan batas lebar viewport pada ekspresi berbasis rem juga dapat berubah.

## Periksa hasil pada beberapa lebar

Geser pengatur pratinjau atau masukkan lebar untuk melihat ukuran hasil dalam piksel. Bandingkan kedua titik dan satu lebar di antaranya. Pratinjau menggunakan ukuran font elemen akar yang Anda atur. Untuk teks, uji ekspresi di halaman Anda pada berbagai lebar dan tingkat zum.
