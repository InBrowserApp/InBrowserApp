## Cara menambahkan cap tanggal pada foto

Pilih satu atau lebih foto diam JPEG, PNG, atau WebP. Pratinjau menggunakan tanggal pengambilan asli setiap foto jika tersedia. Pilih sudut, ukuran dan warna teks, lalu tentukan apakah waktu disertakan. Beralih antar foto untuk memastikan wajah dan detail penting tetap terlihat.

Unduh foto yang dipilih atau seluruh kelompok sebagai ZIP. Misalnya, untuk perjalanan tiga hari, pertahankan tanggal kamera setiap foto dan terapkan gaya sama pada semuanya. Untuk hasil pindai dari satu acara, masukkan satu tanggal dan terapkan ke seluruh kelompok.

## Dari mana tanggal berasal?

Alat ini membaca bidang EXIF `DateTimeOriginal`. Waktu kamera `2024:06:15 18:30:12` dapat muncul sebagai **2024-06-15 18:30**. Waktu tetap mengikuti jam kamera meskipun browser berada di zona waktu lain. Jika jam kamera salah, edit tanggal atau waktu sebelum mengekspor.

Aplikasi pesan dan tangkapan layar sering tidak menyertakan tanggal pengambilan. Tanggal perubahan file bisa saja hanya hari penyalinan, sehingga tanggal yang hilang dibiarkan kosong. Gunakan [penampil EXIF](/id/tools/exif-viewer/) untuk memeriksa metadata asli.

## Apa yang berubah pada salinan unduhan?

Cap menjadi bagian piksel gambar. Foto asli tetap tidak berubah. Salinan mempertahankan dimensi dan orientasi yang ditampilkan. Foto JPEG dikodekan ulang sebagai JPEG, yang dapat sedikit mengurangi kualitas. Input PNG dan WebP menghasilkan salinan PNG dengan transparansi terjaga. Metadata asli tidak disalin. Untuk nama, pemberitahuan hak cipta, atau logo, gunakan [alat watermark gambar](/id/tools/image-watermark/).
