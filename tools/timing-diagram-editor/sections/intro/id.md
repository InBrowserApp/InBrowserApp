## Membuat diagram pewaktuan digital

Pilih **Tambahkan sinyal** untuk menambah baris. Masukkan nama singkat dan ketik bentuk gelombangnya. Setiap karakter mewakili satu interval dengan durasi yang sama. Letakkan sinyal pada baris terpisah agar Anda dapat membandingkan waktu perubahannya pada satu sumbu.

Pilih **Muat contoh** untuk melihat sinyal clock, data, dan handshake dalam satu diagram. Ubah nama atau bentuk gelombang untuk melihat pratinjau langsung diperbarui. Gunakan **Urungkan** untuk memulihkan kumpulan sinyal sebelumnya setelah menghapus baris atau memuat contoh.

## Membaca dan mengedit keadaan sinyal

- `0` berarti level logika rendah, sedangkan `1` berarti level logika tinggi.
- `x` menandai keadaan yang tidak diketahui. Diagram menampilkannya sebagai area berarsir.
- `z` menandai impedansi tinggi. Diagram menampilkannya sebagai garis putus-putus.
- `.` meneruskan keadaan sebelumnya selama satu interval. Jika diawali titik, keadaan awalnya tidak diketahui. Gunakan spasi untuk memisahkan bagian bentuk gelombang agar lebih mudah dibaca.

Dalam contoh, `DATA` menggunakan `x.0.1...z.`. Keadaannya tidak diketahui selama dua interval, lalu rendah selama dua interval dan tinggi selama empat interval. Dua interval terakhir berimpedansi tinggi. Bandingkan perubahan ini dengan `CLK`, yang berganti antara level rendah dan tinggi pada setiap interval. Edit satu karakter untuk melihat bagaimana pergeseran transisi mengubah diagram pewaktuan.

## Mengekspor diagram pewaktuan untuk dokumentasi

Pilih **Unduh SVG** untuk menyimpan diagram vektor bagi dokumen, slide, atau catatan desain. Pilih **Unduh WaveJSON** untuk menyimpan nama sinyal dan deretan keadaannya sebagai JSON yang dapat digunakan di WaveDrom. Kedua file memuat sinyal dengan bentuk gelombang yang valid dan tidak kosong, serta menggunakan interval waktu yang sama dengan pratinjau.
