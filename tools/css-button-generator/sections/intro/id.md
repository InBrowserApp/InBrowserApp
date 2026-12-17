## Rancang tombol untuk halaman Anda

Pilih gaya awal, lalu ubah teks dan warna tombol. Pemilih warna dan kolom hex enam digit mengatur warna yang sama. Sesuaikan padding untuk menambah ruang di dalam bingkai. Misalnya, padding vertikal 12 px dan horizontal 24 px memberi teks ruang dua kali lebih besar di tiap sisi daripada di atas dan bawah.

Arahkan penunjuk ke pratinjau atau pilih keadaan hover pada layar sentuh. Tekan Tab untuk memfokuskan tombol dan melihat cincin fokusnya. Pratinjau tidak memiliki aksi.

## Periksa kedua warna latar

Kedua rasio membandingkan teks dengan latar bawaan dan latar saat hover. Setiap hasil menggunakan ambang WCAG AA untuk teks normal, setidaknya 4.5 banding 1, bahkan saat ukuran font diperbesar. Putih pada #2563eb lulus, tetapi putih pada #93c5fd tidak lulus.

Pemeriksaan ini hanya mencakup label. Periksa juga tepi tombol dan cincin fokus terhadap latar halaman Anda. Gunakan [Pemeriksa Kontras Warna](/id/tools/color-contrast-checker/) untuk membandingkan pasangan warna lain.

## Gunakan HTML dan CSS

Tempel HTML di tempat tombol akan diletakkan dan tambahkan CSS ke stylesheet Anda. Gunakan nama kelas yang sama pada keduanya. Tombol mewarisi keluarga font halaman, sehingga pemenggalan baris dapat berubah.

HTML menggunakan `type="button"` agar tidak mengirimkan formulir. Hubungkan ke aksi Anda sendiri, atau gunakan `type="submit"` untuk mengirim formulir. Untuk navigasi, gunakan tautan dengan `href` dan kelas yang sama. Pertahankan aturan `:focus-visible` agar pengguna keyboard dapat melihat posisi fokus.
