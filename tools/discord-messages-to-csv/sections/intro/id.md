## Pesan Discord apa saja yang bisa saya ekspor?

[Paket data Discord](https://support.discord.com/hc/en-us/articles/360004957991-Your-Discord-Data-Package) berisi pesan yang **Anda kirim sendiri** dalam pesan langsung, obrolan grup, dan saluran server. Minta salinannya di Pengaturan Pengguna → Data & Privasi. Arsip tidak memuat balasan orang lain atau pesan yang Anda hapus sehingga tidak bisa memulihkan percakapan lengkap.

## Menggabungkan saluran atau mengekspor satu saluran

Buka ZIP untuk menggabungkan folder saluran. Hanya file JSON berisi pesan yang dibaca. Untuk satu saluran, ekstrak `messages.json` dari foldernya dan buka secara terpisah. Paket lama dengan `messages.csv` sudah berisi file CSV sehingga tidak diproses oleh alat ini.

Batasnya 512 MiB per ZIP, 32 MiB per file pesan, total 512 MiB file pesan, dan 500.000 pesan.

Setiap baris menyimpan waktu pengiriman asli, ID pesan, teks, dan tautan lampiran. Misalnya, pesan dalam `Messages/c123456789012345678/messages.json` memiliki nilai `123456789012345678` di kolom `channel_id`. Jika Anda membuka JSON saja, informasi folder tidak tersedia sehingga kolom ini kosong. Tautan bisa kedaluwarsa. CSV menyimpan tautan tanpa mengunduh lampiran.

## Menjaga keutuhan ID panjang di Excel

Pilih **Data → Dari Teks/CSV** dan atur kedua kolom ID ke **Teks** sebelum memuat data. Jika CSV dibuka langsung, Excel bisa membulatkan ID yang lebih panjang dari 15 digit. File UTF-8 menggunakan koma sebagai pemisah dan tanda kutip untuk mempertahankan pergantian baris dalam pesan. Apostrof ditambahkan di awal sel yang dapat dibaca sebagai rumus.

Filter menurut saluran di [editor CSV](../csv-editor/). Sebelum membagikan cuplikan, periksa apakah teks berisi informasi pribadi dan [hapus kolom sensitif](../csv-column-redactor/) seperti tautan lampiran.
