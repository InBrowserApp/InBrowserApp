## Konversi STEP atau STP ke Wavefront OBJ

Pilih **Buka file** atau seret dan letakkan model `.step` atau `.stp`. Untuk mengonversi rakitan, ekspor seluruh komponennya dalam satu file STEP terlebih dahulu. Pilih **Coba contoh** untuk mengonversi braket pemasangan, lalu unduh file `.obj` dan buka di aplikasi pemodelan 3D atau penampil daring. Konversi berlangsung secara lokal di browser. [Penampil OBJ](../obj-viewer/)

## Pertahankan posisi komponen, skala, dan sumbu

OBJ menyimpan koordinat tanpa informasi satuan. Konverter ini menggunakan milimeter, sehingga panjang sisi 60 mm menjadi 60 dalam koordinat OBJ. Pilih milimeter saat mengimpor file atau sesuaikan skala jika proyek Anda menggunakan meter. Konversi mempertahankan sumbu model STEP beserta posisi komponennya. Jika aplikasi meminta sumbu yang mengarah ke atas saat mengimpor, pilih sesuai orientasi model sumber.

## Data yang dipertahankan di OBJ

Konverter membagi permukaan CAD yang didukung menjadi segitiga, menyimpan komponen yang diekspor sebagai objek bernama, dan menyertakan vektor normal pada titik sudut jika tersedia. Permukaan melengkung diwakili oleh segitiga, jadi simpan file STEP untuk mengedit dan mengukur geometri CAD asli. File `.obj` berisi data geometri. Untuk menyimpan warna badan dan bidang yang didukung dalam satu file, gunakan konverter GLB. [Konverter STEP ke GLB](../step-to-glb-converter/)
