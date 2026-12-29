## Cara mengekspor riwayat browser ke CSV

Gunakan salinan profil browser desktop Anda. Cari folder profil terlebih dahulu, lalu tutup browser sepenuhnya sebelum menyalin basis data. Jika tidak, kunjungan terbaru dapat tertinggal dalam log tulis-dahulu terpisah. Buka kembali alat ini dan pilih salinannya.

- Chrome atau Edge — Cari jalur profil di `chrome://version` atau `edge://version`. Salin berkas bernama `History` tanpa ekstensi dari folder itu.
- Firefox — Buka `about:support` dan cari folder profil. Salin `places.sqlite`. Hanya kunjungan yang diekspor, bukan markah.

Untuk berkas JSON Google Takeout, gunakan [riwayat Chrome ke CSV](../chrome-history-to-csv-converter/). Untuk ekspor markah HTML, gunakan [markah ke CSV](../bookmarks-to-csv-converter/).

## Apa arti setiap baris?

Setiap kunjungan tercatat mendapat satu baris, yang terbaru lebih dulu. Dua kunjungan ke halaman yang sama menghasilkan dua baris. Judul berasal dari catatan halaman dan mungkin berubah sejak kunjungan. Kunjungan menunjukkan waktu halaman dibuka, bukan lamanya Anda di sana.

Konverter memperhitungkan tanggal awal berbeda pada Chromium dan Firefox. Misalnya, `visited_utc` dapat berisi `2024-01-01T00:00:00.123456Z`. Impor kolom sebagai teks di Excel untuk mempertahankan keenam digit pecahan. Kelompokkan berdasarkan `hostname` untuk menghitung kunjungan ke setiap host.

## Sebelum membagikan CSV

Basis data tetap di browser ini. CSV berisi alamat lengkap yang dapat memuat istilah pencarian, tautan pribadi, atau detail akun. Tinjau kolom `url` dan `title` di [editor CSV](../csv-editor/) sebelum berbagi. Teks yang dapat ditafsirkan sebagai rumus spreadsheet diawali apostrof.
