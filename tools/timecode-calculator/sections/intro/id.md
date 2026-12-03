## Cara mengonversi bingkai ke kode waktu SMPTE

Pilih laju bingkai dan mode penghitungan yang digunakan dalam sekuens penyuntingan. Di **Bingkai ke kode waktu**, masukkan jumlah bingkai dan salin hasilnya ke log pengambilan gambar, lembar cue takarir, atau penanda lini masa. Gunakan **Kode waktu ke bingkai** untuk mencari nomor bingkai pada posisi tertentu. Anda bisa menempelkan keempat ruas kode waktu beserta pemisahnya atau memasukkan delapan digit sekaligus.

Penghitungan dimulai dari bingkai 0 pada awal hari kode waktu. Hasilnya mencakup satu siklus 24 jam. Jika lini masa dimulai pada `01:00:00:00`, gunakan **Kode waktu ke bingkai** untuk mencari nomor bingkai awal dan tujuan. Kurangi nomor bingkai tujuan dengan nomor bingkai awal untuk mengetahui jarak dari awal sekuens. Pada 25 fps, misalnya, `01:00:10:00` berada 250 bingkai setelah `01:00:00:00`.

## Drop-frame dan non-drop-frame pada 29.97 fps

Kode waktu SMPTE menunjukkan posisi bingkai dalam jam, menit, detik, dan bingkai. Mode non-drop-frame (NDF) menghitung semua nomor dan menggunakan titik dua sebelum ruas bingkai (`HH:MM:SS:FF`). Pada 29.97 fps, penghitungan ini menggunakan basis waktu 30 bingkai per detik kode waktu. Akibatnya, angka yang ditampilkan makin tertinggal dari waktu pemutaran sebenarnya.

Mode drop-frame (DF) menjaga kode waktu lebih dekat dengan waktu pemutaran. Pada 29.97 fps, mode ini melewati nomor `;00` dan `;01` di awal setiap menit, kecuali menit 00, 10, 20, 30, 40, dan 50. Pada 59.94 fps, nomor `;00` hingga `;03` dilewati di batas menit yang sama. Semua bingkai video tetap utuh. Tanda titik koma sebelum ruas bingkai (`HH:MM:SS;FF`) menunjukkan hasil dalam mode drop-frame. [Panduan kode waktu Apple](https://developer.apple.com/library/archive/technotes/tn2310/_index.html) menjelaskan aturan penomoran ini.

## Contoh konversi

| Jumlah bingkai | Laju bingkai dan mode | Kode waktu SMPTE |
| -------------: | --------------------- | ---------------- |
|           1799 | 29.97 fps DF          | `00:00:59;29`    |
|           1800 | 29.97 fps DF          | `00:01:00;02`    |
|           1800 | 29.97 fps NDF         | `00:01:00:00`    |
|          17982 | 29.97 fps DF          | `00:10:00;00`    |
|           1500 | 25 fps                | `00:01:00:00`    |

Gunakan laju bingkai dan mode penghitungan yang ditampilkan di Premiere Pro, Final Cut Pro, DaVinci Resolve, atau yang tercantum dalam spesifikasi penyerahan. Pada 23.976 fps, kode waktu menghitung 24 nomor bingkai per detik kode waktu. Cap waktu takarir seperti `00:01:00.500` menunjukkan waktu yang berlalu hingga milidetik. Periksa format waktu sebelum menyalin nilai ke penyunting takarir.
