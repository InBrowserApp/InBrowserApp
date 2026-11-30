## Tukar STEP atau STP kepada GLB

Pilih **Buka fail** atau seret dan lepaskan model `.step` atau `.stp` ke penukar. Penukaran dilakukan dalam pelayar dan fail kekal pada peranti anda. Eksport pemasangan bersama semua komponennya dalam satu fail STEP. Pilih **Cuba contoh** untuk menukar model pendakap pemasangan, kemudian pilih **Muat turun GLB** dan buka hasilnya dalam [Pemapar GLB / glTF](../gltf-viewer/).

## Semak skala dan orientasi

GLB ialah satu fail glTF binari yang mengandungi adegan 3D untuk pemapar web dan aplikasi lain. GLB menggunakan unit meter, jadi tepi sepanjang 60 mm dalam model STEP menjadi 0.06 m dalam GLB. Penukar memetakan paksi Z daripada STEP kepada paksi Y yang menghala ke atas mengikut aturan glTF. Kedudukan relatif antara komponen dikekalkan.

## Kandungan yang dikekalkan dalam GLB

Penukar membahagikan permukaan CAD yang disokong kepada segi tiga, mengekalkan setiap komponen sebagai jejaring berasingan dan memindahkan warna jasad dan muka yang disokong. Permukaan melengkung menjadi jejaring yang menyerupai bentuk asalnya. Simpan fail STEP untuk menyunting atau mengukur permukaan CAD asal.

Untuk memeriksa model CAD sebelum penukaran, buka model itu dalam [Pemapar STEP](../step-viewer/). Untuk perisian penghiris yang menerima STL, gunakan [Penukar STEP kepada STL](../step-to-stl-converter/).
