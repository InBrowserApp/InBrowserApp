## Ubah label Audacity menjadi stempel waktu bab

Ekspor trek label sebagai file TXT standar di Audacity. Buka di sini atau tempel barisnya. Konverter mendeteksi format dari baris pertama yang tidak kosong dan mempertahankan urutan asli. Semua proses berjalan di browser.

Dalam [file label Audacity standar](https://manual.audacityteam.org/man/importing_and_exporting_labels.html), tab memisahkan detik awal, detik akhir, dan teks opsional. Label titik memiliki waktu yang sama. Rentang memiliki waktu akhir yang lebih lambat. Rentang berikut dimulai pada 65.25 detik.

```text
65.250000	80.500000	Tips perekaman
```

Hasilnya adalah `01:05.25–01:20.5 Tips perekaman`. Untuk mendapatkan `01:05 Tips perekaman` dalam deskripsi, pilih awal dalam detik bulat. Ini menghapus akhir dan membulatkan ke bawah. Simpan file asli jika memerlukan waktu yang tepat.

## Impor stempel waktu ke Audacity

Tempel satu entri per baris, seperti `00:00 Selamat datang` atau `1:02:03 Pertanyaan`. Untuk rentang, hubungkan kedua waktu dengan tanda hubung atau en dash tanpa spasi. Gunakan hingga enam angka desimal. Unduh file TXT dan impor sebagai label di Audacity. Awal bab menjadi label titik.

Gunakan karakter tab asli di antara kolom file label. Gunakan ekspor standar tanpa baris frekuensi. File audio, file proyek, dan blok subtitle SRT tidak termasuk dalam format ini.

## Sebelum menerbitkan bab

Untuk [bab YouTube](https://support.google.com/youtube/answer/9884579), mulai pada `00:00`, berikan setidaknya tiga stempel waktu dalam urutan naik dan sediakan setidaknya sepuluh detik untuk setiap bab, termasuk yang terakhir. Periksa durasi terakhir terhadap video. Untuk catatan acara podcast dan JSON, kirim awal bab ke [Pembuat Bab Podcast](/id/tools/podcast-chapter-generator/).
