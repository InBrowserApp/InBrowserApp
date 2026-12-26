## Dari braket tertekuk ke pelat datar

Gunakan kalkulator ini untuk satu tekukan dengan radius dalam konstan. Masukkan ketebalan pelat dan radius dalam akhir dalam satuan yang sama. Sudut tekuk adalah besar putaran pelat dari posisi datar. Jika gambar menunjukkan sudut dalam, kurangi sudut tersebut dari 180°.

Untuk panjang bentangan, perpanjang kedua permukaan luar hingga titik potong imajiner. Ukur A dan B dari sudut itu ke masing-masing ujung. Jika panjang lurus hingga titik singgung sudah diketahui, tambahkan bend allowance langsung ke kedua panjang itu.

## Bend allowance dan pengurangan tekukan

Sumbu netral adalah lapisan yang panjangnya tetap saat ditekuk. Faktor K adalah jaraknya dari permukaan dalam dibagi ketebalan pelat. Dengan ketebalan T, radius dalam R, dan sudut tekuk θ dalam radian, panjang busur sepanjang lapisan ini adalah **bend allowance**.

- Bend allowance `BA = θ × (R + K × T)`
- Setback luar pada setiap sisi `S = (R + T) × tan(θ / 2)`
- Pengurangan tekukan `BD = 2 × S − BA`
- Panjang bentangan `L = A + B − BD`

Untuk tekukan 90° pada pelat 2 mm dengan radius dalam 3 mm dan K = 0,4, bend allowance adalah 5,969 mm dan setiap setback adalah 5 mm. Kurangi jumlah panjang sisi luar 50 mm dan 30 mm sekali dengan pengurangan tekukan 4,031 mm. Panjang bahan datar adalah 75,969 mm.

## Memilih faktor K

Nilai awal 0,4 adalah contoh. Material, perkakas, dan metode pembentukan memengaruhi hasil. Gunakan tabel tekuk bengkel atau periksa benda uji sebelum memotong satu batch. Sisi yang lebih pendek dari setback tidak dapat mencapai titik singgung. Perkakas sebenarnya mungkin memerlukan flensa yang lebih panjang.

Model ini tidak mencakup lipatan tepi dan beberapa tekukan. Setelah mengetahui panjang bahan, perkirakan [berat logam](../metal-weight-calculator/) atau rencanakan pemotongan berulang dengan [pengoptimal daftar potong linear](../linear-cut-list-optimizer/).
