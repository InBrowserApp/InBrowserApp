## Cara mengekspor postingan X ke CSV

Minta salinan data Anda melalui pengaturan akun X (sebelumnya Twitter). Setelah unduhan siap, ekstrak ZIP di perangkat Anda dan buka folder `data`. Pilih `tweets.js` atau file versi lama `tweet.js`. Jika ada file tambahan seperti `tweets-part1.js`, pilih semuanya sekaligus.

Periksa hingga sepuluh postingan dalam pratinjau, lalu unduh CSV lengkap. Alat ini hanya membaca file postingan yang Anda pilih. Anda tidak perlu memberikan kata sandi, pesan langsung, atau folder media. Alat ini membaca data JSON yang ditetapkan ke variabel dalam file arsip tanpa menjalankan JavaScript.

## Apa isi setiap baris?

Setiap postingan yang dapat dibaca menjadi satu baris. Kolom awal menampilkan waktu UTC, teks dalam arsip, jumlah suka, dan jumlah postingan ulang. Misalnya, dua file yang masing-masing berisi 80 dan 20 postingan valid menghasilkan **100 baris** ditambah satu baris judul. Baris mengikuti urutan pemilihan file, lalu urutan postingan di dalam arsip. Postingan duplikat tetap disertakan.

Jika tersedia, CSV juga memuat ID dan tautan postingan, bahasa, detail balasan, tagar, serta alamat lengkap tautan web. Jumlah suka dan postingan ulang sesuai dengan tanggal ekspor. Tautan pendek dalam teks tetap seperti yang tersimpan di arsip. File media dan file terpisah untuk postingan panjang tidak disertakan. Entri tanpa ID atau kolom teks yang valid dihitung sebagai entri yang dilewati.

## Cara mempertahankan ID panjang di Excel

Impor file UTF-8 sebagai data yang dipisahkan dengan koma. Sebelum memuat data, atur tipe kolom ID postingan dan balasan menjadi **Teks**. Jika Anda membuka file secara langsung, Excel dapat membulatkan angka yang panjang. Sebagai perlindungan, nilai yang mungkin dibaca sebagai rumus oleh aplikasi lembar kerja dapat diawali tanda petik tunggal.

Sebelum berbagi, gunakan [Editor CSV](../csv-editor/) untuk memfilter baris atau [Penyunting Kolom CSV](../csv-column-redactor/) untuk menghapus kolom yang berisi data sensitif. Periksa juga apakah teks postingan memuat informasi pribadi.
