## Cara menghitung kecepatan potong dan pemakanan frais

Mulailah dengan kecepatan potong dan pemakanan per gigi yang diberikan produsen pahat untuk material dan kondisi pemotongan. Masukkan diameter potong efektif dan jumlah gigi yang memotong setiap putaran. Untuk end mill empat mata standar, masukkan 4. Pergantian satuan mengonversi nilai masukan sehingga tabel inci dapat digunakan pada mesin CNC metrik.

### Dari kecepatan potong ke putaran spindel

Dalam satu putaran, mata potong menempuh jarak `π × diameter`. Untuk diameter dalam mm dan kecepatan potong dalam m/min, gunakan `RPM = 1000 × kecepatan potong / (π × diameter)`. Untuk inci dan kaki permukaan per menit (SFM), ganti 1000 dengan 12.

Pemakanan per gigi (sering disebut chip load pada tabel pahat) adalah jarak maju pahat antara pemotongan oleh gigi yang berurutan. Kalikan dengan jumlah gigi efektif untuk memperoleh pemakanan per putaran, lalu kalikan dengan putaran spindel untuk memperoleh laju pemakanan meja dalam mm/min atau inci per menit (IPM).

### Bagaimana jika mesin tidak mencapai target?

Pahat berdiameter 10 mm pada 120 m/min menghasilkan sekitar 3819.72 RPM. Dibulatkan ke bawah menjadi 3819 RPM, dengan empat gigi dan 0.05 mm per gigi menghasilkan `3819 × 4 × 0.05 = 763.8 mm/min`.

Jika pemakanan dibatasi hingga 600 mm/min, spindel harus diperlambat menjadi `600 / (4 × 0.05) = 3000 RPM` agar pemakanan per gigi tetap sama. Kecepatan potong aktual turun menjadi sekitar 94.25 m/min. Jika putaran maksimum spindel lebih rendah, batas tersebut diutamakan.

Pastikan putaran hasil perhitungan lebih tinggi dari putaran minimum spindel dan kecepatan potong yang lebih rendah sesuai untuk pahat dan benda kerja. Keterlibatan radial, penipisan geram, panjang tonjolan pahat dan kekakuan mesin memengaruhi pemakanan per gigi yang sesuai. Kalkulator ini tidak mengompensasi faktor tersebut.

Untuk pola lubang melingkar, gunakan [kalkulator lingkaran baut](/id/tools/bolt-circle-calculator/) untuk mendapatkan koordinat pusat. Anda juga dapat [mengukur gambar CAD](/id/tools/cad-measurement/) sebelum menyiapkan pekerjaan.
