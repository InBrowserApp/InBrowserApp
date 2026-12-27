## Cara menambahkan cap waktu ke jejak GPX

Jejak yang digambar di editor peta mungkin memiliki posisi tetapi tanpa waktu. Untuk melihat perjalanan di aplikasi pemutaran, buka berkas GPX, atur waktu mulai dalam UTC, lalu masukkan kecepatan rata-rata atau durasi total. Periksa perkiraan selesai dan unduh berkas baru. Cap waktu adalah simulasi dan tidak dapat memulihkan perjalanan yang direkam.

Contohnya, jejak 6 km pada 12 km/jam memerlukan 30 menit. Mulai pukul 09:00 UTC membuat titik pada jarak 2 km tercapai pukul 09:10 dan akhir pukul 09:30. Memasukkan 30 menit menghasilkan waktu yang sama.

## Bagaimana waktu dibagikan?

Setiap titik mendapat bagian waktu yang berlalu sebanding dengan jarak yang sudah ditempuh. Jarak mengikuti busur lingkaran besar antara titik berurutan, tanpa memperhitungkan elevasi. Titik yang berdekatan mendapat selang waktu lebih kecil. Posisi duplikat dapat berbagi cap waktu, dan waktu dibulatkan ke milidetik.

Jejak dan segmen diproses sesuai urutan berkas. Segmen baru dimulai saat segmen sebelumnya berakhir, tanpa menambah jarak melintasi jeda. Perkiraan tidak mencakup pemberhentian atau perubahan kecepatan.

## Apa yang berubah dalam berkas?

Unduhan menambah atau mengganti waktu pada setiap titik jejak (`trkpt`). Elevasi, ekstensi, rute, dan titik jalan dipertahankan. Berkas asli tetap di perangkat Anda. Salinan masih berisi data lokasi. Untuk menghapus bagian pribadi, gunakan [pemotong jejak GPX](../gpx-track-trimmer/).

Jika interval jejak sudah akurat tetapi jamnya salah, gunakan [penggeser waktu GPX](../gpx-time-shifter/) untuk mempertahankan interval tersebut.
