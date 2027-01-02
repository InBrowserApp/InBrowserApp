## Cara mengubah ekspor DeepSeek ke Markdown

Buka ZIP hasil ekspor data DeepSeek. Anda juga bisa membuka satu file JSON setiap kali. Untuk arsip yang lebih baru, pilih percakapan di dalam `chat_sessions`. File `chat_session_index.json` berisi daftar percakapan tanpa isi pesannya. Untuk ekspor lama, pilih `conversations.json`.

Cari berdasarkan judul dan pilih percakapan untuk melihat pratinjau Markdown sebagai teks biasa. Salin teksnya atau simpan satu file **.md**. Tombol ZIP mengunduh **semua percakapan yang dapat dibaca**, meskipun pencarian sedang aktif. Nomor pada nama file membedakan catatan dengan judul yang sama.

## Balasan mana yang muncul dalam catatan?

Catatan diawali judul percakapan, lalu subjudul untuk pertanyaan Anda dan balasan DeepSeek. Daftar dan penanda awal serta akhir blok kode tetap seperti dalam teks asli. Blok penalaran, hasil pencarian web, pemanggilan alat, dan lampiran tidak disertakan.

Jika Anda meminta dua versi rencana perjalanan, hanya cabang yang dipilih dalam ekspor yang disertakan. Konverter menelusuri tautan ke pesan induk mulai dari `current_message_id` atau `current_node`. Jika tidak ada pilihan, percakapan hanya diterima bila ada satu alur yang jelas. Rangkaian pesan yang ambigu atau terputus serta percakapan tanpa teks yang dapat dibaca akan dilewati. Simpan arsip asli untuk mengakses balasan alternatif dan file.

## Batas dan privasi

Pemrosesan dilakukan di browser Anda. Batas ukuran setiap file JSON adalah 64 MiB, dengan total hingga 256 MiB untuk semua file JSON dan maksimal 10.000 percakapan. Jika ZIP berisi arsip lain, gunakan [penampil arsip](../archive-viewer/) untuk mencari file percakapan.

Pratinjau tidak memuat gambar atau tautan dari sumber luar. Periksa teks sensitif dan referensi eksternal sebelum membagikan catatan atau membukanya di aplikasi lain. Untuk salinan siap cetak, gunakan [konverter Markdown ke PDF](../markdown-to-pdf-converter/).
