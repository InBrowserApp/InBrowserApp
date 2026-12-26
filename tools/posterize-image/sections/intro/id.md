## Cara membuat efek poster pada foto

Pilih gambar PNG, JPEG, atau WebP atau coba contoh yang tersedia. Untuk poster atau acuan melukis, mulailah dengan **4 tingkat per kanal**. Coba 2 untuk menonjolkan bentuk atau 8 untuk mempertahankan detail wajah. Bandingkan dengan foto asli pada ukuran sebenarnya sebelum mengunduh.

## Berapa banyak warna yang dihasilkan?

Nilai merah, hijau, dan biru masing-masing dibulatkan ke tingkat terdekat. Dengan 4 tingkat, setiap kanal dapat bernilai 0, 85, 170, atau 255. Contoh perubahan satu piksel RGB: `(60, 150, 220)` → `(85, 170, 255)`. Pada piksel yang sepenuhnya opak, 4 tingkat per kanal menghasilkan **hingga 64 warna RGB**, sedangkan 2 tingkat menghasilkan hingga 8 warna.

Untuk membuat titik hitam dan putih, coba [dithering gambar](../image-dithering/). Untuk membuat jalur yang bisa diedit, gunakan [vektorisasi gambar](../image-vectorizer/).

PNG mempertahankan dimensi piksel dan transparansi asli. Pembulatan oleh browser dapat sedikit mengubah nilai RGB piksel semitransparan tanpa mengubah nilai alfa.
