## Periksa Dockerfile

Tempel Dockerfile atau pilih **Buka file**, lalu pilih **Periksa Dockerfile**. Pilih masalah untuk langsung menuju baris dan kolomnya. Gunakan **Muat contoh** untuk mencoba pemeriksaan pada Dockerfile yang memuat satu kesalahan dan satu peringatan. Pemeriksaan berjalan di browser Anda.

## Baca kesalahan dan peringatan

Kesalahan menandai masalah seperti instruksi `FROM` yang hilang, instruksi yang tidak dikenali, atau argumen yang tidak valid. Misalnya, `COPY` memerlukan sumber dan tujuan. Peringatan mencakup instruksi yang sudah usang seperti `MAINTAINER` dan instruksi yang berulang seperti `CMD`. Gunakan `CMD` yang tepat untuk setiap tahap dan `LABEL` untuk metadata image. Jika muncul peringatan tentang opsi, periksa versi sintaks Dockerfile yang mendukung opsi tersebut. Hasilnya menampilkan pesan diagnostik asli dari parser bersama penjelasan yang telah diterjemahkan.

## Periksa Dockerfile dengan beberapa tahap build

Setiap `FROM` memulai tahap build. Saat menggunakan `AS`, beri nama unik pada tiap tahap agar referensi seperti `COPY --from=build` mengarah ke tahap yang dimaksud. Alat ini memeriksa instruksi dan argumennya dalam teks yang Anda masukkan. Docker juga dapat menemukan konteks build bernama, image dasar, dan file yang dirujuk oleh instruksi tersebut. [Referensi Dockerfile](https://docs.docker.com/reference/dockerfile/)

## Periksa proyek dengan Docker

Jalankan `docker build --check .` dari direktori proyek untuk menjalankan pemeriksaan BuildKit dengan konteks build dan versi sintaks Dockerfile yang digunakan proyek. Jika nama Dockerfile berbeda, gunakan `docker build --check -f Dockerfile.dev .`. Pemeriksaan ini dapat menemukan masalah yang bergantung pada konteks, seperti file sumber yang dikecualikan oleh `.dockerignore`. [Pemeriksaan build Docker](https://docs.docker.com/build/checks/)
