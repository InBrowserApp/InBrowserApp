## Buka awan titik atau mesh PLY

Buka atau seret file `.ply` ke penampil untuk memeriksanya dalam 3D. Penampil membaca PLY teks berbasis ASCII serta PLY biner dengan urutan byte little-endian dan big-endian. Anda bisa memeriksa awan titik (point cloud) dari pemindaian dan mesh poligon yang diekspor dari perangkat lunak 3D. File tetap di perangkat Anda. Coba contoh medan berwarna untuk menjelajahi awan titik.

## Periksa titik, permukaan, dan warna

Seret untuk memutar tampilan. Gulir, cubit, atau rentangkan dua jari untuk memperbesar atau memperkecil. Pada awan titik, atur **Ukuran titik** agar titik yang berjauhan lebih mudah dilihat atau titik yang berdekatan bisa dibedakan. Pengaturan ini mengubah ukuran titik dalam pratinjau di layar. Untuk mesh, Anda bisa beralih ke rangka kawat atau mengukur jarak antara dua titik pada permukaan.

File PLY dapat menyimpan warna RGB tersendiri untuk setiap titik atau titik sudut mesh. Penampil menggunakan warna tersebut jika tersedia. Geometri PLY standar menyimpan koordinat dan dapat mendeskripsikan muka poligon yang menghubungkan titik sudut. Penampil membagi poligon tersebut menjadi segitiga untuk ditampilkan.

## Baca jumlah dan dimensi

**Titik** menunjukkan jumlah posisi dalam awan titik. Pada mesh, **Titik sudut** menunjukkan jumlah titik sudut dalam file dan **Segitiga** menunjukkan jumlah segitiga dalam mesh yang ditampilkan. Dimensi keseluruhan dihitung dari koordinat dalam file. PLY tidak memiliki satuan panjang standar. Gunakan satuan dari pemindai atau pengaturan ekspor untuk menafsirkan angkanya.

Untuk mesh yang disimpan sebagai STL, buka [Penampil STL](../stl-viewer/).
