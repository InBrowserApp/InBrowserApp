## Ubah foto menjadi titik hitam putih

Pilih PNG, JPEG, atau WebP diam, atau coba contoh. Mulai dari **100%** untuk mempertahankan gradasi pada wajah dan langit. Kurangi kekuatan untuk garis tepi logo yang lebih bersih. Pada **0%**, satu ambang kecerahan mengubah setiap piksel menjadi hitam atau putih.

Bandingkan hasil dengan gambar asli dan beralih ke ukuran sebenarnya untuk memeriksa pola titik. Pratinjau yang disesuaikan mungkin tampak abu-abu karena browser menggabungkan titik yang berdekatan saat penskalaan. Unduh PNG untuk mempertahankan dimensi piksel asli.

## Cara kerja dithering Floyd–Steinberg

Setiap piksel digabungkan di atas latar putih dan diubah menjadi nilai kecerahan. Nilai hitam atau putih terdekat menggantikannya. Pada kekuatan penuh, selisihnya diteruskan ke empat piksel tetangga yang belum diproses. Piksel di kanan menerima 7/16, sedangkan tiga piksel di bawah menerima 3/16, 5/16, dan 1/16 dari kiri ke kanan.

Misalnya, bidang abu-abu sedang menjadi campuran titik hitam dan putih. Dari jauh, pola ini memberi kesan nada menengah meskipun hasilnya hanya mengandung dua warna.

## Menyiapkan gambar untuk e-paper atau cetak termal

[Ubah ukuran gambar](/tools/image-resizer/) terlebih dahulu sesuai resolusi perangkat. Untuk layar 800 × 480, siapkan gambar 800 × 480 sebelum menerapkan dithering. Mengubah ukuran setelahnya dapat mengaburkan pola dan memunculkan kembali warna abu-abu.

PNG menggunakan piksel hitam dan putih yang tidak transparan. Pengkodean file dapat menggunakan lebih dari satu bit per piksel. Jika perangkat lunak memerlukan BMP 1-bit, buka PNG yang diunduh di [konverter BMP](/tools/image-to-bmp-converter/) dan pilih opsi 1-bit.
