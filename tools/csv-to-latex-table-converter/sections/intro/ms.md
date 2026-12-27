## Cara menukar CSV atau sel Excel kepada jadual LaTeX

Tampal CSV atau sel daripada Excel atau Helaian Google, atau buka fail CSV atau TSV dalam UTF-8. Penukar mengesan koma, tab, koma bertitik dan garis menegak. Jika bilangan lajur salah, pilih pembatas sendiri. Untuk buku kerja penuh, [eksport satu helaian ke CSV](../spreadsheet-data-export/) dahulu.

Penjajaran digunakan pada semua lajur. Aktifkan pengepala untuk menebalkan baris pertama dan menambah garis di bawahnya. Tampal kod dalam isi dokumen atau simpan sebagai `table.tex` dan sertakan dengan `\input{table.tex}`. Fail hanya mengandungi cebisan kod `tabular`. Untuk menambah kapsyen atau nombor, letakkannya dalam persekitaran `table`.

## Bagaimanakah aksara khas diproses?

Baris data `"Research & development",25%` menjadi `Research \& development & 25\% \\`. Tanda & pertama dicetak sebagai teks dan yang kedua memisahkan lajur. Tanda petik yang mengapit medan dibuang semasa bacaan. Nilai seperti `0012` mengekalkan sifar di hadapan.

Tanda dolar, garis bawah dan garis miring terbalik dianggap sebagai teks. Pemisah baris dalam tanda petik menjadi ruang. Tambah formula selepas penukaran. Untuk teks berbilang bahasa, gunakan misalnya XeLaTeX dengan fon yang menyokong aksara berkenaan.

## Garis biasa atau booktabs?

Pilihan lalai menggunakan `\hline` tanpa pakej tambahan. Untuk jarak lebih luas dan ketebalan garis yang berbeza seperti dalam makalah ilmiah, aktifkan **booktabs** dan tambah `\usepackage{booktabs}` sebelum `\begin{document}`. Kod menggunakan `\toprule` di bahagian atas, `\midrule` di bawah pengepala dan `\bottomrule` di bahagian bawah.

Teks panjang tidak dibalut secara automatik dan jadual tidak dipecahkan merentas halaman. Buang lajur yang tidak diperlukan dalam [penyunting CSV](../csv-editor/) dan semak hasilnya dalam dokumen atau [pratonton LaTeX](../latex-previewer/).
