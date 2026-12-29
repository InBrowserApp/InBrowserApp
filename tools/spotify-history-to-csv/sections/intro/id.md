## Cara mengekspor riwayat mendengarkan Spotify ke Excel

Minta data Anda melalui pengaturan privasi akun Spotify. Data akun mencakup riwayat streaming terbaru. Untuk pemutaran yang lebih lama, minta riwayat streaming lengkap. Buka ZIP yang diunduh di sini atau pilih semua file JSON riwayat bersama-sama. Cari nama seperti `StreamingHistory_music_0.json`, `StreamingHistory_podcast_0.json`, dan `Streaming_History_Audio_2023-2024_0.json`.

Unduh CSV dan buka di Excel atau Google Sheets. Jika semuanya muncul dalam satu kolom, impor sebagai UTF-8 dengan koma sebagai pemisah. Setiap pemutaran memiliki satu baris, termasuk pemutaran berulang dan pemutaran berdurasi nol milidetik. Gunakan satu ekspor setiap kali agar unduhan yang tumpang tindih tidak dihitung dua kali.

## Apa arti setiap baris?

Cap waktu mencatat waktu pemutaran berakhir dalam UTC. Ekspor standar memiliki ketelitian hingga menit. Durasi adalah waktu yang diputar, bukan panjang penuh lagu. Contohnya, `90000` milidetik adalah 90 detik. Untuk membandingkan waktu mendengarkan menurut artis, jumlahkan milidetik dalam tabel pivot dan bagi dengan `3600000` untuk mendapatkan jam.

## Kolom kosong dan privasi

Sel dibiarkan kosong jika data tidak tersedia atau formatnya tidak valid. Rekaman tanpa waktu berakhir yang valid atau jumlah milidetik berupa bilangan bulat nonnegatif dilewati. CSV tidak menyertakan kolom akun, alamat IP, perangkat, dan lokasi. Namun, CSV tetap mengungkap kebiasaan mendengarkan, jadi periksa sebelum membagikannya. Apostrof melindungi teks yang mungkin ditafsirkan spreadsheet sebagai rumus.

Untuk peringkat dan total bulanan, gunakan [Statistik Mendengarkan Spotify](../spotify-listening-stats/). Untuk menyimpan buku kerja Excel, gunakan [CSV ke XLSX](../csv-to-xlsx-converter/).
