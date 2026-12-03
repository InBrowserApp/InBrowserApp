## Buka file NetCDF Classic

Pilih **Buka file NetCDF** atau letakkan file `.nc` pada penampil. CDF-1 dan CDF-2 adalah format umum untuk data ilmiah berbentuk grid tentang cuaca, laut, dan bidang lainnya. Gunakan **Coba contoh** untuk menjelajahi sekumpulan kecil pengamatan laut. Penampil membaca header file dan pratinjau singkat nilai secara lokal di browser Anda.

## Periksa variabel, dimensi, dan atribut

Di **Variabel**, pilih variabel untuk melihat tipe data, urutan dimensi, bentuk, dan atributnya. Satuan dan deskripsi sering disimpan sebagai atribut. Di **Dimensi**, lihat panjang setiap dimensi dan kenali dimensi tidak terbatas, seperti sumbu waktu yang dapat bertambah saat pengamatan ditambahkan. Buka **Atribut global** untuk melihat informasi tentang seluruh file, seperti judul, sumber, dan konvensi.

## Menafsirkan nilai tersimpan

**Nilai tersimpan** menampilkan sampel dari awal variabel sesuai urutan dalam file. Nilai ditampilkan sebagaimana disimpan. Untuk variabel yang dikemas, atributnya dapat menjelaskan cara menafsirkan angka tersimpan menggunakan `scale_factor`, `add_offset`, dan `_FillValue`. Penampil ini membaca pengodean CDF-1 dan CDF-2 dari NetCDF Classic. NetCDF-4 dan CDF-5 menggunakan pengodean yang berbeda.
