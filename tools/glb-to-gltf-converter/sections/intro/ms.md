## Tukar GLB kepada fail glTF yang berasingan

Buka model glTF 2.0 binari dengan sambungan `.glb` atau cuba contoh bertekstur. Pilih **Muat turun ZIP glTF** untuk menyimpan fail `.gltf` yang boleh dibaca, penimbal `.bin` jika ada dan imej tekstur yang diekstrak. Ekstrak pakej ZIP sebelum membuka glTF dalam penyunting atau pemapar. Simpan fail dan folder tekstur bersama-sama supaya model dapat mencari sumbernya.

glTF dengan fail berasingan berguna untuk memeriksa JSON adegan, menggantikan tekstur, atau menyunting serta menjejak versi setiap aset. Penukaran mengekalkan adegan asal, bahan, animasi dan rujukan sambungan. Geometri binari dan data jejaring termampat kekal dalam format asal. Semua proses berlaku dalam pelayar anda.

## Ekstrak imej tekstur satu demi satu

Bahagian **Tekstur yang diekstrak** menyenaraikan imej yang disimpan dalam GLB. Pilih **Muat turun** di sebelah imej untuk menyimpannya secara berasingan. Alat ini mengekalkan bait dan pengekodan asal imej, termasuk PNG dan JPEG yang lazim serta format yang disokong melalui sambungan glTF seperti WebP atau KTX2. Imej KTX2 boleh dimuat turun untuk penyunting yang serasi walaupun pelayar tidak dapat memaparkan lakaran kecilnya.

Tekstur yang dirujuk sebagai fail luaran disenaraikan secara berasingan. Kekalkan lokasi relatif asal fail tersebut berbanding dengan glTF yang dieksport. Model juga boleh menggunakan warna bahan biasa tanpa sebarang imej.

## Buka glTF yang dieksport bersama fail berkaitan

Buka fail `.gltf` bersama-sama penimbal `.bin` dan teksturnya dalam [Pemapar GLB / glTF](../gltf-viewer/), atau pilih folder yang telah diekstrak jika tekstur berada dalam subfolder. Contohnya, GLB dengan geometri terbenam dan satu tekstur PNG menghasilkan dokumen glTF, penimbal geometri binari dan satu fail tekstur. Gunakan [Penukar glTF kepada GLB](../gltf-to-glb-converter/) untuk membungkus semula fail berasingan menjadi satu GLB. [Format fail glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
