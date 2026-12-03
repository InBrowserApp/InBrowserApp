## Periksa perubahan pada sitemap

Bandingkan sitemap XML sebelum dan sesudah desain ulang, migrasi CMS, atau perubahan pembuat sitemap. Temukan URL baru, lihat halaman yang tidak lagi tercantum, dan periksa alamat mana yang muncul lebih dari sekali di salah satu berkas. Perbandingan dilakukan di browser dengan berkas atau XML yang Anda masukkan.

## Bandingkan berkas sebelum dan sesudah perubahan

Tempel XML asli atau pilih **Buka berkas XML** di bagian **Sebelum**. Masukkan versi baru di bagian **Sesudah**, lalu pilih **Bandingkan sitemap**. Pilih **Muat contoh** untuk melihat sitemap yang menambahkan kategori, menghapus halaman lama, dan mencantumkan satu URL dua kali.

Untuk situs besar, bandingkan dua indeks sitemap untuk melihat perubahan pada daftar URL sitemap turunan. Untuk memeriksa tiap halaman, buka sitemap turunan yang bersesuaian dari setiap versi, lalu bandingkan kedua berkas itu.

## Baca perbedaan URL

**Ditambahkan** dan **Dihapus** menampilkan URL yang hanya ada dalam satu versi. **Ada di keduanya** menampilkan URL yang tercantum di kedua versi. **Duplikat** menghitung kemunculan di setiap berkas, jadi sebuah URL dapat muncul di sana dan di grup lain. Filter URL menurut bagian teksnya, lalu pilih **Salin URL** untuk menempelkan daftar hasil filter ke daftar periksa migrasi atau spreadsheet.

Alat ini membaca nilai `<loc>` dan mencocokkan teks URL secara utuh setelah membuang spasi di awal dan akhir. Host, string kueri, atau garis miring penutup yang berbeda akan dianggap sebagai URL yang berbeda. Perubahan pada `lastmod` atau kolom lain tidak mengubah pengelompokan URL. Jika suatu URL hilang dari sitemap baru, periksa apakah URL tersebut memang sengaja dihapus, lalu cek halaman di situs secara terpisah.
