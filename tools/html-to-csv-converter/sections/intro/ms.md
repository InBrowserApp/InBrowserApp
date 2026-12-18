## Ekstrak jadual daripada halaman web

Salin jadual dalam pelayar dan tampalkannya dalam kotak sumber. Jika papan keratan mengandungi HTML, penukar menggunakan penandaan itu. Jika hanya teks biasa dipaparkan, salin unsur `<table>` daripada sumber halaman atau buka fail HTML UTF-8 yang disimpan. Alamat web sahaja tidak akan memuatkan halaman.

Pilih jadual apabila terdapat lebih daripada satu. Pratonton menunjukkan sehingga 10 baris. Salin atau muat turun seluruh jadual yang dipilih, termasuk baris pengepala. Muat turun mengandungi tanda susunan bait UTF-8 untuk membantu hamparan mengenali teks bukan bahasa Inggeris.

## Cara sel jadual menjadi medan CSV

Setiap `<tr>` menjadi baris. Sel yang mengandungi `Teh, hijau` diikuti kuantiti `2` menjadi `"Teh, hijau","2"`. Tanda petikan berganda dalam nilai digandakan. Pemisah baris daripada `<br>` kekal dalam medan yang dipetik. Gunakan [editor CSV](/ms/tools/csv-editor/) untuk menyemak atau mengubah nilai.

Sel bercantum mengekalkan teksnya di kedudukan kiri atas. Kedudukan lain yang diliputi `rowspan` atau `colspan` kosong. Baris pendek dilengkapkan dengan medan kosong. Jadual bersarang disenaraikan secara berasingan dan teksnya tidak dimasukkan ke dalam jadual induk.

## Apa yang dieksport?

Penukar membaca struktur HTML secara setempat. Ia tidak menjalankan skrip, mengambil imej atau menggunakan CSS. Unsur dengan atribut `hidden` dilangkau. Pautan menyumbangkan teksnya. Warna, formula dan kawalan interaktif tidak dihasilkan semula.

Nilai yang kelihatan seperti formula hamparan diawali apostrof. Semak data yang tidak dipercayai sebelum membukanya dan import pengecam sebagai teks untuk mengekalkan sifar di hadapan. Untuk penukaran terbalik, gunakan [CSV kepada jadual HTML](/ms/tools/csv-to-html-table-converter/).
