## Cara mengubah riwayat ChatGPT menjadi Markdown

Minta ekspor data di ChatGPT melalui **Pengaturan → Kontrol Data → Ekspor Data**. Unduh arsip dari email setelah siap. Buka ZIP di sini atau ekstrak dan pilih `conversations.json`. Jika ekspor terbagi menjadi file seperti `conversations-000.json` dan `conversations-001.json`, pilih file JSON tersebut bersama-sama.

Cari percakapan menurut judul. Salin Markdown atau simpan satu file **.md**. Unduhan ZIP mencakup **semua percakapan yang dapat dibaca** dalam file yang dibuka, bahkan saat pencarian aktif. Nama setiap file catatan memiliki nomor agar percakapan dengan judul sama tetap terpisah.

## Isi catatan

Setiap catatan dimulai dengan judul percakapan, lalu judul bagian untuk pesan Anda dan jawaban ChatGPT. Daftar Markdown, tautan, dan blok kode berpagar dalam teks pesan dipertahankan. Pratinjau menampilkan teks biasa sehingga tautan dan gambar tersemat tidak dimuat di sini. Periksa konten sensitif dan tautan eksternal sebelum membuka catatan di aplikasi lain atau membagikannya.

Mengedit pertanyaan atau membuat ulang jawaban dapat menghasilkan beberapa cabang. Misalnya, jika Anda meminta dua versi rencana perjalanan, catatan mengikuti cabang yang dipilih saat ekspor dan tidak menggabungkan kedua versi. Jika pesan aktif hilang, konverter menerima satu jalur yang tidak ambigu. Rantai yang terputus, percakapan ambigu, dan percakapan tanpa teks terlihat dihitung sebagai dilewati.

## Batas ekspor

Konverter membaca teks pengguna dan asisten. Pesan tersembunyi, panggilan alat, lampiran, dan data gambar tidak disertakan. Beberapa penanda kutipan ChatGPT mungkin tetap berupa teks. Simpan arsip asli jika Anda memerlukan file atau jawaban lain.

Setiap file JSON maksimal 64 MiB, dengan total JSON percakapan 256 MiB dan 10.000 percakapan per kumpulan. Untuk ZIP yang berisi ZIP lain, gunakan [penampil arsip](../archive-viewer/) untuk mencari file percakapan terlebih dahulu. Untuk mencetak catatan yang disimpan, buka di [konverter Markdown ke PDF](../markdown-to-pdf-converter/).
