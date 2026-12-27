## Cara membuat tabel LaTeX dari CSV atau sel Excel

Tempel CSV atau sel dari Excel atau Google Spreadsheet, atau buka berkas CSV atau TSV dalam UTF-8. Konverter mendeteksi koma, tab, titik koma, dan garis vertikal. Jika jumlah kolom keliru, pilih pemisah secara manual. Untuk buku kerja lengkap, [ekspor satu lembar ke CSV](../spreadsheet-data-export/) dahulu.

Perataan berlaku untuk semua kolom. Aktifkan header agar baris pertama dicetak tebal dengan garis di bawahnya. Tempel kode di isi dokumen atau simpan sebagai `table.tex` dan sertakan dengan `\input{table.tex}`. Berkas hanya berisi potongan kode `tabular`. Untuk menambahkan judul atau nomor, letakkan di dalam lingkungan `table`.

## Bagaimana karakter khusus ditangani?

Baris data `"Research & development",25%` menjadi `Research \& development & 25\% \\`. Tanda & pertama dicetak sebagai teks, sedangkan yang kedua memisahkan kolom. Tanda kutip yang mengapit bidang dihapus saat dibaca. Nilai seperti `0012` tetap memiliki nol di depan.

Tanda dolar, garis bawah, dan garis miring terbalik diperlakukan sebagai teks. Pergantian baris di dalam tanda kutip menjadi spasi. Tambahkan rumus setelah konversi. Untuk beberapa bahasa, gunakan misalnya XeLaTeX dengan fon yang mendukung karakter terkait.

## Garis standar atau booktabs?

Secara bawaan, `\hline` tidak memerlukan paket tambahan. Untuk jarak lebih lebar dan ketebalan garis yang bervariasi seperti pada artikel ilmiah, aktifkan **booktabs** dan tambahkan `\usepackage{booktabs}` sebelum `\begin{document}`. Kode memakai `\toprule` di atas, `\midrule` di bawah header, dan `\bottomrule` di bawah tabel.

Teks panjang tidak terbungkus otomatis dan tabel tidak terbagi ke beberapa halaman. Hapus kolom yang tidak perlu di [editor CSV](../csv-editor/) dan periksa hasilnya di dokumen atau [pratinjau LaTeX](../latex-previewer/).
