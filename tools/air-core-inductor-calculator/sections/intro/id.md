## Cara mengukur kumparan inti udara

Gunakan kumparan silinder tanpa inti magnetis dengan satu lapis kawat dan jarak antarlilitan yang seragam. Ukur diameter rata-rata **D** dari pusat penampang kawat di satu sisi ke pusat penampang kawat di sisi berlawanan. Jika kawat berdiameter 1 mm termasuk isolasinya dililitkan rapat pada cetakan berdiameter 24,4 mm, diameter rata-ratanya **25,4 mm**. Panjang gulungan **ℓ** adalah rentang lilitan sepanjang sumbu kumparan, tanpa kedua ujung kawat penghubung. Jangan gunakan panjang total kawat pada kelos.

Pilih satu satuan panjang untuk kedua ukuran. Untuk memperkirakan induktansi kumparan yang sudah ada, pilih “Induktansi” dan hitung lilitan penuhnya. Untuk merancang kumparan, pilih “Jumlah lilitan” dan masukkan target induktansi dalam nH, µH, atau mH.

## Rumus Wheeler untuk kumparan satu lapis

Jika jari-jari rata-rata `r = D / 2` dan panjang gulungan `ℓ` dinyatakan dalam inci, perkiraan induktansi dalam mikrohenry adalah `L = r² × N² / (9r + 10ℓ)`. Kalkulator mengonversi ukuran metrik dengan patokan 25,4 mm per inci.

Untuk kumparan berdiameter 1 inci dan panjang 1 inci dengan 20 lilitan, hasilnya `L = 0,5² × 20² / (9 × 0,5 + 10 × 1)` atau sekitar **6,90 µH**. Jika jumlah lilitan digandakan sementara diameter dan panjang tetap, perkiraan induktansi menjadi empat kali lipat.

## Berapa lilitan yang diperlukan untuk 10 µH?

Dengan dimensi yang sama, perhitungan untuk mencari N menghasilkan sekitar **24,08 lilitan**. Pada panjang gulungan yang tetap, 24 lilitan menghasilkan sekitar 9,93 µH dan 25 lilitan sekitar 10,78 µH. Sesuaikan jarak antarlilitan agar panjang gulungan tetap. Jika kawat tidak muat, ubah dimensi dan hitung ulang. [Konverter ukuran kawat](/id/tools/awg-wire-size-converter/) menunjukkan diameter kawat tanpa isolasi. Sisakan ruang tambahan untuk isolasi.

## Kapan perlu mengukur induktansi sebenarnya?

Pendekatan ini paling akurat saat panjang gulungan lebih dari 0,4 kali diameter. Jumlah lilitan yang sangat sedikit, jarak antarlilitan yang lebar, logam di dekat kumparan, dan kapasitansi parasit dapat mengubah hasil. Inti ferit, gulungan berlapis banyak, dan spiral datar memerlukan model lain. Untuk penyetelan frekuensi, ukur induktor yang sudah jadi dengan alat ukur induktansi dan masukkan nilai terukur ke [kalkulator frekuensi resonansi LC](/id/tools/lc-resonant-frequency-calculator/).
