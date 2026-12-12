## Pisahkan file CSV berdasarkan ukuran atau jumlah baris

Pilih **Ukuran file** jika formulir unggah membatasi ukuran setiap CSV. Pilih **Jumlah baris** jika sistem impor membatasi jumlah rekaman. Pilih **Pisahkan CSV**, unduh ZIP dan ekstrak file bernomor sebelum mengimpornya secara berurutan.

## Cara memisahkan CSV menjadi file berukuran maksimal 5 MB

Atur **Ukuran maksimum per CSV** ke `5` dan pilih **MB**. Setiap file yang diekstrak dapat berisi hingga 5.000.000 byte. Untuk batas 500 KB, pilih **KB** dan masukkan `500`. Satu KB adalah 1.000 byte. Batas berlaku untuk setiap CSV sebelum kompresi, sehingga ZIP itu sendiri bisa lebih besar atau lebih kecil.

Setiap bagian menyertakan header. Alat menghitung byte terkode yang sebenarnya, termasuk tanda kutip, akhir baris, tanda urutan byte, dan direktif pemisah jika ada. Jika rekaman berikutnya akan melampaui batas, alat memulai file baru. Catatan panjang dapat membuat satu bagian berisi lebih sedikit baris daripada bagian lain. Jika rekaman dan headernya tidak muat dalam bagian kosong, pesan menunjukkan baris data dan byte yang dibutuhkan. Tingkatkan batas atau edit baris tersebut sebelum mencoba lagi.

## Contoh dengan 2.500 baris data

Tetapkan batas 1.000 untuk memisahkan `orders.csv` menjadi `orders-part-1.csv`, `orders-part-2.csv`, dan `orders-part-3.csv`. Masing-masing berisi 1.000, 1.000, dan 500 baris data. Setiap bagian memuat header asli agar bisa diimpor secara terpisah. Jika sistem impor menghitung header sebagai satu baris, kurangi batasnya satu baris sebelum memisahkan file.

## Header, sel berisi beberapa baris, dan format file

Rekaman pertama dijadikan header. Baris kosong dan baris baru di dalam bidang yang diapit tanda kutip diproses sesuai format CSV. Alamat pengiriman atau catatan beberapa baris dalam satu sel yang diapit tanda kutip tetap berada dalam satu baris data. Nilai seperti `00123` tetap sama seperti teks aslinya, meski aplikasi spreadsheet kemudian menampilkannya sebagai angka.

Alat ini mempertahankan pemisah dan pengodean asli untuk file UTF-8 dan file UTF-16 yang memiliki penanda urutan byte (BOM). CSV dan ZIP diproses di browser Anda. Gunakan [Editor CSV](../csv-editor/) untuk memeriksa judul kolom atau mengedit rekaman panjang. Untuk menggabungkan kembali bagian-bagiannya, gunakan [Gabungkan file CSV](../merge-csv-files/) dan pertahankan urutan nomor file.
