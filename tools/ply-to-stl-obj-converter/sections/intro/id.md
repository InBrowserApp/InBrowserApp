## Konversi PLY ke STL atau OBJ

Pilih **Buka file PLY** atau seret file `.ply` ASCII atau biner ke konverter. Pilih STL atau OBJ pada **Format keluaran**, lalu unduh file hasil konversi. Pilih **Coba contoh** untuk mengonversi jalur landai kecil dengan muka poligon. Anda dapat mengganti format keluaran dengan tetap menggunakan file yang sama. Konversi berlangsung secara lokal di browser.

## Pilih format yang sesuai dengan model

Gunakan STL jika mesh permukaan akan dibuka di aplikasi slicer. Konverter membagi muka poligon menjadi segitiga lalu menyimpannya sebagai STL biner. Jika file hanya berisi awan titik, gunakan OBJ untuk menyimpan titik dan buka hasilnya di penampil OBJ yang mendukung data titik. Jika Anda ingin mencetak model dari awan titik, buat mesh terlebih dahulu dengan alat rekonstruksi permukaan.

## Bagaimana dengan skala, vektor normal, dan warna?

Kedua format keluaran mempertahankan sumbu dan satuan koordinat file sumber. Jika PLY memakai milimeter, pilih milimeter saat mengimpor hasilnya di aplikasi lain. STL menggunakan koordinat berpresisi tunggal dan menyimpan muka beserta vektor normalnya. OBJ memuat geometri permukaan beserta vektor normal titik sudut yang tersedia di PLY. File hasil ekspor berisi data geometri. Untuk memeriksa warna, buka file asli di penampil. [Penampil PLY](../ply-viewer/)
