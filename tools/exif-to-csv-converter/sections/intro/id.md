## Ekspor metadata foto ke spreadsheet

Pilih beberapa foto asli atau letakkan sekaligus. Periksa tabel, tentukan apakah koordinat GPS disertakan, lalu unduh CSV UTF-8. Setiap file mendapat satu baris sesuai urutan pemilihan, termasuk file bernama sama. Di Excel atau spreadsheet lain, filter berdasarkan model kamera atau urutkan berdasarkan tanggal pemotretan.

## Membaca pengaturan kamera dalam CSV

Tanggal pemotretan berasal dari tag EXIF `DateTimeOriginal`. Waktu kamera `2025:04:12 16:30:00` ditulis sebagai `2025-04-12 16:30:00` tanpa mengubah zona waktu. Tanggal modifikasi file tidak pernah digunakan sebagai pengganti.

Waktu pencahayaan dalam detik, sehingga kecepatan rana 1/250 detik menjadi `0.004`. Foto pada f/2.8 dengan lensa 50 mm memiliki angka f `2.8` dan panjang fokus `50`. Merek, model, lensa, ISO, dan ukuran file dalam byte berada di kolom terpisah.

## Mengapa beberapa sel kosong?

Gambar yang dapat dibaca mungkin tidak memiliki sebagian atau semua tag yang dipilih. Tangkapan layar dan aplikasi pesan sering menghapus data EXIF. File yang tidak dapat dibaca mungkin rusak atau berformat tidak didukung. Keduanya tetap ada dalam CSV agar dapat dicocokkan dengan file asli. Gunakan [penampil EXIF](../exif-viewer/) untuk memeriksa satu file secara rinci.

Koordinat tidak disertakan secara default. Aktifkan hanya jika ingin membagikan lokasi yang tercatat. CSV menggunakan derajat desimal, dengan nilai negatif untuk selatan dan barat. Periksa juga nama file dan waktu pemotretan sebelum berbagi. Untuk menghapus metadata dari foto, gunakan [pembersih metadata gambar](../image-metadata-cleaner/).
