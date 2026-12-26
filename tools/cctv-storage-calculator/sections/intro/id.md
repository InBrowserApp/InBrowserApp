## Berapa ruang yang dibutuhkan kamera?

Gunakan bitrate rata-rata aliran yang benar-benar direkam NVR atau DVR, termasuk audio jika aktif. Resolusi dan laju bingkai saja tidak menentukan bitrate. Untuk kamera dengan jadwal sama dan bitrate berbeda, jumlahkan bitrate lalu bagi jumlah kamera.

Masukkan hari penyimpanan. Jika sudah punya perekam, masukkan ruang untuk rekaman setelah pemformatan, RAID, dan ruang cadangan untuk melihat durasi sebelum klip lama ditimpa.

## Contoh empat kamera

Empat kamera masing-masing 4 Mbps menghasilkan total 16 Mbps. Bagi delapan untuk mengubah bit menjadi byte. Pada 2 MB per detik selama 86.400 detik, sehari memakai **172,8 GB**. Satuan desimal: 1 TB sama dengan 1.000 GB.

`GB per hari = kamera × Mbps × jam × 3.600 ÷ 8.000`

Untuk 30 hari rekaman terus-menerus, sediakan **5,184 TB** sebelum overhead. Dengan 6 TB yang dapat digunakan, 6.000 GB dibagi 172,8 GB per hari menghasilkan sekitar **34,72 hari**.

## Apa yang berubah pada rekaman gerakan?

Jika kejadian mencakup seperempat hari, masukkan 6 jam. Kamera yang sama memakai 1,296 TB selama 30 hari. Sertakan detik yang direkam sebelum dan sesudah pemicu. Periksa beberapa hari sibuk karena gerakan, derau gambar malam, dan bitrate variabel dapat meningkatkan penggunaan.

Gunakan [penampil info media](/id/tools/media-info-viewer/) untuk memeriksa bitrate contoh atau [kalkulator bitrate video](/id/tools/video-bitrate-calculator/) untuk ukuran satu klip.
