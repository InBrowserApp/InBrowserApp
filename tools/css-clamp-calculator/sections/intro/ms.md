## Jana saiz CSS yang berubah secara lancar

Masukkan dua lebar port pandang dan saiz yang dikehendaki pada setiap lebar. Contohnya, tetapkan tajuk kepada `16px` pada port pandang `320px` dan `32px` pada `1280px`. Salin ungkapan `clamp()` yang dijana ke dalam sifat panjang seperti `font-size`, `padding` atau `gap`.

## Cara ungkapan clamp() berfungsi

CSS menggunakan nilai minimum, nilai pilihan dan nilai maksimum. Nilai pilihan menggabungkan bahagian tetap dengan bahagian `vw` untuk menginterpolasi antara dua titik hujung anda. Di luar julat itu, saiz kekal pada nilai titik hujung yang terdekat. Untuk mengecilkan saiz apabila port pandang melebar, tetapkan saiz akhir yang lebih kecil. Argumen CSS tetap meletakkan saiz yang lebih kecil secara angka dahulu.

## Pilih px atau rem

Gunakan `px` apabila anda mahu kedua-dua had dinyatakan dalam piksel. Pilih `rem` untuk had relatif kepada saiz fon akar laman anda dan masukkan saiz akar yang digunakan oleh reka bentuk anda. Dengan saiz akar `16px`, `24px` bersamaan `1.5rem`. Jika saiz fon akar halaman berubah, nilai sebenar dan ambang port pandang bagi ungkapan berasaskan rem juga boleh berubah.

## Semak hasil pada beberapa lebar

Gunakan peluncur pratonton atau masukkan lebar untuk menyemak saiz yang dikira dalam piksel. Bandingkan kedua-dua titik hujung dan satu port pandang di antaranya. Pratonton menggunakan saiz akar yang anda pilih. Untuk teks, uji ungkapan pada halaman anda pada pelbagai lebar dan tahap zum.
