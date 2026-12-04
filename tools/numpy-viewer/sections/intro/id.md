## Cara membuka file NPY atau NPZ secara online

Pilih atau letakkan file NumPy `.npy` atau `.npz`. File NPY menyimpan satu array, sedangkan file NPZ adalah arsip ZIP berisi array NPY. Gunakan pemilih array untuk beralih antar array bernama dalam file NPZ, termasuk arsip yang dibuat dengan `numpy.savez_compressed`.

## Periksa bentuk, tipe data, dan nilai array

Bentuk mencantumkan panjang setiap sumbu. Misalnya, `[6, 4]` berarti enam baris dan empat kolom. Tipe data (dtype) ditampilkan sebagaimana tersimpan dalam file. Gunakan pratinjau nilai untuk memeriksa sampel data, dengan indeks mulai dari nol dan sampel sesuai urutan penyimpanan C atau Fortran yang dinyatakan.

## Format dan tipe data yang didukung

Penampil membaca format NPY versi 1, 2, dan 3 serta menampilkan pratinjau bilangan bulat standar, bilangan floating-point, bilangan kompleks, boolean, dan teks dengan lebar tetap. Header array juga menyediakan metadata untuk array terstruktur dan array objek Python. Pratinjau nilai berjalan secara lokal dan menggunakan sebagian terbatas dari array yang dipilih. Objek Python yang diserialisasi dengan pickle tidak dibuka.

[Spesifikasi format NumPy NPY](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Dokumentasi arsip NumPy NPZ](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
