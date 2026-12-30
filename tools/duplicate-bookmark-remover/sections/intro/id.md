## Cara menghapus bookmark duplikat

Ekspor bookmark sebagai file HTML melalui Pengelola Bookmark di Chrome, menu Favorit di Edge, atau Pustaka di Firefox. Simpan file hasil ekspor sebagai cadangan. Buka file di sini untuk membandingkan URL yang berulang dan memeriksa judul serta folder sebelum mengunduh file baru.

Secara default, salinan pertama di setiap folder tetap di tempatnya. Jika Anda menyimpan URL yang sama dua kali di folder **Bacaan** dan sekali di folder **Pekerjaan**, hasilnya menyisakan satu salinan di setiap folder. Jika Anda membandingkan semua folder sekaligus, hanya satu salinan yang tersisa. Kemunculan pertama dan terakhir ditentukan oleh urutan dalam file, terlepas dari tanggal penambahan.

## URL mana yang dianggap duplikat?

Alat ini membandingkan alamat lengkap setelah mendekode entitas HTML dan menghapus karakter spasi di kedua ujungnya. Judul yang berbeda bisa mengarah ke URL yang sama. Tautan tetap terpisah jika ada perbedaan huruf besar dan kecil, protokol, garis miring di akhir, parameter kueri, atau fragmen. Misalnya, `https://example.org/guide#setup` dan `https://example.org/guide#faq` tetap dianggap berbeda.

Alat ini hanya mendukung bookmark HTTP dan HTTPS tanpa informasi login di dalam alamatnya. File baru mempertahankan struktur folder dan subfolder, urutan tautan, judul, serta tanggal penambahan yang valid. Bookmarklet, file lokal, ikon, tag, deskripsi, dan pemisah tidak disertakan. Periksa jumlah tautan yang dikecualikan sebelum menggunakan hasilnya.

## Impor file HTML setelah menghapus duplikat

Gunakan opsi impor bookmark dari HTML di peramban Anda. Biasanya, bookmark yang diimpor akan ditambahkan ke koleksi yang sudah ada. Coba impor di profil terpisah sebelum mengubah koleksi utama. Alat ini tidak bisa mengedit atau menghapus bookmark di peramban Anda.

Untuk melihat bookmark dalam lembar kerja, gunakan [Konverter Bookmark ke CSV](../bookmarks-to-csv-converter/). Untuk membuat file impor dari daftar alamat web, gunakan [Generator HTML Bookmark](../bookmarks-html-generator/).
