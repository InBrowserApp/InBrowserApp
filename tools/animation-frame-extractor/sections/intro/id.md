## Ekstrak frame dari GIF, APNG, atau WebP animasi

Buka animasi, lalu gunakan nomor frame atau tombol panah untuk memeriksa gambar satu per satu. Pratinjau menampilkan frame lengkap seperti saat diputar, termasuk bagian yang dipertahankan dari frame sebelumnya. Unduh frame pilihan sebagai PNG dengan dimensi kanvas dan transparansi aslinya.

## Simpan semua frame beserta durasinya

Pilih **Unduh semua frame sebagai ZIP** untuk menyimpan rangkaian berkas PNG bernomor. ZIP berisi `timing.csv` yang mencatat nama setiap berkas PNG dan durasi frame yang tersimpan dalam animasi, dalam milidetik. Sebagian penampil menayangkan frame yang sangat singkat lebih lama daripada durasi yang tercatat. Sebagai contoh, 100 ms sama dengan sepersepuluh detik. Gunakan data durasi untuk membuat ulang animasi jika durasi tiap frame berbeda.

## Bagaimana alat ini memproses animasi?

Beberapa format hanya menyimpan bagian gambar yang berubah di antara frame. Alat ini menerapkan perubahan tersebut untuk menyusun kembali frame lengkap. APNG juga dapat memuat gambar diam terpisah untuk penampil lama. ZIP berisi frame animasi dalam urutan pemutaran. Berkas diproses langsung di peramban Anda.
