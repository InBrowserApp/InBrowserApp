## Ubah GLB menjadi file glTF terpisah

Buka model glTF 2.0 biner berekstensi `.glb` atau coba contoh bertekstur. Pilih **Unduh ZIP glTF** untuk menyimpan file `.gltf` yang dapat dibaca, buffer `.bin` jika tersedia, serta gambar tekstur yang diekstrak. Ekstrak paket ZIP sebelum membuka glTF di editor atau penampil. Simpan file dan folder tekstur bersama-sama agar model dapat menemukan asetnya.

glTF dengan file terpisah berguna jika Anda ingin memeriksa JSON adegan, mengganti tekstur, atau mengedit dan melacak versi tiap aset. Konversi mempertahankan adegan, material, animasi, dan referensi ekstensi asli. Geometri biner dan data mesh terkompresi tetap dalam format asli. Semua proses berlangsung di browser.

## Ekstrak gambar tekstur satu per satu

Bagian **Tekstur yang diekstrak** mencantumkan gambar yang tersimpan di dalam GLB. Pilih **Unduh** di sebelah gambar untuk menyimpannya secara terpisah. Alat ini mempertahankan data biner dan pengodean asli gambar, termasuk PNG dan JPEG yang umum serta format yang didukung lewat ekstensi glTF seperti WebP atau KTX2. Anda dapat mengunduh gambar KTX2 untuk editor yang mendukungnya meskipun browser tidak dapat menampilkan gambar mini.

Tekstur yang hanya dirujuk sebagai file eksternal dicantumkan secara terpisah. Pertahankan lokasi relatif asli file tersebut terhadap glTF hasil ekspor. Model juga dapat menggunakan warna material polos tanpa gambar.

## Buka glTF hasil ekspor beserta file pendampingnya

Buka file `.gltf` beserta buffer `.bin` dan teksturnya di [Penampil GLB / glTF](../gltf-viewer/), atau pilih folder yang sudah diekstrak jika tekstur berada dalam subfolder. Misalnya, GLB dengan geometri tersemat dan satu tekstur PNG akan menghasilkan dokumen glTF, buffer geometri biner, dan satu file tekstur. Gunakan [Konverter glTF ke GLB](../gltf-to-glb-converter/) untuk mengemas kembali file terpisah menjadi satu GLB. [Format file glTF 2.0](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html)
