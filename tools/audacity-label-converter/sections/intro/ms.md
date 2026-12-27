## Tukar label Audacity kepada cap masa bab

Eksport trek label sebagai fail TXT standard dalam Audacity. Buka di sini atau tampal barisnya. Penukar mengesan format daripada baris pertama yang tidak kosong dan mengekalkan urutan asal. Semuanya berjalan dalam pelayar anda.

Dalam [fail label Audacity standard](https://manual.audacityteam.org/man/importing_and_exporting_labels.html), tab memisahkan saat mula, saat akhir dan teks pilihan. Label titik mempunyai masa yang sama. Rantau mempunyai masa akhir yang lebih lewat. Rantau berikut bermula pada 65.25 saat.

```text
65.250000	80.500000	Petua rakaman
```

Hasilnya ialah `01:05.25–01:20.5 Petua rakaman`. Untuk mendapatkan `01:05 Petua rakaman` bagi penerangan, pilih permulaan saat penuh. Ini membuang masa akhir dan membundarkan ke bawah. Simpan fail asal jika anda memerlukan masa yang tepat.

## Import cap masa ke dalam Audacity

Tampal satu entri setiap baris, seperti `00:00 Selamat datang` atau `1:02:03 Soalan`. Untuk rantau, sambungkan kedua-dua masa dengan tanda sempang atau en dash tanpa ruang. Gunakan sehingga enam tempat perpuluhan. Muat turun fail TXT dan import sebagai label dalam Audacity. Permulaan bab menjadi label titik.

Gunakan tab sebenar antara lajur dalam fail label. Gunakan eksport standard tanpa baris frekuensi. Fail audio, fail projek dan blok sari kata SRT bukan sebahagian daripada format ini.

## Sebelum menerbitkan bab

Untuk [bab YouTube](https://support.google.com/youtube/answer/9884579), mula pada `00:00`, sediakan sekurang-kurangnya tiga cap masa dalam urutan menaik dan pastikan setiap bab, termasuk yang terakhir, sekurang-kurangnya sepuluh saat. Semak tempoh akhir dengan video. Untuk nota rancangan podcast dan JSON, hantar permulaan bab ke [Penjana Bab Podcast](/ms/tools/podcast-chapter-generator/).
