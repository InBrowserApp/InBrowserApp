## Ubah array JSON menjadi tabel HTML

Tempel array objek atau buka file JSON berformat UTF-8. Setiap objek menjadi satu baris dan setiap bidang menjadi judul kolom. Jika respons API membungkus daftar dalam bidang seperti `data`, gunakan [pemformat JSON](../json-formatter/) untuk menemukan dan menyalin array saja.

Misalnya, `[{"name":"Maya","score":0},{"name":"Leo","team":"A&B"}]` menghasilkan dua baris dan tiga kolom. Nilai Maya tetap `0`. Nilai Leo tidak ada sehingga selnya kosong. `null` yang dinyatakan secara eksplisit ditampilkan sebagai teks. ID numerik yang panjang tetap mempertahankan semua digitnya.

## Cara bidang bersarang menjadi kolom

Saat penguraian aktif, `{"contact":{"city":"Oslo"}}` membuat kolom bernama `contact.city`. Titik yang merupakan bagian dari nama bidang diberi garis miring terbalik agar kedua jalur tetap berbeda. Matikan penguraian agar setiap objek bersarang tetap berupa JSON ringkas. Array selalu tetap berada dalam satu sel.

## Salin tabel atau unduh halaman

Periksa pratinjau, lalu salin fragmen `<table>` ke sumber HTML laporan atau artikel blog. Judul kolom menggunakan `<th scope="col">` agar pembaca layar dapat mengaitkannya dengan sel data. Konverter menulis `A&B` sebagai `A&amp;B`, memperlakukan tag sebagai teks, dan mengubah jeda baris menjadi `<br>`. CSS situs menentukan tampilannya.

Unduh file HTML mandiri untuk membukanya langsung di browser. Untuk README, gunakan [JSON ke Tabel Markdown](../json-to-markdown-table-converter/). Untuk sel spreadsheet, gunakan [CSV ke Tabel HTML](../csv-to-html-table-converter/).

Konversi berjalan secara lokal. Batasnya adalah 64 KiB input UTF-8, 50 kolom, dan 2.000 sel data termasuk sel kosong.
