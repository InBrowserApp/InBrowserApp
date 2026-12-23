## Cara membalikkan warna gambar

Pilih PNG, JPEG, atau WebP diam, letakkan di sini, atau tempel gambar dari clipboard. Bandingkan gambar asli dengan negatif, lalu unduh PNG warna terbalik dengan dimensi piksel asli. Pemrosesan tetap di browser.

Gunakan untuk mengubah tangkapan layar gelap menjadi cetakan terang, membalikkan warna gambar garis hitam putih, atau melihat negatif hitam putih yang dipindai. Setiap warna berubah. Untuk mengubah satu warna saja, gunakan [Pengganti Warna Gambar](/id/tools/image-color-replacer/).

## Apa yang terjadi pada setiap piksel?

Untuk setiap kanal merah, hijau, dan biru, kurangi nilai 8-bitnya dari 255. Hitam menjadi putih, merah menjadi sian, dan `RGB(32, 100, 220)` menjadi `RGB(223, 155, 35)`. Orientasi gambar tetap sama.

Opasitas tetap sama. Area transparan sepenuhnya tetap tak terlihat. Konversi warna browser dan pembulatan di tepi semitransparan dapat sedikit mengubah nilai RGB. PNG berisi piksel hasil render. Metadata kamera asli tidak disalin.

## Bisakah negatif film diubah menjadi positif?

Membalikkan hasil pindai monokrom menghasilkan gambar positif. Film warna sering memiliki masker oranye yang tidak dapat diperbaiki dengan pembalikan sederhana. Untuk hasil pindai monokrom dengan warna hitam pudar, atur [kecerahan dan kontras](/id/tools/image-brightness-contrast/) setelah pembalikan.

Gunakan file hingga 64 MiB dan 12 megapiksel, dengan setiap sisi maksimal 8192 piksel. Untuk file lebih besar, [ubah ukuran gambar](/id/tools/image-resizer/) terlebih dahulu.
