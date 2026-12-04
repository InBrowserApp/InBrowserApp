## Cara membuka fail NPY atau NPZ dalam talian

Pilih fail NumPy `.npy` atau `.npz`, atau seret dan lepaskan fail ke pemapar. Fail NPY menyimpan satu tatasusunan. Fail NPZ ialah arkib ZIP yang mengandungi tatasusunan NPY. Gunakan pemilih tatasusunan untuk beralih antara tatasusunan bernama dalam fail NPZ, termasuk arkib yang dicipta dengan `numpy.savez_compressed`.

## Semak bentuk, jenis data dan nilai tatasusunan

Bentuk (`shape`) menyenaraikan panjang setiap paksi. Contohnya, `[6, 4]` bermaksud enam baris dan empat lajur. Jenis data (`dtype`) dipaparkan sebagaimana ia disimpan dalam fail. Gunakan pratonton nilai untuk menyemak sampel data. Indeks bermula pada sifar, dan nilai dipaparkan mengikut tertib yang dinyatakan dalam fail, iaitu C mengikut baris atau Fortran mengikut lajur.

## Format dan jenis data yang disokong

Pemapar membaca format NPY versi 1, 2 dan 3 serta menyediakan pratonton integer standard, nombor titik apung, nombor kompleks, nilai Boolean dan teks lebar tetap. Pengepala tatasusunan turut menyediakan metadata untuk tatasusunan berstruktur dan tatasusunan objek Python. Pratonton nilai dijana secara setempat menggunakan sebahagian sahaja daripada tatasusunan yang dipilih. Objek Python yang disirikan dengan pickle tidak dibuka.

[Spesifikasi format NumPy NPY](https://numpy.org/doc/stable/reference/generated/numpy.lib.format.html) · [Dokumentasi arkib NumPy NPZ](https://numpy.org/doc/stable/reference/generated/numpy.savez.html)
