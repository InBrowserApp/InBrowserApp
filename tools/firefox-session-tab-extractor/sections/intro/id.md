## Cara menemukan cadangan sesi Firefox

Jika Firefox terbuka tanpa tab Anda, coba **Riwayat → Pulihkan Sesi Sebelumnya** terlebih dahulu. Jika Anda memiliki cadangan dan ingin mempertahankan jendela saat ini, Anda bisa mengekstrak alamat yang tersimpan sebagai markah. Alat ini membaca file yang Anda pilih tanpa mengubah profil Firefox.

Di komputer, masukkan `about:support` di Firefox dan buka folder profil. Di dalam `sessionstore-backups`, cari file seperti `recovery.jsonlz4`, `recovery.baklz4`, dan `previous.jsonlz4`. Saat Firefox ditutup, Anda mungkin juga menemukan `sessionstore.jsonlz4` di folder profil. Salin file ke tempat yang aman sebelum memulai ulang Firefox karena sesi yang lebih baru bisa menimpa cadangan.

## Tab mana saja yang bisa diambil tautannya?

Pilih satu salinan cadangan atau file sesi Firefox dalam format JSON yang tidak dikompresi. Pratinjau menampilkan hingga 20 tab. Setiap jendela yang tersimpan mendapat folder bernomor seperti `Firefox 1`. Jika Anda mengunjungi halaman A, B, dan C dalam satu tab lalu kembali ke B, hanya B yang muncul. Jika dua tab menampilkan B, Anda mendapat dua markah.

Hasil ekspor mempertahankan urutan tab untuk tautan HTTP dan HTTPS. Halaman internal, file lokal, dan URL yang memuat informasi login dilewati. Tab dan jendela yang sudah ditutup, jendela pribadi, serta sisa riwayat setiap tab tidak disertakan. HTML tidak bisa memulihkan status login, formulir, atau grup tab.

## Membuka halaman dari tautan yang ditemukan

Unduh `bookmarks.html`. Di Firefox, pilih **Kelola Markah → Impor dan Cadangan → Impor Markah dari HTML**. Proses impor menambahkan markah. Jika Anda mengimpor dua kali, markah akan terduplikasi. Simpan cadangan dan HTML untuk penggunaan pribadi karena judul halaman dan URL bisa memuat informasi pribadi.

File dari `bookmarkbackups` berisi markah yang disimpan, bukan tab terbuka. Gunakan [konverter markah Firefox](/id/tools/firefox-bookmarks-to-html-converter/) untuk file tersebut. Untuk membuat spreadsheet berisi tautan yang ditemukan, ubah HTML yang sudah diunduh dengan [konverter markah ke CSV](/id/tools/bookmarks-to-csv-converter/).
