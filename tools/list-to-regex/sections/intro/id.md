## Ubah kolom teks menjadi regex

Tempel satu nilai per baris dari spreadsheet, daftar kata kunci, atau laporan. Generator memperlakukan setiap entri sebagai teks literal, melewati baris kosong, menghapus duplikat persis, dan mempertahankan perbedaan huruf besar dan kecil. Matikan pemangkasan jika spasi di awal atau akhir penting. Daftar tetap berada di browser Anda.

Gunakan untuk memfilter laporan berdasarkan beberapa halaman landing, mencari salah satu ID produk, atau mengelompokkan variasi ejaan merek. Untuk satu baris yang dipisahkan koma, gunakan [konverter daftar](../comma-separated-list-converter/) terlebih dahulu agar setiap entri berada di baris tersendiri.

## Cara kerja pola

Coba contoh `v1.2`, `C++`, dan `A|B`. Pencocokan nilai utuh menghasilkan `^(?:v1\.2|C\+\+|A\|B)$`. Tanda pipa tanpa escape memisahkan pilihan. Garis miring terbalik membuat titik, tanda tambah, dan pipa dalam `A|B` menjadi karakter literal. Grup non-capturing memastikan kedua jangkar berlaku untuk semua pilihan.

- **Nilai utuh** memakai `^` dan `$`. Pola cocok dengan `v1.2`, tetapi tidak dengan `v1x2` dan `v1.20`.
- **Mengandung** menghilangkan kedua jangkar agar pencarian dapat menemukan `C++` dalam `Learn C++ today`.
- **Diawali dengan** hanya mempertahankan `^`. Gunakan untuk awalan path seperti `/shop/`.
- **Diakhiri dengan** hanya mempertahankan `$`. Gunakan untuk ekstensi seperti `.pdf`.

Entri yang lebih panjang didahulukan agar pencarian `cat` dan `catalog` dapat mencocokkan seluruh `catalog`. Panjang pola dihitung dalam unit kode UTF-16, termasuk escape dan jangkar.

## Tempat menempelkan hasil

Salin pola ke kolom regex atau [penguji regex](../regex-tester-replacer/). Output tidak memiliki garis miring pembatas atau flag. Untuk mencari substring, pilih operasi pencarian pada tujuan. Alat yang selalu mencocokkan seluruh kolom tetap memerlukan kecocokan penuh. Sensitivitas huruf besar dan kecil serta perilaku multibaris bergantung pada tujuan.

Jika menyisipkan pola dalam string bertanda kutip di kode sumber, ikuti aturan escape bahasa tersebut. Misalnya, titik literal adalah `\.` dalam kolom regex dan `"\\."` dalam string JSON. Beberapa layanan membatasi panjang pola, jadi coba kelompok yang lebih kecil jika daftar panjang ditolak.
