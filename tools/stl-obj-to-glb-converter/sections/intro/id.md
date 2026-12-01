## Konversi STL atau OBJ ke GLB

Pilih file STL atau OBJ, atau coba salah satu model contoh. Untuk OBJ bertekstur, pilih file OBJ, pustaka material MTL, dan tekstur PNG, JPEG, atau WebP secara bersamaan. Konverter membuat satu file glTF 2.0 biner yang menyematkan mesh, material yang didukung, dan gambar. Putar model pada pratinjau untuk memeriksa hasil, lalu pilih **Unduh GLB**. Seluruh proses konversi berlangsung di perangkat Anda.

Gunakan GLB jika Anda memerlukan satu file untuk situs web, presentasi, atau penampil 3D. STL umumnya menyimpan segitiga untuk pencetakan 3D. OBJ juga dapat menyimpan grup bernama, koordinat tekstur, dan referensi material. Konverter menyertakan fitur tersebut jika file pendampingnya tersedia.

## Sertakan material dan tekstur OBJ

Pertahankan nama file asli yang dirujuk oleh OBJ dan MTL. Gunakan **Buka folder** jika tekstur berada dalam subfolder atau jika beberapa tekstur memakai nama file yang sama. Jika Anda sudah membuka OBJ, gunakan **Tambahkan material dan tekstur** untuk menyertakan MTL dan gambar yang sesuai. OBJ tetap dapat dikonversi dengan material yang ditemukan meskipun ada file yang belum tersedia.

Konverter mempertahankan warna difus, opasitas, dan tekstur warna dasar yang didukung. Properti shader lama yang kompleks dapat terlihat berbeda di penampil glTF. Coba contoh OBJ bertekstur untuk melihat cara file model, material, dan gambar digabungkan menjadi satu GLB.

## Sesuaikan ukuran dan orientasi model

GLB menggunakan meter dan sumbu Y sebagai arah atas. STL dan OBJ tidak menetapkan satuan panjang standar untuk koordinatnya. Pilih **Satuan sumber** yang sesuai dengan aplikasi pengekspor model. Misalnya, STL yang digambar dengan lebar 50 dalam milimeter akan memiliki lebar 0,05 meter pada GLB. Setelan awal STL adalah milimeter dan sumbu Z ke atas, sedangkan setelan awal OBJ adalah meter dan sumbu Y ke atas.

Gunakan **Sumbu vertikal** jika model sumber menggunakan sumbu atas yang berbeda. Buka file yang diunduh di [Penampil GLB / glTF](../gltf-viewer/) untuk memeriksanya secara terpisah. Jika Anda perlu memeriksa atau memperbaiki mesh untuk pencetakan terlebih dahulu, gunakan [Perbaikan Mesh STL](../stl-mesh-repair/).
