## Cara mengubah spreadsheet menjadi dek Anki

Salin dua kolom dari Excel atau Google Sheets dan tempel di sini. Kolom pertama menjadi depan setiap kartu dan kolom kedua menjadi belakang. Anda juga dapat membuka berkas CSV atau TSV UTF-8. Jika baris pertama berisi nama kolom, pilih opsi untuk melewatinya.

Contohnya, `Capital of Japan?,Tokyo` membuat kartu yang menanyakan ibu kota Jepang dan menampilkan Tokyo. Dalam berkas yang dipisahkan koma, apit bidang yang mengandung koma dengan tanda kutip ganda, seperti `"Paris, France",Europe`. Untuk menyertakan ganti baris dalam bidang, apit seluruh bidang dengan tanda kutip. Periksa pratinjau sebelum mengunduh.

## Impor berkas .apkg

Beri nama dek dan unduh paket. Buka di Anki atau pilih File → Impor di Anki Desktop. Paket berisi satu kartu dasar per baris data. Depan dan belakang sudah dipetakan, sehingga Anda tidak perlu memilih pemisah di Anki.

Setiap unduhan baru membuat kumpulan catatan terpisah. Mengimpor paket baru dengan isi yang sama dapat membuat duplikat. Konverter ini hanya menangani teks biasa. Media tidak disematkan, HTML tidak dirender, dan kartu terbalik tidak dibuat. Batasi input hingga 256 KiB dan 5000 kartu.

Untuk memilih dua kolom dari tabel yang lebih besar, gunakan [editor CSV](../csv-editor/). Untuk langsung belajar di browser, coba [pembuat kartu belajar](../flashcard-maker/).
