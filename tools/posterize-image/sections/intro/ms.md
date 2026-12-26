## Cara menerapkan kesan poster pada foto

Pilih imej PNG, JPEG atau WebP atau cuba contoh yang disediakan. Untuk poster atau rujukan melukis, mulakan dengan **4 aras setiap saluran**. Cuba 2 untuk menonjolkan bentuk atau 8 untuk mengekalkan butiran wajah. Bandingkan hasilnya dengan foto asal pada saiz sebenar sebelum memuat turun.

## Berapa banyak warna yang terhasil?

Nilai merah, hijau dan biru masing-masing dibundarkan kepada aras terdekat. Dengan 4 aras, setiap saluran boleh bernilai 0, 85, 170 atau 255. Contoh perubahan satu piksel RGB: `(60, 150, 220)` → `(85, 170, 255)`. Bagi piksel legap, 4 aras setiap saluran menghasilkan **sehingga 64 warna RGB**, manakala 2 aras menghasilkan sehingga 8 warna.

Untuk menghasilkan titik hitam dan putih, cuba [dithering imej](../image-dithering/). Untuk mendapatkan laluan yang boleh disunting, [tukar imej kepada vektor](../image-vectorizer/).

Fail PNG mengekalkan dimensi piksel dan ketelusan asal. Bagi piksel separa lut sinar, pembundaran oleh pelayar boleh mengubah sedikit nilai RGB tanpa mengubah nilai alfa.
