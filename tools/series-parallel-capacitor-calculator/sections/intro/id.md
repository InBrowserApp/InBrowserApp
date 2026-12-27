## Cara menghitung kapasitansi ekuivalen

Masukkan nilai yang tertera pada setiap kapasitor dan pilih satuannya. Tambahkan baris untuk setiap komponen tambahan. Kedua hasil diperbarui bersamaan sehingga Anda dapat membandingkan dua cara menghubungkan komponen yang sama. Jika kapasitor keramik bertanda `104`, [kalkulator kode kapasitor](../capacitor-code-calculator/) menerjemahkannya menjadi 100 nF.

Sebagai contoh, 100 nF sama dengan 0,1 µF karena 1 µF sama dengan 1000 nF. Hubungkan kedua kapasitor secara seri untuk mendapatkan **50 nF**, atau secara paralel untuk mendapatkan **200 nF**. Ini berguna saat memilih komponen untuk [rangkaian pewaktu RC](../rc-time-constant-calculator/).

## Rumus mana yang digunakan?

Gunakan satuan yang sama untuk semua nilai saat menghitung secara manual.

- **Seri** membentuk satu jalur tanpa cabang di antara kapasitor. Jumlahkan kebalikan setiap kapasitansi lalu ambil kebalikan jumlahnya. Untuk dua kapasitor, `C = C1 × C2 / (C1 + C2)`. Hasilnya lebih kecil daripada kapasitor terkecil.
- **Paralel** menghubungkan setiap kapasitor pada dua simpul yang sama. Kapasitansi dijumlahkan langsung, sehingga `C = C1 + C2 + …`. Hasilnya lebih besar daripada kapasitor terbesar.

Untuk rangkaian campuran, ganti kelompok yang seluruhnya seri atau paralel dengan kapasitansi ekuivalennya. Ulangi untuk kelompok lainnya.

## Bisakah nilai tegangan dijumlahkan?

Kalkulator ini memakai kapasitansi ideal dan tidak menentukan tegangan kerja yang aman. Dalam rangkaian paralel, setiap komponen menerima seluruh tegangan yang diberikan. Dalam rangkaian seri, tegangan dapat terbagi tidak merata karena perbedaan kapasitansi dan arus bocor. Periksa lembar data komponen sebelum membuat rangkaian.
