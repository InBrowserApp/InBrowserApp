## Cara mengekspor playlist Spotify ke CSV

Login ke Spotify dan buka pengaturan privasi akun. Di bagian **Download data Anda**, minta **Data akun**. Setelah unduhan siap, buka file ZIP di sini. Jika sudah diekstrak, pilih sekaligus semua file playlist dari unduhan yang sama, misalnya `Playlist1.json` dan `Playlist2.json`. Tautan playlist publik atau file riwayat streaming tidak memuat data ekspor yang diperlukan.

Pilih semua playlist atau satu playlist, lalu unduh CSV. File ini berisi metadata pada saat ekspor, tanpa audio. Konversi berlangsung di browser Anda dan tidak mengubah apa pun di Spotify. Periksa nama playlist dan judul sebelum membagikan spreadsheet.

## Cara mempertahankan urutan lagu di spreadsheet

Setiap item mendapat satu baris, termasuk lagu yang berulang. Jika lagu yang sama ada di posisi pertama dan keempat, CSV menyimpan kedua posisi itu. Untuk mengembalikan urutan awal setelah penyortiran, urutkan secara numerik berdasarkan `playlist_number` lalu `position`. Nomor playlist membedakan playlist bernama sama dalam satu proses konversi.

File memuat judul, artis atau acara podcast, album, tanggal penambahan, dan URI Spotify jika tersedia. Ekspor lama dan lagu lokal mungkin memiliki lebih sedikit detail. Kolom yang datanya tidak tersedia dibiarkan kosong. Item yang tidak dikenali tetap di posisinya dengan jenis `unknown`. Playlist kosong tidak menghasilkan baris. Untuk melihat apa yang benar-benar Anda putar, gunakan [konverter riwayat mendengarkan Spotify ke CSV](/id/tools/spotify-history-to-csv/).

## Membuka file di Excel atau Google Sheets

Jika data tidak otomatis terbagi ke dalam kolom, impor file dengan pengodean UTF-8 dan gunakan koma sebagai pemisah. Teks yang bisa dijalankan sebagai rumus diberi tanda petik tunggal di awal agar tetap terbaca sebagai teks. Untuk menghitung berapa kali sebuah lagu muncul di seluruh playlist, kelompokkan baris berdasarkan `spotify_uri` dan abaikan nilai kosong. Gunakan [konverter CSV ke XLSX](/id/tools/csv-to-xlsx-converter/) untuk menyimpan buku kerja.
