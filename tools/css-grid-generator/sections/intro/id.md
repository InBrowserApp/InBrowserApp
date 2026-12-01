## Buat tata letak CSS Grid

Mulai dengan tata letak halaman, grid kartu, atau grid kosong. Tentukan jumlah kolom dan baris, lalu atur jarak di antaranya. Di **Ukuran baris dan kolom**, tentukan lebar setiap kolom atau tinggi setiap baris. Misalnya, letakkan panel samping selebar `12rem` di samping kolom konten berukuran `1fr` agar ruang yang tersisa digunakan untuk konten.

## Tempatkan elemen pada area bernama

Pilih sel kosong, lalu pilih sudut yang berlawanan pada persegi panjang. Pilih sel yang sama dua kali untuk membuat area satu sel. Pilih area yang sudah ada untuk mengganti namanya atau menghapusnya. CSS yang dihasilkan menggunakan `grid-template-areas` pada kontainer dan `grid-area` pada setiap elemen. Sel-sel untuk tiap nama area harus membentuk persegi panjang. Gunakan sel yang masih kosong untuk membuat area baru.

## Salin CSS dan HTML ke proyek Anda

Salin CSS ke lembar gaya dan HTML ke halaman atau komponen. Nama kelas yang dihasilkan menghubungkan elemen dengan areanya. Ganti teks contoh dengan konten Anda. Gunakan satuan seperti `fr`, `rem`, dan `%` atau ukuran seperti `minmax(8rem, 1fr)` agar tata letak dapat menyesuaikan diri dengan kontainer.

## Pahami jalur grid dan jarak

Jalur grid adalah ruang yang ditempati satu baris atau kolom. Jalur berukuran `fr` mendapat bagian dari ruang yang tersisa, sedangkan `auto` dapat menyesuaikan ukuran jalur dengan isinya. Jarak memisahkan dua jalur yang bersebelahan. Gunakan padding pada kontainer untuk menambahkan ruang di sekeliling grid.
