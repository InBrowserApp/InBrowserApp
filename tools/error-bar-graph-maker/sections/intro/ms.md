## Bina graf dengan bar ralat daripada data ukuran

Tampal jadual daripada hamparan atau buka fail CSV atau TSV untuk memplot ukuran dengan bar ralat. Gunakan ukuran berulang untuk mengira min dan kebolehubahan bagi setiap kumpulan, atau masukkan nilai pusat dan jarak ralat yang sudah anda kira. Setiap titik menunjukkan nilai pusat yang diukur atau dikira. Garisan dengan sengkang pada kedua-dua hujungnya menunjukkan julat ralat.

## Sediakan data anda

### Ukuran berulang

Pilih **Ukuran berulang** dan gunakan dua lajur. Lajur pertama mengandungi nama kumpulan atau nilai X berangka, manakala lajur kedua mengandungi satu nilai ukuran. Untuk memplot tiga ukuran kumpulan A, masukkan tajuk lajur seperti `Group,Measurement`, kemudian masukkan `A,8`, `A,10` dan `A,12` pada baris berasingan. Ukuran ini menghasilkan min 10 dan sisihan piawai sampel 2.

### Nilai dengan ralat yang telah dikira

Pilih **Nilai dengan ralat** jika anda sudah mengetahui nilai pusat dan saiz bar ralat. Baris seperti `A,10,2` meletakkan titik pada 10 dengan hujung bar pada 8 dan 12. Dengan empat lajur, `A,10,1,3` meletakkan hujung bar pada 9 dan 13. Masukkan ralat sebagai jarak dari nilai pusat dalam unit yang sama dengan ukuran. Gunakan pilihan **Baris pertama mengandungi nama lajur** untuk menetapkan sama ada baris pertama perlu dibaca sebagai data atau dilangkau.

## Pilih perkara yang ditunjukkan oleh bar ralat

Bagi ukuran berulang, **Sisihan piawai sampel (SD)** menerangkan serakan ukuran individu di sekitar minnya. **Ralat piawai min (SEM)** menganggarkan ketepatan min yang dikira daripada ukuran yang bebas antara satu sama lain. Alat ini mengira SEM dengan membahagikan sisihan piawai sampel dengan punca kuasa dua bilangan ukuran. Jika suatu kumpulan hanya mempunyai satu ukuran, graf memaparkan titik tanpa bar ralat.

Jika anda memasukkan ralat sendiri, gunakan **Label bar ralat** untuk menerangkan maksud jarak itu dalam analisis, seperti sisihan piawai atau selang keyakinan 95%. Nyatakan takrif ralat dan saiz sampel dalam laporan supaya pembaca dapat mentafsir selang yang dipaparkan.

## Labelkan paksi, tetapkan skala dan eksport graf

Gunakan pilihan **Kategori** untuk kumpulan seperti kumpulan kawalan atau rawatan. Pilih **Nilai berangka** untuk meletakkan titik masa, dos atau nombor lain pada paksi X mengikut jarak sebenar antara nilainya. Tetapkan label dan unit paksi sebelum mengeksport. Sebagai contoh, masukkan Time dan min untuk paksi X supaya labelnya dipaparkan sebagai Time (min).

Pilih **Muat turun PNG** untuk memasukkan graf ke dalam laporan atau pembentangan. Pilih **Muat turun SVG** supaya penanda, paksi dan teks masih boleh disunting. Pengimportan, pengiraan dan eksport berlaku dalam pelayar.
