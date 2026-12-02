## Cara memperbaiki subtitle yang makin tidak sinkron

1. Pilih file SRT atau WebVTT mandiri. Alat ini mengisi dua waktu subtitle secara otomatis dari awal dan akhir file. Anda bisa mengubahnya untuk memakai dua baris yang Anda kenali.
2. Untuk setiap titik sinkronisasi, temukan bagian video yang sesuai dengan baris subtitle itu, lalu masukkan waktu mulai yang seharusnya pada **Waktu yang benar di video**. Pilih dua momen yang berjauhan dalam versi video yang sama.
3. Bandingkan waktu pada pratinjau, lalu unduh subtitle hasil koreksi dalam format asli. File tetap di perangkat Anda.

## Contoh koreksi saat selisih waktu berubah

Misalnya, subtitle pada 00:00:10.000 seharusnya tampil pada 00:00:11.000 di video, dan subtitle pada 00:01:50.000 seharusnya tampil pada 00:01:53.000. Masukkan kedua pasangan waktu itu. Subtitle pada 00:01:00.000 akan berpindah ke 00:01:02.000. Waktu mulai dan selesai mengikuti penyesuaian yang sama. Jika semua baris meleset dengan selisih yang sama, gunakan selisih itu pada kedua titik sinkronisasi.

## Isi file hasil koreksi

File hasil memuat teks subtitle asli. Pengaturan segmen, gaya, dan wilayah tampilan WebVTT ikut disertakan, dan penanda waktu di dalam teks ikut disesuaikan dengan segmennya. Bagian yang waktunya sebelum 00:00 dipangkas. Dua titik sinkronisasi mengoreksi selisih waktu yang berubah dengan laju tetap dalam versi video yang sama. Untuk membuka format subtitle atau pengodean lain terlebih dahulu, gunakan **Konverter Subtitle**. Alat ini membaca file UTF-8 dan file UTF-16 dengan penanda urutan byte (BOM), lalu menulis hasil dalam UTF-8.
