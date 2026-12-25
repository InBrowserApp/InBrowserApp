## Membuat bagan Gantt dari spreadsheet

Susun tiga kolom berisi nama tugas, tanggal mulai, dan tanggal selesai. Tambahkan kolom keempat jika Anda ingin mencatat progres. Gunakan format `YYYY-MM-DD` untuk kedua kolom tanggal. Salin baris data tanpa judul kolom dan tempel ke **Daftar tugas**. Anda juga bisa mengetik setiap baris dengan pemisah koma. Apit nama tugas yang mengandung koma dengan tanda kutip ganda.

Misalnya, `Desain,2026-05-06,2026-05-12,80` menghasilkan batang sepanjang tujuh hari dengan progres 80%. Dalam contoh ini, pengembangan dimulai pada 9 Mei sehingga desain dan pengembangan berjalan bersamaan selama empat hari. Peluncuran berlangsung satu hari karena tanggal mulai dan selesainya sama, yaitu 21 Mei.

## Membaca linimasa

Setiap baris mewakili satu tugas. Waktu berjalan dari kiri ke kanan. Batang menunjukkan durasi yang dijadwalkan, termasuk hari pertama dan terakhir. Bagian yang lebih gelap menunjukkan pekerjaan yang sudah selesai. Kosongkan progres jika belum diketahui. Masukkan 0 jika tugas belum dimulai.

Urutan tugas mengikuti urutan input. Akhir pekan dan hari libur ikut dihitung. Gunakan [Kalkulator hari kerja](/tools/business-days-calculator/) untuk menghitung hari kerja secara terpisah. Perubahan tanggal hanya memengaruhi baris tersebut. Untuk jadwal dengan tugas yang saling bergantung, coba buat diagram Gantt di [Pratinjau Mermaid](/tools/mermaid-previewer/).

## Membagikan rencana proyek

Gunakan PNG untuk slide atau tempel gambar yang disalin ke laporan. SVG tetap tajam saat ukurannya diubah untuk dicetak. Keduanya menyertakan judul, nama tugas, dan tanggal. Periksa informasi sensitif sebelum membagikannya. Bagan dibuat langsung di browser Anda.

Untuk proyek besar, bagi rencana menjadi beberapa tahap dengan maksimal 50 tugas dan 366 hari kalender per tahap. Anda dapat menyiapkan baris data di [Editor CSV](/tools/csv-editor/).
