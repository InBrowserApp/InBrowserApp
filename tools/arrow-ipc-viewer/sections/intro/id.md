## Buka file Arrow atau Feather

Pilih **Buka file data** atau letakkan file `.arrow` atau `.feather` pada penampil. File dan aliran Apache Arrow IPC didukung. Feather v2 menggunakan format file Arrow IPC yang sama. Penampil membaca data tanpa kompresi maupun data dengan kompresi LZ4 dan Zstandard. Jika Anda memiliki file Feather v1, simpan sebagai Feather v2 di program yang membuatnya.

## Jelajahi baris dan baca skema

Di **Data**, gunakan kontrol halaman untuk menjelajahi rekaman. Pilih sel untuk melihat nilai lengkapnya, termasuk teks panjang, daftar, dan rekaman bertingkat. Tabel menampilkan nilai yang tidak tersedia sebagai `null`. Di **Skema**, periksa jenis data setiap kolom, ikuti kolom yang menjorok pada jenis bertingkat, dan lihat apakah suatu kolom dapat berisi nilai null.

## Periksa angka dan stempel waktu secara lokal

Penampil mempertahankan digit bilangan bulat 64-bit dan bilangan desimal. Stempel waktu dengan zona waktu ditampilkan dalam UTC, dengan zona waktu asli dan presisinya tercantum dalam skema. File didekode oleh worker browser di perangkat Anda. Ukuran file yang dapat dibuka bergantung pada memori yang tersedia di browser Anda.
