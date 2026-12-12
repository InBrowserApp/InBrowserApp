## Cara mengekstrak tabel dari PDF

Buka faktur, rekening koran, atau laporan dalam format PDF. Buka halaman yang memuat tabel, lalu buat kotak yang mencakup judul kolom dan semua baris tabel. Pilih **Gunakan seluruh halaman** jika halaman tersebut hanya berisi tabel.

Periksa **Pratinjau tabel** untuk melihat bagaimana data akan tampil di spreadsheet. Jika dua kolom menyatu atau ada nilai yang masuk ke kolom yang salah, buka **Atur pemisah kolom** lalu geser pemisah ke celah di antara kolom. Pilih **Unduh Excel** untuk mendapatkan buku kerja XLSX yang dapat diedit, atau **Unduh CSV** untuk mendapatkan file dengan pengodean UTF-8 yang dapat diimpor ke aplikasi lain.

## Gabungkan tabel lintas halaman PDF

Jika rekening koran atau laporan mengulang tata letak tabel yang sama, buka halaman pertama tabel. Pilih header dan barisnya, tanpa menyertakan nomor halaman dan catatan kaki dalam kotak. Periksa pemisah kolom, pilih **Gabungkan halaman**, atur **Halaman terakhir**, lalu pilih **Pratinjau tabel gabungan**. Alat menerapkan area dan pemisah yang sama pada setiap halaman berurutan.

Misalnya, jika halaman 2 hingga 5 semuanya dimulai dengan `Date`, `Description`, dan `Amount`, hasilnya mempertahankan satu header dan melewati tiga baris berulang. **Lewati baris pertama yang cocok** hanya berlaku pada baris pertama setiap halaman berikutnya jika semua sel cocok. Nonaktifkan untuk tabel tanpa header. Transaksi duplikat di bagian lain tetap ada dalam tabel.

Periksa batas halaman dalam pratinjau. Penyalinan dan unduhan menyertakan seluruh tabel gabungan tanpa label halaman. Jika kolom bergeser, header mencakup beberapa baris, atau rekaman berlanjut ke halaman berikutnya, periksa baris tersebut secara manual. Tata letak yang berbeda dapat diekspor secara terpisah. Halaman tanpa teks yang dapat dipilih di area yang dipilih menghentikan proses dan menampilkan nomor halaman.

## PDF yang paling cocok

Alat ini membaca teks yang dapat dipilih di area yang Anda tandai, lalu menyusunnya menjadi baris dan kolom. Hasilnya lebih baik jika tabel memiliki garis pemisah yang terlihat atau teksnya sejajar secara konsisten. Jika PDF merupakan hasil pindai, jalankan OCR terlebih dahulu agar teksnya dapat dipilih. Periksa total dan kode pengenal di pratinjau sebelum menggunakannya di spreadsheet.

Anda dapat memilih tabel lain dan mengekspornya secara terpisah tanpa perlu membuka ulang PDF. PDF dan data yang diekstrak diproses di browser Anda.

File Excel menyimpan kode pengenal yang diawali nol sebagai teks. Pada file CSV, tanda petik tunggal ditambahkan di depan teks yang menyerupai rumus agar aplikasi spreadsheet dapat membukanya sebagai data.
