## Cara mengubah height map menjadi normal map

Pilih gambar statis PNG, JPEG, atau WebP atau muat contoh ubin timbul. Gunakan peta ketinggian (height map) skala abu-abu dengan bagian tinggi yang lebih terang. Jika alur tampak menonjol saat dirender, balik ketinggian. Atur kekuatan dan periksa hasil pada ukuran asli sebelum mengunduh PNG.

Normal map mengubah pencahayaan permukaan tanpa menambah geometri. Nat dinding bata bisa tampak lebih dalam, tetapi siluet dinding tetap sama. Pada foto berwarna, kecerahan menentukan ketinggian. Cat, bayangan, dan pantulan bisa menimbulkan tonjolan yang tidak diinginkan.

## OpenGL atau DirectX?

Pilih **OpenGL (+Y)** jika arah positif kanal hijau menghadap ke atas seperti di Godot. Pilih **DirectX (−Y)** untuk arah sebaliknya. Jika pencahayaan tampak terbalik secara vertikal, ganti format atau balik kanal hijau saat mengimpor. Lakukan salah satu saja. Impor PNG sebagai normal map atau data nonwarna agar mesin render membaca kanal sebagai arah.

## Warna dan tepi gambar

Filter Sobel mengukur kemiringan di area 3 × 3 piksel. Pengaturan kekuatan mengubah skala kemiringan sebelum vektor dinormalisasi. Merah, hijau, dan biru menyimpan komponen X, Y, dan Z dalam ruang singgung (tangent space). Area datar berwarna biru keunguan dengan nilai RGB `128, 128, 255`. Browser membaca 8 bit per kanal dan memproses transparansi seolah gambar berada di atas latar hitam. PNG yang dihasilkan tidak transparan dan ukurannya sama dengan gambar asli.

Jika tekstur sudah bisa diulang tanpa sambungan yang terlihat, sambungkan tepi untuk mengambil sampel dari sisi seberang. Jika dinonaktifkan, filter mengulang piksel tepi terdekat. Sesuaikan [kecerahan dan kontras](../image-brightness-contrast/) terlebih dahulu atau periksa tekstur GPU di [penampil DDS dan KTX2](../dds-ktx2-viewer/).
