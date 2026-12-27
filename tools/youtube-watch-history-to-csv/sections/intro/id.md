## Ekspor histori tontonan YouTube ke Excel

Di Google Takeout, pilih YouTube dan YouTube Music dan sertakan histori. Pilih JSON jika ingin cap waktu yang lebih mudah diurutkan. Unduh dan ekstrak arsip. Dari folder histori, pilih `watch-history.json` atau `watch-history.html`. Nama berkas mungkin diterjemahkan. Gunakan histori tontonan, bukan histori penelusuran.

Periksa pratinjau, lalu unduh CSV. Impor ke Excel sebagai UTF-8 dengan pemisah koma. Atur kolom ID dan waktu sebagai teks untuk mempertahankan nilai asli. Untuk buku kerja Excel, gunakan [CSV ke XLSX](../csv-to-xlsx-converter/).

## Apa arti setiap baris?

Setiap entri dengan tautan video YouTube yang dikenali mendapat satu baris sesuai urutan berkas. Jika Anda menonton satu video tiga kali, Anda mendapat tiga baris. Kelompokkan berdasarkan `video_id` untuk menghitung tontonan berulang atau `channel` untuk melihat channel yang paling sering muncul. Entri histori tidak menunjukkan berapa lama Anda menonton.

- `watched_at` menyimpan waktu yang diekspor. JSON biasanya menyertakan cap waktu UTC. HTML dapat menampilkan tanggal lokal dan zona waktu.
- `video` menyimpan judul yang ditautkan dalam HTML atau teks aktivitas yang direkam dalam JSON, yang dapat mencakup kata seperti “Ditonton”. `video_url` menyimpan tautan.
- `channel` dan `channel_url` tetap kosong jika tidak tersedia. Entri tanpa tautan video yang dapat digunakan, termasuk beberapa video yang dihapus, dilewati.

## Sebelum membagikan CSV

Konverter berjalan secara lokal dan tidak pernah membuka tautan. Kemungkinan rumus spreadsheet diawali dengan apostrof (`video_id = '-abcdefghij`). Judul dan tautan masih dapat mengungkap minat pribadi. Tinjau berkas di [editor CSV](../csv-editor/) sebelum membagikannya.
