## Periksa CSV sebelum mengimpor

Tempel sel dari spreadsheet atau buka file CSV atau TSV UTF-8. Pastikan pemisah dan matikan opsi header jika baris pertama berisi data. Profil mencakup semua baris data yang diterima, hingga 256 KiB, 100 kolom, dan 50.000 sel termasuk header. Baris kosong dilewati. Baris dengan pemisah tetapi tanpa nilai tetap dihitung.

## Nilai berbeda dan nilai yang muncul sekali

Misalkan kolom berisi `A7`, `B8`, `A7`, dan satu sel kosong. Jumlah sel kosong adalah **1 dari 4 (25%)**. Ada **2 nilai berbeda** karena A7 dihitung sekali dalam jumlah tersebut. Hanya **1 nilai yang muncul sekali**, yaitu B8. Perluas kolom untuk melihat lima nilai tidak kosong yang paling sering; jika jumlahnya sama, urutannya mengikuti kemunculan pertama.

Nilai dibandingkan sebagai teks yang persis sama. `01` dan `1` berbeda, begitu pula huruf besar dan kecil. Spasi dipertahankan sehingga sel yang hanya berisi spasi tidak kosong. Teks literal `NULL` dan `N/A` juga dihitung sebagai teks.

## Bisakah kolom ini menjadi kunci?

Sebelum [menggabungkan file CSV](/id/tools/join-csv-files/), periksa apakah jumlah nilai berbeda sama dengan jumlah baris data. Jika sama, setiap baris memiliki nilai tidak kosong yang berbeda dalam kolom itu. ID berulang bisa valid dalam riwayat pesanan. Periksa di [editor CSV](/id/tools/csv-editor/) sebelum [menghapus duplikat](/id/tools/csv-duplicate-remover/).

Salin atau unduh ringkasan untuk membagikan hitungan tanpa nilai contoh. Laporan memuat nama kolom, jadi periksa informasi sensitif sebelum membagikannya.
