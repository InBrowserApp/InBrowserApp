## Cara membuat tautan email

Masukkan alamat penerima seperti `hello@example.com`. Tambahkan subjek atau isi pesan dalam teks biasa untuk menyiapkan draf bagi pengirim. Pisahkan beberapa alamat dengan koma. Kosongkan penerima jika ingin membuat templat yang bisa dipakai berulang kali.

- **Tautan mailto** bisa ditempelkan di kolom URL pada editor situs, tombol, atau tanda tangan email. Misalnya, `mailto:hello@example.com?subject=Order%20status` mengisi penerima dan subjek “Order status” (status pesanan).
- **Kode HTML** bisa ditempelkan langsung ke sumber HTML halaman. Pilih teks tautan yang akan terlihat, misalnya “Tanyakan status pesanan”. Teks ini tidak muncul dalam email.

## Spasi, karakter khusus, dan baris baru

Dalam URL mailto, spasi menjadi `%20`, tanda tambah menjadi `%2B`, dan pergantian baris menjadi `%0D%0A`. Masukkan teks asli sekali saja. Misalnya, `A & B` menjadi `A%20%26%20B`. Versi HTML menggunakan `&amp;` sebagai pemisah antarkolom agar peramban membaca URL dengan benar. Gunakan [Encoder/Decoder Komponen URL](/id/tools/url-component-encoder-decoder/) untuk memeriksa satu nilai yang sudah dikodekan.

## Apa yang terjadi saat tautan dibuka?

Aplikasi email yang sudah disiapkan dapat membuka draf yang bisa diedit. Pengirim memeriksa isinya dan memutuskan apakah akan mengirimnya. Beberapa aplikasi mengabaikan Cc atau Bcc, memotong draf panjang, atau mengharuskan pengguna menetapkan aplikasi email default. Tulis pesan singkat dan uji tautan pada perangkat tujuan. Tautan mailto standar tidak mendukung lampiran.

Semua kolom terlihat di tautan, termasuk Bcc. Jangan cantumkan alamat pribadi atau informasi rahasia dalam tautan publik. Alat ini menerima alamat email ASCII umum tanpa nama tampilan. [Validator email](/id/tools/email-validator/) dapat memeriksa format alamat, tetapi tidak bisa memastikan kotak surat tersebut ada.
