## Cara mendapatkan riwayat mendengarkan Spotify

Di akun Spotify, buka pengaturan privasi dan minta unduhan data. Data akun mencakup riwayat streaming terbaru. Pilih riwayat streaming lengkap untuk tahun yang lebih lama. Setelah unduhan siap, buka ZIP di sini atau pilih file JSON musik bersama-sama. Contoh nama file `StreamingHistory_music_0.json` atau `Streaming_History_Audio_2023-2024_0.json`.

Gunakan satu ekspor setiap kali. Unduhan yang tumpang tindih dapat menghitung pemutaran yang sama dua kali. File dapat berisi alamat IP dan informasi perangkat. Alat ini membaca file di browser tanpa terhubung ke akun Anda.

## Jelajahi riwayat mendengarkan per tahun

Pilih tahun untuk melihat total bulanan dan hingga sepuluh artis serta sepuluh lagu berdasarkan waktu mendengarkan. Pilih semua tahun untuk membandingkan total tahunan. Salin ringkasan periode yang dipilih untuk menyimpannya di luar browser.

Waktu berasal dari `msPlayed` atau `ms_played`. Memutar lagu selama 90 detik lalu 30 detik menghasilkan dua pemutaran dan dua menit. Lagu dikelompokkan menurut artis dan judul, sehingga rekaman dengan kredit dan judul yang sama menjadi satu entri.

## Mengapa total bisa berbeda dari Spotify Wrapped

Setiap pemutaran dengan waktu lebih dari nol dihitung, termasuk lagu yang dilewati setelah beberapa detik. Seluruh durasi masuk ke bulan saat pemutaran berakhir dalam UTC. Lagu yang berakhir tepat setelah tengah malam pada 1 Januari UTC dihitung pada tahun baru. Wrapped dapat menggunakan periode laporan dan aturan penghitungan yang berbeda.

Laporan mengecualikan episode podcast, buku audio, dan catatan tanpa tanggal valid, durasi positif, artis, atau judul lagu. Untuk spreadsheet per baris, buka file riwayat di [Pengonversi JSON → CSV](../json-to-csv-converter/). Untuk memeriksa playlist yang disimpan, gunakan [Konverter M3U ke CSV](../m3u-to-csv-converter/).
