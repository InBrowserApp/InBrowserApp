## Cara membuka awan titik LAS atau LAZ

Buka berkas `.las` atau `.laz` dari survei LiDAR, penerbangan drone, atau pemindaian 3D. LAZ adalah bentuk LAS yang terkompresi. Jumlah titik asli ditampilkan sebelum penjarangan dimulai. Gunakan contoh medan untuk mencoba kedua metode pada awan titik yang sama.

## Cara memilih metode untuk mengurangi jumlah titik

**Ambil satu dari setiap N titik** mengambil sampel sesuai urutan rekaman titik dalam berkas. Nilai 4 mengambil titik pertama, lalu satu titik setiap empat titik. Gunakan metode ini untuk mengurangi jumlah titik secara terukur saat menyiapkan awan titik yang lebih kecil untuk analisis atau visualisasi.

**Ambil satu titik per voxel** mengelompokkan titik dalam kisi tiga dimensi. Titik asli pertama di setiap kubus yang terisi dipertahankan. Ukuran voxel yang lebih besar menghapus lebih banyak titik di area padat. Masukkan ukuran dalam satuan koordinat berkas. Misalnya, ukuran voxel 1 membentuk kubus dengan panjang sisi satu meter jika koordinat sumber memakai meter.

## Cara mengekspor hasil penjarangan sebagai LAS

Bandingkan jumlah titik yang dipertahankan dan yang dihapus, lalu unduh hasilnya sebagai berkas `.las` tanpa kompresi. Hasil ekspor mempertahankan koordinat asli, klasifikasi, intensitas, warna yang tersedia, dan atribut tambahan dari titik yang dipilih. Sistem referensi koordinat sumber juga dipertahankan jika tersedia, sedangkan jumlah titik dan batas awan dihitung ulang. Berkas LAS yang dihasilkan bisa lebih besar daripada LAZ sumber yang terkompresi.

## Berkas LAS dan LAZ yang didukung

Alat ini mendukung LAS 1.0 hingga 1.4 dengan format titik 0–3 dan 6–8. Berkas yang memuat data bentuk gelombang memerlukan alur kerja yang mendukung data tersebut. Jika berkas Anda menggunakan mode kompatibilitas LASzip, ekspor dahulu dalam format titik LAS aslinya. Penjarangan berjalan di perangkat Anda. Awan titik yang besar memerlukan waktu lebih lama untuk diproses. Anda bisa membatalkan proses dan mengubah pengaturan pengambilan sampel kapan saja.
