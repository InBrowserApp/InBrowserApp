## Ubah daftar URL menjadi bookmark browser

Tempel satu alamat web lengkap per baris, atau buka file TXT, CSV, atau TSV berkode UTF-8. Pada daftar biasa, setiap URL digunakan sebagai judul bookmark. Untuk memberi nama tautan dan mengaturnya dalam folder, salin tabel dari Excel atau Google Sheets beserta baris headernya.

### Ubah CSV menjadi bookmark dengan folder

Gunakan nama kolom `URL`, `Title`, dan `Folder` dalam urutan apa pun. Hanya `URL` yang wajib. Pisahkan kolom dengan koma, titik koma, atau tab. Dalam file yang dipisahkan koma, apit judul yang mengandung koma dengan tanda kutip ganda.

```csv
URL,Title,Folder
https://example.org/guide,"Guide, part 1",Work/Reading
https://example.org/news,News,Work
```

Ini membuat folder Work yang berisi News dan subfolder Reading yang berisi panduan. Gunakan `/` di antara nama folder, hingga 20 tingkat. Kosongkan folder untuk bookmark di tingkat teratas. Jalur yang sama berbagi folder. URL duplikat dipertahankan agar sumber yang sama dapat muncul di folder berbeda.

### Impor file HTML yang diunduh

Periksa rekaman yang dilewati sebelum mengunduh `bookmarks.html`. Hanya URL HTTP dan HTTPS lengkap tanpa informasi login tertanam yang diterima. Pratinjau menampilkan hingga 50 bookmark. File unduhan berisi semua bookmark yang diterima dalam format Netscape Bookmarks HTML.

Di Chrome atau Edge desktop, buka pengelola bookmark atau favorit dan pilih opsi impor dari file HTML. Di Firefox, buka pengelola bookmark, lalu pilih impor dan cadangkan, kemudian impor bookmark dari HTML. Mengimpor ulang file dapat menghasilkan duplikat.

Untuk mengumpulkan alamat dari catatan, [ekstrak URL dari teks](/id/tools/url-extractor/). Untuk memeriksa spreadsheet sebelum mengimpor, buka [Editor CSV](/id/tools/csv-editor/).
