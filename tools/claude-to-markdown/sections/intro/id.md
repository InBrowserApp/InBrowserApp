## Cara mengubah ekspor Claude ke Markdown

Di Claude versi web atau desktop, buka **Pengaturan → Privasi** dan minta ekspor data. Setelah siap, unduh ZIP dari email. Buka ZIP di sini, atau ekstrak dan pilih hanya `conversations.json`. Log sesi Claude Code dan tautan chat bersama menggunakan format yang berbeda.

Jika Anda hanya menerima `manifest.json`, unduh file ZIP melalui tautan di dalamnya. Buka satu per satu dan ekstrak catatan dari setiap ZIP ke folder terpisah agar file dengan nama yang sama tidak tertimpa.

Cari berdasarkan judul, pilih percakapan, lalu salin Markdown atau simpan satu berkas **.md**. ZIP yang diunduh mencakup semua chat yang terbaca, bahkan saat pencarian aktif. Nama berkas bernomor memisahkan chat dengan judul yang sama. Untuk memakai catatan di Obsidian, ekstrak ZIP ke folder di vault Anda.

## Apa isi setiap catatan?

Percakapan bernama “Garden plan” dimulai dengan `# Garden plan`. Pesan Anda dan jawaban Claude muncul di bawah judul terpisah sesuai urutan dalam ekspor. Daftar, pergantian baris, dan blok kode berpagar dalam pesan dipertahankan. Jika ekspor berisi beberapa versi jawaban, versi tersebut dapat muncul bersama. Konverter tidak menyusun ulang cabang yang dipilih.

Blok teks diprioritaskan daripada bidang teks biasa lama agar jawaban tidak berulang. Percakapan tanpa pesan yang terbaca dilewati. Simpan salinan terpisah dari file yang Anda unggah ke Claude. File asli tidak disertakan dalam ekspor data maupun catatan Markdown.

## Privasi dan batas berkas

Pemrosesan berlangsung di browser ini. Pratinjau menampilkan Markdown sebagai teks biasa dan tidak memuat gambar tertaut. Aplikasi lain dapat membuka tautan eksternal atau merender HTML yang disematkan. Periksa informasi pribadi dan tautan sebelum mengimpor atau membagikan catatan.

Batasnya adalah **64 MiB untuk JSON yang tidak terkompresi** dan **10.000 percakapan**. Gunakan [penampil arsip](../archive-viewer/) untuk mencari JSON jika perlu. Untuk ekspor OpenAI, gunakan [ChatGPT ke Markdown](../chatgpt-to-markdown/). Untuk mencetak catatan tersimpan, coba [Markdown ke PDF](../markdown-to-pdf-converter/).
