## Gabungkan komponen 3MF menjadi satu rakitan

Pilih **Gabungkan komponen**, lalu buka satu atau beberapa file `.3mf`. Alat mengelompokkan objek yang sudah ditempatkan ke dalam satu rakitan 3MF serta mempertahankan posisi, rotasi, dan ukurannya. Misalnya, komponen yang disusun agar saling pas di aplikasi CAD akan tetap tersusun demikian dalam file baru. Pilih **Unduh 3MF** untuk menyimpan rakitan. Coba contoh untuk melihat langkah-langkahnya dengan beberapa komponen.

## Pisahkan 3MF menjadi file komponen individual

Pilih **Pisahkan komponen** dan buka file 3MF. Setiap objek yang ditempatkan dalam susunan cetak (`build`) menjadi file terpisah. Jika susunan cetak hanya berisi satu rakitan yang terdiri dari beberapa komponen, alat memisahkan komponen langsung rakitan itu dan mempertahankan posisi serta orientasi akhirnya. Jika objek yang sama ditempatkan beberapa kali, tiap penempatan dapat diunduh terpisah. Mesh yang disimpan sebagai satu objek tetap utuh. Simpan setiap komponen secara terpisah atau pilih **Unduh ZIP komponen** untuk menyimpan semuanya.

## Pertahankan ukuran, penempatan, dan material

File hasil ekspor menggunakan milimeter dan mempertahankan ukuran fisik model sumber. Misalnya, komponen selebar 1 inci memiliki lebar 25,4 mm setelah diekspor. Alat mempertahankan geometri mesh, penempatan komponen, dan sumber daya material 3MF yang didukung, seperti warna dasar dan tekstur. Atur profil slicer dan pengaturan printer saat mengimpor hasilnya. Semua proses berlangsung di perangkat Anda.

Gunakan [Penampil 3MF](../3mf-viewer/) untuk memeriksa rakitan yang diekspor atau satu komponen. [Spesifikasi format 3MF](https://3mf.io/spec/) · [Panduan komponen dan objek di PrusaSlicer](https://help.prusa3d.com/article/split-to-objects-parts_1751)
