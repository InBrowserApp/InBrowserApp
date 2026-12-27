## Buka fail BibTeX dalam Excel atau Google Sheets

Eksport pustaka daripada Zotero atau JabRef sebagai fail `.bib` UTF-8, atau gunakan bibliografi daripada projek LaTeX. Letakkan fail di sini, semak pratonton dan muat turun CSV. Import menggunakan koma sebagai pemisah. Tetapkan lajur pengecam sebagai teks untuk mengekalkan sifar di hadapan.

Setiap entri menjadi satu baris mengikut susunan asal. Kunci petikan yang berulang kekal dalam baris berasingan. Penukar berjalan dalam pelayar dan menerima fail sehingga 10 MiB serta jadual sehingga satu juta sel.

## Apa yang berlaku kepada medan BibTeX?

Bagi entri yang bermula dengan `@article{parks2024,`, dua lajur pertama ialah `citation_key` dengan nilai `parks2024` dan `entry_type` dengan nilai `article`. Nama medan menjadi tajuk lajur huruf kecil. Medan seperti `author = {Lee, Kim and Costa, Ana}` menjadi satu sel yang mengandungi **Lee, Kim and Costa, Ana**. Medan yang tiada dibiarkan kosong.

Kurungan berombak atau tanda petikan luar dibuang daripada nilai ringkas. Kurungan berombak dalam, perintah LaTeX, nama makro dan ungkapan yang digabungkan dengan `#` dikekalkan sebagai teks. Penukar melangkau komen, takrif `@string` dan blok `@preamble`. Makro tidak dikembangkan dan medan tidak diwarisi daripada entri lain. Apostrof di hadapan melindungi teks yang mungkin dianggap sebagai formula oleh hamparan.

## Saring rujukan untuk sorotan literatur

Tapis mengikut tahun atau kata kunci, tambah lajur keputusan saringan dan gunakan [Pembuang Pendua CSV](../csv-duplicate-remover/) untuk menyemak DOI berulang. Semak nota dan laluan lampiran sebelum berkongsi. Simpan bibliografi asal untuk petikan.

Untuk eksport RIS, gunakan [Penukar RIS kepada CSV](../ris-to-csv-converter/). Untuk membuat senarai rujukan berformat, gunakan [Penukar Bibliografi](../bibliography-converter/).
