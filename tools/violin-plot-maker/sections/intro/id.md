## Bagaimana cara membuat violin plot dari spreadsheet?

Tempatkan setiap kelompok di kolom tersendiri. Misalnya, bandingkan waktu pengiriman untuk tiga rute dalam satuan menit. Pengamatan pada baris yang sama tidak harus berpasangan. Untuk sampel yang lebih pendek, biarkan sel kosong tanpa menghapus pemisahnya. Sel kosong dilewati, sedangkan nol dihitung sebagai pengamatan.

Tempel kolom data dan aktifkan opsi nama kelompok jika Anda menyertakan baris judul. Gunakan tanda desimal sesuai bahasa halaman ini. Untuk CSV yang dipisahkan dengan koma, pilih Koma secara manual. Jika angka memakai koma desimal, pisahkan kolom dengan tab atau titik koma.

## Bagaimana cara membaca bentuk diagram biola?

Kedua sisi diagram merupakan cerminan kurva estimasi kepadatan yang sudah dihaluskan. Bagian yang lebih lebar menandakan lebih banyak nilai terkonsentrasi di sekitarnya. Skala vertikal sama untuk semua kelompok. Lebar puncak kepadatan tiap kelompok disesuaikan agar semua kurva memiliki lebar maksimum yang sama. Bandingkan ukuran sampel melalui angka di bawah tiap kelompok.

Titik putih menandai median. Batang gelap membentang dari kuartil pertama hingga kuartil ketiga. Seperti pada [pembuat box plot](../box-plot-maker/), kuartil dihitung dengan interpolasi linear antara pengamatan yang telah diurutkan. Untuk nilai 1, 2, 3, dan 4, mediannya 2,5 dan kuartil pertama serta ketiganya 1,75 dan 3,25.

## Seberapa halus kurva yang diperlukan?

Diagram menggunakan kernel Gaussian untuk setiap pengamatan. Secara bawaan, bandwidth dihitung per kolom dengan aturan Scott. Simpangan baku sampel dibagi dengan akar pangkat lima dari jumlah pengamatan dalam kolom tersebut. Kurva hanya mencakup rentang dari nilai minimum hingga maksimum yang diamati.

Coba atur bandwidth menjadi 0,5 kali nilai awal untuk melihat detail atau 2 kali nilai awal untuk meratakan tonjolan kecil. Puncak yang hilang setelah sedikit perubahan mungkin muncul akibat proses penghalusan. Untuk sampel kecil, tampilkan tiap pengamatan agar datanya dapat diperiksa. Jika semua nilai dalam kelompok sama, hanya penanda yang ditampilkan.
