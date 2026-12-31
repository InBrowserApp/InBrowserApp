## Buat kalender ulang tahun dari kontak Anda

Ekspor buku alamat sebagai file **vCard (.vcf)**. Buka file di sini dan periksa ulang tahun sesuai urutan tanggal dalam setahun. Hapus centang pada kontak yang tidak ingin Anda sertakan, lalu unduh file ICS. Setiap kontak yang dipilih menghasilkan satu acara sepanjang hari yang berulang setiap tahun. Kalender tetap menampilkan Anda sebagai tersedia.

Misalnya, kontak bernama Alex yang berulang tahun pada 5 Maret menghasilkan acara pada 5 Maret setiap tahun. Kalender hanya memuat nama tampilan kontak serta bulan dan tanggal lahir. Tahun kelahiran, usia, nomor telepon, alamat email, dan catatan tidak disertakan.

## Tanggal lahir apa saja yang dikenali?

Alat ini membaca kolom **BDAY** pertama pada setiap kontak. Format yang didukung mencakup `1990-03-05`, `19900305`, serta tanggal tanpa tahun seperti `--0305` atau `--03-05`. Jika nama tampilan tidak ada, alat ini menggunakan nama depan dan nama keluarga. Kontak tanpa nama atau tanggal lahir yang valid dilewati. Kartu duplikat tetap terpisah.

Rangkaian acara dimulai pada tahun kalender saat ini. Ulang tahun pada 29 Februari dimulai pada tahun kabisat pertama yang sesuai dan hanya berulang pada tahun kabisat. Alat ini tidak menggeser tanggal tersebut ke 28 Februari atau 1 Maret.

## Impor ulang tahun ke kalender Anda

Impor file yang diunduh ke Google Kalender, Kalender Apple, atau Outlook. Gunakan kalender terpisah untuk ulang tahun agar daftar mudah diganti nanti. Mengimpor file dua kali dapat membuat acara duplikat. Notifikasi mengikuti setelan kalender Anda.

File mencerminkan data kontak saat konversi. Perubahan kontak setelahnya tidak memperbarui kalender. Anda dapat memeriksa file di [Penampil File Kalender ICS](../ics-calendar-viewer/) atau [menggabungkan file VCF](../vcf-merger/) sebelum konversi.
