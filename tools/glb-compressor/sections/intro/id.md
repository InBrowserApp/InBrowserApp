## Kompres model GLB di browser

Buka atau seret file `.glb` yang memuat semua asetnya sendiri, pilih data yang ingin dikompres, lalu pilih **Kompres GLB**. Bandingkan ukuran file asli dan file terkompresi, lalu unduh versi yang lebih kecil. Jika pengaturan ini tidak bisa mengurangi ukuran file, simpan file asli. Model tetap di perangkat Anda.

**Kompres geometri** menggunakan Meshopt untuk data titik sudut dan indeks yang didukung. Cara penyimpanan data berubah, sementara nilai asli, jumlah segitiga, material, dan data animasi tetap sama. Ukuran file yang geometrinya sudah dikompres mungkin hanya bisa dikurangi sedikit lagi.

## Perkecil tekstur yang tertanam

**Konversi tekstur warna ke WebP** dapat memperkecil peta warna PNG dan JPEG yang tertanam. Turunkan **Kualitas tekstur** agar file lebih kecil, atau atur **Ukuran tekstur maksimum** untuk memperpendek sisi terpanjang tanpa mengubah proporsinya. Tekstur besar sering menempati sebagian besar ukuran file model yang mendetail.

Konversi ke WebP dapat mengubah detail gambar. Peta normal, tekstur data lainnya, dan tekstur warna dengan masker alfa tetap dalam format aslinya. Bandingkan hasilnya pada jarak dan pencahayaan yang akan Anda gunakan.

## Periksa kompatibilitas penampil

Hasil menunjukkan ekstensi kompresi yang ditambahkan. Untuk glTF 2.0, penampil perlu mendukung ekstensi yang digunakan file tersebut, seperti `EXT_meshopt_compression` atau `EXT_texture_webp`. Buka unduhan di [Penampil GLB / glTF](/tools/gltf-viewer/) untuk memeriksa model dan materialnya sebelum membagikannya.
