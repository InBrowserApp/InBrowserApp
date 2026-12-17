## Cara menambahkan bayangan pada teks

Pilih bayangan lembut, cahaya, atau efek bertumpuk. Ketik judul dan atur warna teks serta latar belakang agar sesuai dengan halaman Anda. Pratinjau menggunakan warna tersebut, tetapi **Salin CSS** hanya menyalin deklarasi `text-shadow`. Tempelkan deklarasi itu di dalam aturan CSS untuk judul Anda.

Contohnya, `text-shadow: 0 3px 6px rgb(0 0 0 / 30%);` menempatkan bayangan hitam 3 piksel di bawah huruf dengan radius blur 6 piksel dan opasitas 30%. Offset pertama menggeser bayangan ke kanan dan yang kedua ke bawah. Nilai negatif menggesernya ke kiri atau ke atas. Radius blur nol menghasilkan tepi yang tajam.

## Susun lapisan bayangan untuk cahaya atau tepi padat

Tambahkan hingga empat lapisan dan pilih lapisan untuk diedit. Bayangan pertama dalam daftar yang dipisahkan koma muncul di depan bayangan lain, di belakang teks itu sendiri. Majukan lapisan untuk menempatkannya lebih dekat ke huruf dalam urutan penggambaran.

Untuk cahaya, atur kedua offset ke nol dan gabungkan bayangan sempit yang terang dengan bayangan yang lebih lebar dan lembut. Untuk efek bertumpuk, gunakan blur nol dan tingkatkan kedua offset pada setiap lapisan berikutnya. Pastikan huruf tetap mudah dibaca pada ukuran yang akan digunakan.

## Bayangan teks atau bayangan kotak?

Properti `text-shadow` mengikuti bentuk huruf dan tidak memiliki radius sebar atau opsi inset. Untuk memberi bayangan pada panel persegi panjang di belakang teks, gunakan [Generator Bayangan Kotak CSS](/id/tools/css-box-shadow-generator/).
