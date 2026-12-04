## Buka tekstur DDS atau KTX2

Pilih **Buka tekstur** atau jatuhkan file `.dds` atau `.ktx2` ke penampil. Bilah alat menampilkan dimensi asli dalam piksel dan pengodean tekstur. Pilih **Coba contoh** untuk melihat tekstur dengan area transparan dan semitransparan. File Anda diproses secara lokal di browser.

## Periksa warna dan transparansi

**Warna** menampilkan gambar dasar dengan area transparan di atas pola papan catur, sehingga latar belakang atau tepi yang tidak diharapkan pada sprite game atau aset 3D mudah terlihat. Pilih **Alfa** untuk melihat nilai opasitas secara terpisah. Hitam menunjukkan piksel sepenuhnya transparan, putih menunjukkan piksel sepenuhnya tidak transparan, dan abu-abu menunjukkan opasitas sebagian. Tekstur tanpa transparansi tampak putih dalam tampilan ini.

## Format DDS dan KTX2 apa yang dapat dipratinjau?

Penampil mendukung tekstur DDS 2D standar yang dikodekan sebagai DXT1 (BC1), DXT3 (BC2), DXT5 (BC3), atau BGRA8 tanpa kompresi. Untuk KTX2, format yang didukung adalah Basis Universal ETC1S, Basis Universal UASTC, dan RGBA8. DDS (DirectDraw Surface) umum digunakan dalam game. KTX2 (Khronos Texture 2) digunakan untuk aset grafis, termasuk tekstur yang disertakan dalam model glTF.

Pratinjau menampilkan tingkat gambar dengan resolusi penuh. Cubemap, array tekstur, tekstur volume, dan pengodean lain seperti DDS BC7 dan KTX2 HDR tidak didukung. Penampilan memerlukan WebGL 2. Tekstur DDS terkompresi juga memerlukan dukungan kompresi tekstur S3TC di browser.
