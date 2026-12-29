## Mengekspor pesan Discord ke spreadsheet

Minta data di pengaturan **Data & Privasi** Discord dan sertakan Pesan. Unduh ZIP dari email Discord saat tiba. [Panduan paket data Discord](https://support.discord.com/hc/en-us/articles/360004957991) menjelaskan permintaan dan struktur folder.

Pilih ZIP untuk menggabungkan kanal, atau ekstrak `messages.json` satu kanal dan buka di sini. Periksa pratinjau lalu unduh CSV UTF-8. Konverter membaca file di browser ini, tanpa masuk ke Discord atau membuka tautan lampiran.

## Isi setiap baris CSV

Paket memuat pesan yang Anda kirim di server, obrolan grup, dan pesan langsung. Pesan yang dihapus tidak dapat dipulihkan dan balasan orang lain tidak tersedia. Waktu dan teks asli, termasuk baris baru, dipertahankan. Tautan lampiran hanya berupa teks dan dapat kedaluwarsa.

Contohnya, `Messages/c123456789012345678/messages.json` memiliki ID kanal `123456789012345678`. JSON terpisah tidak memiliki konteks folder sehingga ID kanal kosong. Impor kedua kolom ID sebagai **teks** di Excel atau Google Sheets agar tidak dibulatkan. Sel yang diawali karakter rumus diberi apostrof pelindung.

## Batas dan privasi

Gunakan format JSON saat ini. Paket lama yang hanya berisi transkrip CSV tidak didukung. Batasnya 512 MiB per ZIP, 32 MiB per file pesan, total 512 MiB file pesan, dan 500.000 pesan.

CSV dapat berisi percakapan dan tautan pribadi. Periksa dengan [editor CSV](../csv-editor/) atau [samarkan kolom](../csv-column-redactor/) sebelum membagikannya.
