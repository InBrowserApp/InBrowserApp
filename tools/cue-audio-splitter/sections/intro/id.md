## Cara memisahkan trek album FLAC atau WAV dengan file CUE

1. Pilih atau seret file audio album lengkap dan file `.cue` yang sesuai. Anda bisa menambahkan keduanya sekaligus atau satu per satu.
2. Periksa judul, waktu mulai, dan durasi dalam daftar trek. Jika waktunya tampak keliru, gunakan file CUE bawaan album tersebut.
3. Pilih **Pisahkan trek**. Unduh trek satu per satu atau pilih **Unduh semua sebagai ZIP** untuk menyimpannya sekaligus.

Album FLAC menghasilkan trek FLAC, sedangkan album PCM WAV menghasilkan trek WAV. Alat ini mendukung audio 16-bit dan 24-bit serta mempertahankan sampel audio, laju sampel, dan kanal. Nama file memuat nomor dan judul trek. Tag keluaran memuat judul, artis, album, dan nomor trek yang tersedia. File diproses di perangkat Anda.

## Cara file CUE menentukan batas trek

File CUE adalah file teks yang mencantumkan trek dalam satu rekaman. Setiap `INDEX 01` menunjukkan awal trek dalam satuan menit, detik, dan frame CD. Sebagai contoh, `03:12:37` berarti 3 menit, 12 detik, dan 37/75 detik. Alat ini menggunakan waktu tersebut untuk memotong tepat pada sampel audio yang sesuai.

Audio dari awal jeda yang ditandai `INDEX 00` hingga `INDEX 01` berikutnya tetap menjadi bagian dari trek sebelumnya. Audio sebelum trek pertama dimulai tetap disertakan di trek 1 sehingga seluruh rekaman tersimpan. Jika file CUE mencantumkan beberapa file, gunakan file CUE yang sesuai dengan satu file album yang ingin Anda pisahkan.

## Mengapa beberapa judul lagu tampil sebagai karakter acak?

File CUE lama terkadang menggunakan pengodean teks regional. Jika pilihan **Pengodean teks CUE** muncul, pilih pengodean yang menampilkan judul dengan benar sebelum memisahkan trek. Anda juga bisa menyimpan file CUE sebagai UTF-8 di editor teks, lalu membukanya kembali.
