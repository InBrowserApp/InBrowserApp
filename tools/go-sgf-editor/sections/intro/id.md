## Buka dan putar ulang partai Go dari file SGF

Buka file `.sgf` atau tempel satu partai Go, lalu pilih **Muat SGF**. Gunakan tombol navigasi untuk menelusuri rekaman. Jika ada beberapa kelanjutan dari suatu posisi, pilih variasi yang ingin diikuti. Batu yang sudah ditata, batu handicap, giliran yang dilewati, dan komentar dari file tetap tersimpan dalam rekaman.

## Catat langkah, variasi, dan komentar

Pilih papan 9×9, 13×13, atau 19×19 untuk rekaman baru. Pilih titik perpotongan garis untuk menaruh batu sesuai giliran, atau pilih **Lewati giliran** untuk tidak menaruh batu. Anda dapat kembali ke posisi sebelumnya dan memainkan langkah lain untuk membuat variasi. Gunakan **Komentar posisi** untuk menjelaskan langkah atau menambahkan catatan pelajaran. Pilih **Unduh SGF** untuk menyimpan seluruh cabang, atau salin SGF untuk dibuka di penampil Go atau alat analisis.

## Apa itu Smart Game Format?

SGF adalah format teks untuk merekam permainan papan. Rekaman Go menyimpan langkah, susunan batu, komentar, dan variasi dalam struktur bercabang. Dalam contoh papan 9×9 ini, Hitam menaruh batu di tengah dan Putih memiliki dua pilihan langkah lanjutan.

```text
(;FF[4]GM[1]CA[UTF-8]SZ[9];B[ee](;W[ge])(;W[eg]))
```

File diproses di peramban Anda. Editor menangani satu partai Go dalam satu waktu di papan persegi berukuran maksimal 25×25.
