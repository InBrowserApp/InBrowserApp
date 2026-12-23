## Cara menghasilkan teks dari baris CSV

Tempel rentang spreadsheet atau buka file CSV atau TSV UTF-8. Sertakan nama kolom di baris pertama. Tulis pesan dan pilih kolom untuk menyisipkan penandanya pada kursor. Setiap baris mengisi templat yang sama sekali, sesuai urutan asli.

Misalnya, mulai dengan tabel ini.

```csv
Name,Order
Mina,0042
Alex,0075
```

Dengan `Halo {{Name}}, pesanan Anda {{Order}} sudah siap.`, pesan pertama berbunyi **Halo Mina, pesanan Anda 0042 sudah siap.** Pesan berikutnya memakai Alex dan 0075. Pilih baris kosong antar-pemberitahuan atau satu pergantian baris untuk daftar produk. Salin hasil atau unduh satu file TXT.

## Cara kerja penanda

Nama kolom peka huruf besar kecil. Spasi di sekitar nama dihapus; spasi di dalamnya diperbolehkan, seperti `{{First name}}`. Pastikan header unik dan hindari kurung kurawal serta pergantian baris. Sel kosong tidak menyisipkan apa pun. Nilai tetap berupa teks, sehingga nol di depan terjaga dan penanda di dalam nilai tidak diperluas lagi.

Apit sel CSV yang berisi koma atau pergantian baris dengan tanda kutip. Baris kosong antarrekaman dilewati. Jika kolom terlihat salah, periksa pemisah atau perbaiki data di [Editor CSV](/id/tools/csv-editor/).

## Gabungan surat teks biasa

Gunakan untuk pengingat, deskripsi katalog, atau daftar referensi. Pemrosesan tetap di browser. Alat tidak mengirim pesan atau menjalankan kode templat. Tinjau hasil sebelum membagikannya. Untuk membuat dokumen berformat terpisah per baris, gunakan [Pengisi Templat Word](/id/tools/word-template-filler/).
