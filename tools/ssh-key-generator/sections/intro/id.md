## Apa itu pasangan kunci SSH?

Pasangan kunci SSH adalah kunci publik dan kunci privat yang digunakan untuk autentikasi ke server, host Git, sistem deployment, dan layanan lain berbasis SSH. Kunci publik dapat dibagikan. Kunci privat harus tetap rahasia.

Alat ini membuat kunci Ed25519, RSA, ECDSA, dan ML-DSA-44 + Ed25519 berformat OpenSSH sepenuhnya di browser Anda. Alat ini juga menampilkan sidik jari SHA-256, yaitu nilai ringkas yang biasanya ditampilkan OpenSSH saat Anda memverifikasi kunci.

## Kapan menggunakan alat ini

- Buat kunci pengembangan untuk server uji, remote Git, kontainer, atau lingkungan lab sementara.
- Buat kunci Ed25519 saat Anda membutuhkan bawaan modern dan ringkas untuk akses SSH baru.
- Buat kunci RSA saat layanan lama tidak mendukung Ed25519.
- Salin kunci publik ke `authorized_keys` sambil menjaga kunci privat tetap di perangkat Anda.

## Cara memilih algoritme

Ed25519 adalah pilihan bawaan terbaik untuk sebagian besar kunci SSH baru karena kecil, cepat, dan didukung luas oleh versi OpenSSH saat ini. RSA berguna untuk kompatibilitas dengan appliance lama, server Git legacy, atau persyaratan kebijakan yang masih mengharapkan kunci RSA.

Untuk RSA, 4096 bit adalah nilai bawaan yang konservatif. Kunci 2048-bit yang lebih kecil lebih cepat dan masih umum, tetapi banyak tim kini memilih 3072 atau 4096 bit untuk kunci baru berumur panjang.

ECDSA menyediakan kurva P-256, P-384, dan P-521. Pilih kurva yang didukung sistem tujuan Anda.

ML-DSA-44 + Ed25519 adalah algoritme tanda tangan hibrida pascakuantum untuk autentikasi SSH. Kunci `ssh-mldsa44-ed25519` yang dihasilkan menggunakan format yang diaktifkan secara bawaan di [OpenSSH 10.6](https://www.openssh.org/txt/release-10.6). Pastikan klien dan server Anda mendukung format ini. Klien dan server menegosiasikan pertukaran kunci pascakuantum, seperti `mlkem768x25519-sha256`, secara terpisah dari kunci autentikasi Anda.

Untuk membuat kunci FIDO2, hubungkan kunci keamanan Anda dan jalankan `ssh-keygen -t ed25519-sk` di perangkat Anda. Jika autentikator memerlukan ECDSA, gunakan `ssh-keygen -t ecdsa-sk`. Anda memerlukan autentikator untuk masuk.

## Hal yang perlu diperhatikan

- Enkripsi kunci privat aktif secara bawaan. Gunakan frasa sandi yang panjang dan unik untuk kunci pribadi Anda. Anda dapat menonaktifkan enkripsi untuk otomatisasi atau penggunaan sementara.
- Simpan kunci privat dengan izin ketat, seperti `chmod 600 <key-file>`.
- Jangan tempelkan kunci privat ke tiket, chat, log, atau halaman web yang tidak dikenal.
- Rotasi kunci ketika laptop, rahasia CI, atau cadangan yang berisi kunci privat mungkin terekspos.
