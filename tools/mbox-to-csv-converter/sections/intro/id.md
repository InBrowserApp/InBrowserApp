## Ekspor kotak surat ke spreadsheet

Pilih satu berkas MBOX untuk membuat indeks email yang dapat dicari. Pratinjau menampilkan hingga sepuluh pesan. Unduh CSV untuk memfilter seluruh kotak surat berdasarkan pengirim atau menemukan setiap balasan dengan subjek tertentu. Setiap pesan mendapat satu baris sesuai urutan berkas, meski beberapa termasuk percakapan yang sama.

- Gmail — Ekstrak arsip Google Takeout dan pilih berkas `.mbox` di folder Mail.
- Thunderbird — Untuk folder MBOX, pilih berkas bernama misalnya `Inbox`. `Inbox.msf` yang sesuai hanyalah indeks.
- Apple Mail — Buka folder `.mbox` hasil ekspor dan pilih berkas bernama `mbox`.

## Isi CSV

Lima nama kolom tetap sama di semua bahasa. `Date` menyimpan teks header dan zona waktunya. `From` dan `To` berisi nama dan alamat. `Subject` berisi subjek yang telah didekode, dan `Message-ID` membantu mengidentifikasi salinan email yang sama. Nilai yang hilang tetap kosong. Misalnya, pesan kepada dua orang memiliki kedua penerima dalam satu sel.

Impor berkas sebagai UTF-8 dengan pemisah koma. Pilih kolom teks agar tanggal tetap seperti tertulis. Apostrof melindungi teks yang dapat dibaca sebagai rumus spreadsheet. CSV masih dapat mengungkap alamat dan subjek pribadi.

Bandingkan jumlahnya dengan jumlah pesan satu per satu di aplikasi email. Baris pemisah yang rusak dapat menyebabkan pesan terlewat. Alat ini membaca hingga 64 KiB header per pesan.

Isi pesan dan lampiran tidak disertakan. Untuk membaca email lengkap, gunakan [penampil MBOX](../mbox-viewer/). Untuk berkas EML, EMLX, atau MSG terpisah, gunakan [konverter email ke CSV](../email-to-csv-converter/).
