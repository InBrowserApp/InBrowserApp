## Cara menyongsangkan warna imej

Pilih PNG, JPEG atau WebP pegun, letakkannya di sini atau tampal imej daripada papan keratan. Bandingkan imej asal dengan negatif, kemudian muat turun PNG warna tersongsang pada dimensi piksel asal. Pemprosesan kekal dalam pelayar.

Gunakannya untuk menukar tangkap layar gelap kepada cetakan cerah, menyongsangkan warna lukisan garisan hitam putih atau pratonton negatif hitam putih yang diimbas. Setiap warna berubah. Untuk mengubah satu warna sahaja, gunakan [Pengganti Warna Imej](/ms/tools/image-color-replacer/).

## Apa berlaku kepada setiap piksel?

Bagi setiap saluran merah, hijau dan biru, tolak nilai 8-bitnya daripada 255. Hitam menjadi putih, merah menjadi sian dan `RGB(32, 100, 220)` menjadi `RGB(223, 155, 35)`. Orientasi imej kekal sama.

Kelegapan kekal sama. Kawasan lutsinar sepenuhnya kekal tidak kelihatan. Penukaran warna pelayar dan pembundaran pada tepi separa lutsinar boleh mengubah sedikit nilai RGB. PNG mengandungi piksel yang dirender. Metadata kamera asal tidak disalin.

## Bolehkah negatif filem dijadikan positif?

Menyongsangkan imbasan monokrom menghasilkan imej positif. Filem warna sering mempunyai topeng jingga yang tidak dapat dibetulkan dengan penyongsangan mudah. Untuk imbasan monokrom dengan warna hitam pudar, laraskan [kecerahan dan kontras](/ms/tools/image-brightness-contrast/) selepas penyongsangan.

Gunakan fail sehingga 64 MiB dan 12 megapiksel, dengan setiap sisi tidak melebihi 8192 piksel. Untuk fail lebih besar, [ubah saiz imej](/ms/tools/image-resizer/) dahulu.
