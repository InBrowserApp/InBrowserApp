## Cara mengira kemuatan setara

Masukkan nilai yang tertera pada setiap kapasitor dan pilih unitnya. Tambah satu baris bagi setiap komponen tambahan. Kedua-dua hasil dikemas kini serentak supaya anda boleh membandingkan dua cara menyambungkan komponen yang sama. Jika kapasitor seramik bertanda `104`, [kalkulator kod kapasitor](../capacitor-code-calculator/) menyahkodnya sebagai 100 nF.

Contohnya, 100 nF dan 0.1 µF adalah sama kerana 1 µF bersamaan 1000 nF. Sambungkan kedua-dua kapasitor secara siri untuk mendapat **50 nF**, atau secara selari untuk mendapat **200 nF**. Ini berguna apabila memilih komponen untuk [litar pemasaan RC](../rc-time-constant-calculator/).

## Formula manakah yang digunakan?

Gunakan unit yang sama untuk semua nilai apabila mengira secara manual.

- **Siri** membentuk satu laluan tanpa cabang antara kapasitor. Tambahkan salingan setiap kemuatan dan ambil salingan jumlah itu. Bagi dua kapasitor, `C = C1 × C2 / (C1 + C2)`. Hasilnya lebih kecil daripada kapasitor terkecil.
- **Selari** menyambungkan setiap kapasitor merentasi dua nod yang sama. Kemuatan ditambah terus, jadi `C = C1 + C2 + …`. Hasilnya lebih besar daripada kapasitor terbesar.

Untuk litar campuran, gantikan kumpulan yang sepenuhnya bersiri atau selari dengan kemuatan setaranya. Kemudian ulangi untuk kumpulan yang lain.

## Bolehkah kadaran voltan ditambah?

Kalkulator ini menggunakan kemuatan ideal dan tidak menentukan voltan operasi yang selamat. Dalam sambungan selari, setiap komponen menerima keseluruhan voltan yang dibekalkan. Dalam sambungan siri, voltan mungkin terbahagi secara tidak sekata kerana perbezaan kemuatan dan arus bocor. Semak helaian data komponen sebelum membina litar.
