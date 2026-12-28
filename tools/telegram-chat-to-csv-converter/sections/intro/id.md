## Bagaimana mengekspor chat Telegram ke CSV?

Di Telegram Desktop, buka percakapan, gunakan menu tiga titik dan pilih **Ekspor riwayat percakapan**. Pilih JSON sebagai format. Anda dapat membatalkan pilihan media jika hanya memerlukan teks pesan. Setelah ekspor selesai, buka `result.json` di sini.

Jika ekspor akun berisi beberapa percakapan dalam `chats.list`, pilih satu chat. Pratinjau dan unduhan hanya mencakup percakapan itu. Buka berkas UTF-8 di [editor CSV](/id/tools/csv-editor/) atau [konversi CSV ke Excel](/id/tools/csv-to-xlsx-converter/).

## Apa isi setiap baris?

Satu pesan dapat berisi teks biasa dan potongan berformat. Misalnya, `["Meet at ", {"type":"bold","text":"10"}]` menjadi `Meet at 10` dalam satu sel. CSV mempertahankan ganti baris dan teks tautan yang terlihat. Pemformatan dihilangkan dan berkas tertaut tidak pernah diunduh.

Setiap baris mencakup ID chat dan pesan, tanggal asli, pengirim, teks pesan, serta ID balasan atau jalur media jika ada. Peristiwa layanan mencatat pelaku dan tindakan. Foto tanpa keterangan dapat memiliki jalur tanpa teks. Tanggal tetap seperti saat diekspor tanpa konversi zona waktu.

## Mengapa beberapa rekaman dilewati?

Entri tanpa ID pesan atau tanggal, atau dengan jenis pesan yang tidak dikenali, dilewati. Spreadsheet tidak menyertakan buku alamat akun, tetapi nama, ID, dan jalur berkas masih dapat mengidentifikasi orang. [Samarkan kolom sensitif](/id/tools/csv-column-redactor/) sebelum berbagi. Nilai yang dapat dijalankan sebagai rumus spreadsheet diberi apostrof di awal.
