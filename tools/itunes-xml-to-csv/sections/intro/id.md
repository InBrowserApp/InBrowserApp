## Mengekspor perpustakaan atau daftar putar sebagai XML

Di app Musik di Mac, pilih **File → Perpustakaan → Ekspor Perpustakaan**. Untuk mengekspor satu daftar putar, pilih daftar tersebut, lalu pilih **File → Perpustakaan → Ekspor Daftar Putar** dan pilih format XML. Anda juga bisa membuka cadangan lama bernama iTunes Music Library.xml. Basis data iTunes berformat .itl atau paket .musiclibrary harus diekspor ke XML terlebih dahulu.

Pilih file XML, tinjau lagu dalam pratinjau, lalu unduh CSV. Anda tidak perlu masuk ke akun atau memiliki file audio. Untuk daftar putar M3U atau M3U8, gunakan [konverter M3U ke CSV](../m3u-to-csv-converter/).

## Mengapa jumlah baris bisa berubah?

Jika Anda memilih semua lagu, setiap entri dalam kamus Tracks menghasilkan satu baris sesuai urutan dalam XML. Jika Anda memilih daftar putar, urutan baris mengikuti daftar ID lagu di dalamnya. Misalnya, ID 42, 7, dan 42 menghasilkan tiga baris meskipun hanya ada dua lagu berbeda. Referensi ke lagu yang tidak ditemukan dihitung lalu dilewati. Untuk daftar putar cerdas, konverter menggunakan item yang tersimpan dalam file ekspor tanpa menjalankan ulang aturannya.

## Membaca CSV di Excel

Urutkan berdasarkan jumlah pemutaran untuk menemukan lagu yang sering Anda dengarkan atau berdasarkan tanggal ditambahkan untuk melihat lagu yang baru ditambahkan. Kolom yang kosong pada suatu baris berarti nilai tersebut tidak disertakan dalam ekspor. Nilai 80 pada skala 0–100 setara dengan empat dari lima bintang. Durasi dinyatakan dalam milidetik, jadi 180000 berarti tiga menit.

Impor CSV dengan pengodean UTF-8 dan pemisah koma, lalu atur format ID sebagai teks. Sel yang menyerupai rumus diberi tanda petik tunggal di awal sebagai pengaman. Jalur file lokal tidak disertakan, tetapi riwayat mendengarkan lagu tetap bisa mengungkap informasi pribadi. Periksa file sebelum membagikannya atau [ubah CSV menjadi buku kerja Excel](../csv-to-xlsx-converter/).
