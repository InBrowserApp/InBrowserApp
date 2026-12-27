## Cara mengekspor bookmark browser ke spreadsheet

Di Chrome, buka Pengelola Bookmark dan pilih **Ekspor bookmark** dari menunya. Di Edge, buka Favorit dan pilih **Ekspor favorit**. Di Firefox, buka pustaka bookmark dan gunakan **Impor dan Cadangkan** lalu pilih “Ekspor Markah ke HTML”. Pilih HTML, bukan cadangan JSON Firefox.

Jatuhkan file HTML UTF-8 di sini, periksa pratinjau, lalu unduh CSV. Buka di Excel, Numbers, atau Google Sheets untuk mengurutkan berdasarkan folder atau mencari URL berulang. Konverter membaca file secara lokal tanpa mengunjungi halaman tersimpan atau memuat ikon bookmark. CSV dapat berisi tautan pribadi, jadi periksa sebelum membagikannya.

## Isi CSV

Setiap bookmark web menjadi satu baris dalam urutan asli. Judul kolomnya `URL`, `Title`, `Folder`, dan `AddedUTC`. Misalnya folder Standards di dalam Work memiliki jalur `Work/Standards`. Tautan tingkat teratas memiliki folder kosong. Alamat berulang tetap disimpan meskipun judulnya sama.

Dalam nama folder, `/` diganti dengan `~1` dan `~` dengan `~0`. Pembuat HTML markah menggunakan kolom tambahan `FolderEncoding` untuk mengembalikan karakter aslinya.

Konverter membaca `ADD_DATE` sebagai detik Unix dan menulis cap waktu UTC jika tersedia. Tanggal yang hilang dibiarkan kosong. Judul dan jalur yang dapat diawali rumus spreadsheet diberi apostrof di depan.

## Entri apa yang dilewati?

Konverter menerima tautan HTTP dan HTTPS tanpa informasi login tertanam. Bookmarklet, file lokal, dan halaman pengaturan browser dilewati. Folder kosong dan pemisah tidak menghasilkan baris. Batas file adalah 20 MiB; ekspor besar dengan jalur panjang berulang juga dapat melampaui batas keluaran.

Untuk membuat ulang file impor browser setelah mengedit spreadsheet, gunakan [Pembuat HTML Bookmark](/id/tools/bookmarks-html-generator/). Untuk mengumpulkan tautan dari halaman web biasa, gunakan [Ekstraktor Tautan HTML](/id/tools/html-link-extractor/).
