## Semak CSV sebelum mengimport

Tampal sel daripada hamparan atau buka fail CSV atau TSV UTF-8. Sahkan pemisah dan matikan pilihan pengepala jika baris pertama mengandungi data. Profil meliputi semua baris data yang diterima, sehingga 256 KiB, 100 lajur dan 50,000 sel termasuk pengepala. Baris kosong dilangkau. Baris yang mempunyai pemisah tetapi tiada nilai tetap dikira.

## Nilai berbeza dan nilai yang muncul sekali

Katakan satu lajur mengandungi `A7`, `B8`, `A7` dan satu sel kosong. Bilangan kosong ialah **1 daripada 4 (25%)**. Terdapat **2 nilai berbeza** kerana A7 dikira sekali sahaja dalam jumlah itu. Hanya **1 nilai muncul sekali**, iaitu B8. Kembangkan lajur untuk melihat lima nilai tidak kosong yang paling kerap; nilai dengan kekerapan sama disusun mengikut urutan kemunculan pertama.

Nilai dibandingkan sebagai teks yang tepat. `01` dan `1` berbeza, begitu juga huruf besar dan kecil. Ruang dikekalkan, jadi sel yang hanya mengandungi ruang tidak kosong. Teks literal `NULL` dan `N/A` juga dikira sebagai teks.

## Bolehkah lajur ini menjadi kunci?

Sebelum [menggabungkan fail CSV](/ms/tools/join-csv-files/), semak sama ada bilangan nilai berbeza sama dengan bilangan baris data. Jika sama, setiap baris mempunyai nilai tidak kosong yang berbeza dalam lajur itu. ID berulang mungkin sah dalam sejarah pesanan. Periksanya dalam [editor CSV](/ms/tools/csv-editor/) sebelum [membuang pendua](/ms/tools/csv-duplicate-remover/).

Salin atau muat turun ringkasan untuk berkongsi kiraan tanpa nilai contoh. Laporan mengandungi nama lajur, jadi periksa maklumat sensitif sebelum berkongsi.
