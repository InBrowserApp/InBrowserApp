## Konversi STEP atau STP ke GLB

Pilih **Buka file** atau seret model `.step` atau `.stp` ke konverter. Konversi berlangsung di browser dan file tetap di perangkat Anda. Ekspor rakitan beserta semua komponennya dalam satu file STEP. Pilih **Coba contoh** untuk mengonversi braket pemasangan, lalu pilih **Unduh GLB** dan buka hasilnya di [Penampil GLB / glTF](../gltf-viewer/).

## Periksa skala dan orientasi

GLB adalah satu file glTF biner yang memuat adegan 3D untuk penampil web dan aplikasi lain. GLB menggunakan satuan meter, jadi sisi sepanjang 60 mm pada model STEP menjadi 0,06 m pada GLB. Konverter memetakan sumbu Z dari STEP ke sumbu Y yang mengarah ke atas sesuai konvensi glTF. Posisi setiap komponen terhadap komponen lain tetap sama.

## Data yang dipertahankan di GLB

Konverter membagi permukaan CAD yang didukung menjadi segitiga, menyimpan setiap komponen sebagai mesh terpisah, dan mempertahankan warna badan dan bidang yang didukung. Permukaan melengkung diubah menjadi mesh yang mendekati bentuk aslinya. Simpan file STEP untuk mengedit atau mengukur permukaan CAD asli.

Untuk memeriksa model CAD sebelum konversi, buka di [Penampil STEP](../step-viewer/). Untuk aplikasi slicer yang menerima STL, gunakan [Konverter STEP ke STL](../step-to-stl-converter/).
