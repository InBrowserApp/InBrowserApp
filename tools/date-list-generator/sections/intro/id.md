## Cara membuat daftar semua tanggal antara dua tanggal

Pilih tanggal mulai dan akhir. Biarkan **Hari** dengan interval **1** untuk setiap hari kalender, atau pilih **Minggu** dan masukkan **2** untuk jadwal setiap dua minggu mulai dari tanggal pertama. Tanggal akhir hanya muncul jika sesuai jadwal. Untuk daftar hari kerja atau akhir pekan saja, pilih hari yang sesuai.

Misalnya, dari Jumat `2026-05-01` hingga Selasa `2026-05-05`, **Senin sampai Jumat** menghasilkan 1, 4, dan 5 Mei. Hari libur nasional tetap disertakan. Untuk menghitung hari kerja tanpa hari libur tertentu, gunakan [kalkulator hari kerja](../business-days-calculator/).

## Bagaimana dengan tanggal 29, 30, atau 31?

Tanggal bulanan mengikuti tanggal awal dalam bulan. Daftar bulanan yang dimulai pada `2024-01-31` berlanjut dengan `2024-02-29`, `2024-03-31`, dan `2024-04-30`. Jika dimulai pada 30 April, tanggal berikutnya adalah 30 Mei, meskipun 30 April adalah hari terakhir bulan tersebut. Untuk aturan kalender yang lebih kompleks, coba [penguji RRULE](../rrule-tester/).

## Tempel tanggal ke Excel atau Google Spreadsheet

Format bawaan `YYYY-MM-DD` mempertahankan urutan tahun, bulan, dan hari saat diurutkan sebagai teks. Tanggal seperti `03/04/2026` bisa berarti 4 Maret atau 3 April, tergantung pengaturan wilayah. Atur kolom tujuan sebagai teks sebelum menempel agar tampilannya tetap sama.

Tambahkan kolom hari untuk meletakkan nama hari setelah tab. Salin daftar atau unduh file teks UTF-8 dengan satu tanggal per baris. Daftar dapat berisi hingga 10.000 tanggal. Tanggal mengikuti tahun kabisat kalender Gregorian dan tidak bergeser karena waktu musim panas.
