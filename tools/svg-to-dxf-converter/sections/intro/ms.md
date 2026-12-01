## Tukar garis luar SVG kepada DXF

Buka atau seret dan lepaskan fail vektor `.svg`, atau cuba contoh plat pemasangan. Semak pratonton dan saiz garis luar, pilih milimeter atau inci, kemudian pilih **Muat turun DXF**. Fail DXF ASCII mengandungi poligaris (polyline) yang boleh disunting. Buka fail dalam perisian CAD untuk menyediakan reka bentuk bagi mesin pemotong laser atau penghala CNC.

## Bagaimanakah skala SVG dikekalkan?

Penukar menggunakan saiz halaman SVG dan atribut `viewBox` untuk meletakkan geometri. Ukuran piksel dikira pada 96 piksel per inci. Sebagai contoh, garis luar selebar 96 piksel dieksport dengan lebar 25.4 mm atau 1 in. Apabila unit ditukar, nilai koordinat dan tetapan unit DXF berubah, sementara saiz fizikal kekal sama. Semak dimensi dalam perisian CAD atau perisian pemotongan sebelum memulakan kerja pemesinan.

## Apakah yang ditukar?

Laluan, segi empat tepat, bulatan, elips, garis dan poligon ditukar menjadi poligaris. Penukar menggunakan atribut `transform` SVG pada kumpulan dan mengekalkan garis luar yang tertutup. Lengkung dianggarkan menggunakan segmen garis lurus yang pendek supaya fail boleh dibuka dalam aplikasi yang menyokong poligaris. Pratonton memaparkan geometri tanpa warna, isian atau ketebalan garis asal SVG.

Tukar teks dan simbol terpaut kepada laluan dalam penyunting vektor sebelum membuka SVG. Penukar melangkau imej raster, kandungan yang menggunakan pemangkasan atau topeng, SVG yang bersarang dan bentuk yang kedudukannya ditetapkan melalui CSS. Untuk menyertakan geometri berasaskan CSS, eksport geometri itu sebagai laluan daripada penyunting anda. Gunakan [Pemapar DXF](../dxf-viewer/) untuk memeriksa lukisan yang dieksport, atau cuba [Penukar DXF kepada SVG](../dxf-to-svg-converter/) untuk penukaran sebaliknya.
