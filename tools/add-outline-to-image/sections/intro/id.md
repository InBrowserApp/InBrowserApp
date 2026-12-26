## Cara menambahkan garis luar putih pada PNG

Letakkan PNG atau WebP statis dengan latar transparan. Garis luar putih akan muncul di sekitar bentuk yang telah dipotong. Atur ketebalan dari 1 hingga 64 piksel, pilih warna atau masukkan kode hex enam digit, lalu unduh hasilnya sebagai PNG. Pola kotak-kotak menunjukkan transparansi dan tidak ikut disimpan.

Coba warna putih pada logo untuk halaman gelap, atau garis luar gelap untuk memisahkan produk terang dari latar pucat. Pratinjau menyesuaikan layar; gambar yang diunduh mempertahankan ukuran piksel aslinya.

## Mengapa kanvas menjadi lebih besar?

Alat ini menambahkan ruang sebesar ketebalan garis luar di setiap sisi agar bentuk yang menyentuh tepi tetap memiliki ruang untuk garis. Gambar 600 × 400 dengan garis luar 12 px menjadi **624 × 424 px**. Margin transparan yang sudah ada tetap dipertahankan. Gunakan [pemangkas tepi transparan](../transparent-image-trimmer/) terlebih dahulu untuk membuang ruang berlebih.

## Apa yang terjadi pada lubang dan tepi lembut?

Piksel dengan opasitas setidaknya 50% menentukan bentuk. Lapisan warna solid memanjang dari bentuk ke segala arah, dengan sudut membulat dan tepi luar yang diperhalus. Gambar asli berada di atas sehingga warna garis luar dapat terlihat melalui area semitransparan. Celah sempit dan lubang dapat tertutup saat ketebalan bertambah. Gunakan garis lebih tipis agar huruf dan detail kecil tetap terpisah.

Latar putih tetaplah latar. Untuk foto tanpa transparansi, mulai dengan [penghapus latar belakang gambar](../image-background-remover/). Untuk bingkai persegi panjang di sekitar seluruh gambar, gunakan [tambahkan bingkai pada gambar](../add-border-to-image/).

Alat ini bekerja di browser untuk gambar statis hingga 6 megapiksel dan 6000 piksel per sisi. Hasilnya berupa PNG raster untuk penggunaan digital atau cetak, tanpa jalur potong vektor.
