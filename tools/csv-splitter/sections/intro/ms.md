## Pisahkan fail CSV mengikut saiz atau bilangan baris

Pilih **Saiz fail** apabila borang muat naik mengehadkan saiz setiap CSV. Pilih **Bilangan baris** apabila alat import mengehadkan bilangan rekod. Pilih **Pisahkan CSV**, muat turun ZIP dan ekstrak fail bernombor sebelum mengimportnya mengikut urutan.

## Cara memisahkan CSV kepada fail 5 MB atau kurang

Tetapkan **Saiz maksimum setiap CSV** kepada `5` dan pilih **MB**. Setiap fail yang diekstrak boleh mengandungi sehingga 5,000,000 bait. Untuk had 500 KB, pilih **KB** dan masukkan `500`. Satu KB ialah 1,000 bait. Had terpakai pada setiap CSV sebelum pemampatan, jadi ZIP itu sendiri mungkin lebih besar atau lebih kecil.

Setiap bahagian mengandungi tajuk. Alat ini mengira bait sebenar yang dikodkan, termasuk tanda petik, penghujung baris, tanda susunan bait dan arahan pemisah jika ada. Apabila rekod berikutnya akan melebihi had, fail baharu dimulakan. Nota yang panjang boleh menyebabkan satu bahagian mempunyai lebih sedikit baris daripada bahagian lain. Jika rekod dan tajuknya tidak muat dalam bahagian kosong, mesej mengenal pasti baris data dan bait yang diperlukan. Tingkatkan had atau edit baris itu sebelum mencuba lagi.

## Contoh dengan 2,500 baris data

Tetapkan had kepada 1,000 untuk memisahkan `orders.csv` kepada `orders-part-1.csv`, `orders-part-2.csv` dan `orders-part-3.csv`. Bahagian ini masing-masing mengandungi 1,000, 1,000 dan 500 baris data. Setiap bahagian turut mengandungi baris tajuk asal, jadi anda boleh mengimportnya secara berasingan. Jika alat import anda mengira baris tajuk dalam hadnya, tolak satu baris daripada had itu sebelum memisahkan fail.

## Baris tajuk, sel berbilang baris dan format fail

Rekod pertama ialah baris tajuk. Alat ini membaca baris kosong dan pemisah baris dalam medan yang diapit tanda petik mengikut peraturan CSV. Alamat penghantaran atau nota berbilang baris dalam sel yang diapit tanda petik kekal dalam baris data yang sama. Nilai seperti `00123` dikekalkan sebagai teks asal walaupun perisian hamparan kemudian memaparkannya sebagai nombor.

Alat ini mengekalkan pemisah dan pengekodan asal untuk fail UTF-8 dan fail UTF-16 yang mempunyai tanda susunan bait (BOM). Fail CSV dan ZIP diproses dalam pelayar. Gunakan [Penyunting CSV](../csv-editor/) untuk menyemak tajuk lajur atau mengedit rekod panjang. Untuk menggabungkan semula bahagian, gunakan [Gabungkan fail CSV](../merge-csv-files/) dan kekalkan urutan nombor fail.
