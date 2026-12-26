## Cara memotong subtitle sesuai klip video

Saat Anda memotong cuplikan dari rekaman yang lebih panjang, file subtitle asli masih menggunakan linimasa seluruh rekaman. Pilih file SRT atau WebVTT, lalu masukkan waktu mulai dan akhir yang sama seperti di editor video. Gunakan posisi akhir pada linimasa asli, bukan durasi klip. Kosongkan akhir untuk mempertahankan semua isi setelah awal.

Periksa cap waktu baru dan unduh file. Untuk pemutar yang mencari subtitle berdasarkan nama, letakkan file video dan subtitle dalam folder yang sama dengan nama yang cocok, seperti `demo.mp4` dan `demo.srt`.

## Apa yang terjadi pada titik potong?

Untuk klip dari **01:30 hingga 02:00**, subtitle pada 01:32–01:35 muncul pada 00:02–00:05. Dua detik awal tanpa subtitle tetap dipertahankan. Waktu juga dapat dimasukkan dalam detik hingga tiga angka desimal, sehingga 90.5 dan 01:30.500 menunjukkan saat yang sama.

Subtitle dari 01:29 hingga 01:31 dipertahankan dari 00:00 hingga 00:01. Subtitle yang berakhir tepat pada 01:30 atau dimulai tepat pada 02:00 dikecualikan. Teks lengkap subtitle yang melewati titik potong tetap dipertahankan; periksa kesesuaiannya dengan audio.

## Format file dan waktu

File unduhan menggunakan UTF-8 dan format subtitle asli. Entri SRT diberi nomor ulang mulai dari 1. File WebVTT mandiri mempertahankan pengenal dan posisi cue. Segmen streaming dengan X-TIMESTAMP-MAP harus terlebih dahulu memiliki linimasa mandiri.

Gunakan [Pemotong Video](/id/tools/video-trimmer/) untuk memotong videonya. Jika subtitle makin tidak sinkron selama pemutaran, gunakan [Sinkronisasi Waktu Subtitle](/id/tools/subtitle-drift-fixer/) untuk memperbaiki pergeseran.
