## Gabungkan beberapa saluran Slack dalam satu lembar kerja

Buka ZIP hasil ekspor ruang kerja Slack untuk menggabungkan file JSON harian seperti `general/2024-01-01.json`. Nama folder menunjukkan percakapan asal. Folder pesan langsung bisa menggunakan ID sebagai nama. Hanya percakapan yang disertakan dalam ekspor yang tersedia.

Anda juga dapat memilih beberapa file JSON harian sekaligus. Sertakan `users.json` atau `org_users.json` dari ruang kerja yang sama untuk mencari nama pengirim. Jika folder tidak tersedia, kolom saluran menampilkan ID saluran yang tercantum dalam pesan. Jika ID tersebut juga tidak tersedia, kolom ini dibiarkan kosong. Jika tidak ada profil yang cocok, periksa ID pengirim.

## Cara menemukan balasan dalam utas

Setiap baris mewakili satu pesan. Filter berdasarkan saluran dan bandingkan `thread_ts` pada balasan dengan `ts` pada pesan induk. Misalnya, balasan dengan nilai `thread_ts` sebesar `1704067200.000100` merujuk pada pesan dengan stempel waktu tersebut di saluran yang sama. Impor kedua kolom sebagai teks di Excel agar semua digit tetap utuh. Kolom waktu yang mudah dibaca menggunakan UTC.

CSV mempertahankan teks hasil ekspor, termasuk kode penyebutan di Slack, serta nama file jika tersedia. Pesan bot dan kiriman berbagi file juga disertakan. Peristiwa administratif, catatan penyuntingan dan penghapusan, subtipe yang tidak didukung, dan entri dengan format yang salah dihitung sebagai entri yang dilewati. Alat ini tidak menyusun ulang tata letak yang kompleks atau reaksi emoji. Urutan baris mengikuti urutan file. Jika isi file saling tumpang tindih, pesan bisa muncul lebih dari sekali.

## Sebelum membagikan CSV

Konversi berlangsung di perangkat Anda tanpa membuka tautan atau lampiran. Dalam CSV berformat UTF-8, tanda petik tunggal ditambahkan di awal teks yang mungkin dibaca sebagai rumus oleh aplikasi lembar kerja. Periksa apakah teks pesan memuat informasi pribadi dan gunakan [alat penyamaran data kolom CSV](../csv-column-redactor/) untuk menghapus pengenal. Untuk struktur JSON lainnya, coba [konverter JSON ke CSV](../json-to-csv-converter/).
