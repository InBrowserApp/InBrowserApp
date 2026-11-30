## Bagi STL untuk pencetakan 3D

Buka atau seret file `.stl` ASCII atau biner. Di **Potong**, pilih sumbu X, Y, atau Z. Bidang potong tegak lurus terhadap sumbu yang dipilih. Geser pengatur atau masukkan posisi dalam koordinat asli model, lalu pilih **Potong model**. Pratinjau menampilkan kedua bagian secara terpisah agar Anda dapat memeriksa muka yang baru terbentuk. Unduh salah satu sisi sebagai STL atau simpan keduanya dan impor ke aplikasi slicer.

Ini berguna jika model terlalu tinggi untuk printer, jika Anda ingin mencetak bagian dengan orientasi yang berbeda, atau jika hanya membutuhkan salah satu bagian. Pemotongan menambahkan muka di tempat bidang potong melintasi model padat. File ekspor mempertahankan posisi asli kedua bagian, sehingga Anda dapat menyatukannya kembali menggunakan perangkat lunak yang mempertahankan koordinat STL saat impor.

## Ubah ukuran STL dengan persentase

Di **Ubah ukuran**, masukkan persentase dan bandingkan dimensi X, Y, dan Z yang dihasilkan dengan ukuran aslinya. Gunakan 50% untuk membagi dua setiap dimensi atau 200% untuk menggandakannya. Pengubahan ukuran mempertahankan proporsi model dan menggunakan titik asal pada file sebagai acuan. STL menyimpan koordinat tanpa mencantumkan satuan, jadi gunakan satuan panjang yang sama dengan model asli atau aplikasi slicer.

## Gunakan mesh tertutup

Pemotongan dengan bidang memerlukan mesh padat yang tertutup dan orientasi muka yang konsisten agar permukaan baru dapat ditutup. Jika mesh memiliki celah atau orientasi muka yang tidak sesuai, coba [Perbaikan Mesh STL](/tools/stl-mesh-repair/) dan periksa hasilnya sebelum memotong lagi. Ukuran mesh permukaan tetap dapat diubah. Semua pemrosesan berlangsung di browser Anda.
