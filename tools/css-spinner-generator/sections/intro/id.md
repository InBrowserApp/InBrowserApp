## Buat spinner pemuatan untuk halaman web

Pilih cincin berputar, titik berdenyut, atau batang bergerak. Atur lebar dalam piksel dan waktu satu siklus dalam milidetik. Durasi yang lebih pendek membuat animasi lebih cepat. Coba **24 px dan 900 ms** untuk indikator ringkas di samping “Menyimpan perubahan…”.

Gunakan latar gelap untuk memeriksa warna pada permukaan lain. Latar pratinjau dan tombol jeda hanya ada di pembuat ini. Hanya warna spinner yang masuk ke CSS. Teks mewarisi warna halaman, jadi [periksa kontrasnya](/id/tools/color-contrast-checker/) terhadap latar sebenarnya.

## Tempatkan HTML dan CSS

Tempel CSS ke stylesheet dan sisipkan HTML di tempat status akan muncul. Animasi menggunakan keyframe CSS tanpa pustaka JavaScript atau berkas gambar. Aplikasi mengatur kapan status muncul dan kapan dihapus atau diganti dengan hasil.

Cincin berputar sekali setiap siklus. Titik dan batang menggunakan tiga elemen dengan jeda yang bertingkat. Untuk memakai desain berbeda pada satu halaman, beri nama berbeda untuk setiap kelompok kelas dan keyframe lalu perbarui rujukannya. Gunakan [pembuat animasi CSS](/id/tools/css-animation-generator/) untuk transisi khusus antara dua keadaan.

## Pastikan pesan pemuatan tetap berguna tanpa gerakan

HTML yang dihasilkan menggunakan `role="status"` untuk area status yang diumumkan setelah pembaca layar selesai membaca teks saat ini dan `aria-hidden="true"` pada bentuk dekoratif. Agar pengumuman dapat dibaca dengan andal, letakkan wilayah status kosong di halaman terlebih dahulu dan perbarui isinya saat proses dimulai. Hindari mengulang pesan pada setiap siklus animasi.

Animasi hanya berjalan saat `prefers-reduced-motion: no-preference` cocok. Saat gerakan dikurangi, bentuk tetap diam dan pesan tetap terlihat. Gunakan spinner jika sisa pekerjaan tidak diketahui. Jika persentase selesai diketahui, elemen `<progress>` yang berlabel dapat memberikan informasi yang lebih berguna.
