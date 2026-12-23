## Cara menggabungkan fail teks mengikut urutan

Pilih dua atau lebih fail atau letakkan bersama. Tambah fail mengikut keperluan, kemudian alihkan setiap fail ke atas atau bawah. Susun mengikut nama untuk meletakkan `part2.txt` sebelum `part10.txt`. Semak pratonton dan muat turun satu fail UTF-8. Fail asal kekal tidak berubah.

## Pemisah mana patut digunakan?

- **Baris baharu** memulakan fail berikutnya pada baris baharu. Jika teks sebelumnya sudah berakhir dengan pemisah baris, tiada pemisah tambahan. Sesuai untuk log harian atau senarai.
- **Baris kosong** meninggalkan sekurang-kurangnya satu baris kosong antara bahagian. Gunakan untuk nota atau bab Markdown.
- **Tiada pemisah** menyambungkan teks secara terus. Contohnya fail yang mengandungi `sun` dan `rise` menjadi `sunrise`.

Hidupkan tajuk nama fail untuk mengenal pasti sumber setiap bahagian. Pemisah baris sedia ada dikekalkan dan yang baharu menggunakan LF. Dengan tajuk dihidupkan, setiap tajuk bermula pada baris sendiri walaupun tanpa pemisah.

## Pengekodan teks dan had fail

Tambah sehingga 100 fail berjumlah 20 MiB. Gunakan UTF-8 atau UTF-16 dengan tanda susunan bait (BOM). Penggabung membuang BOM awal daripada setiap fail dan menulis UTF-8 tanpa BOM. Untuk pengekodan lama, gunakan [penukar pengekodan teks](/ms/tools/text-encoding-converter/) dahulu.

Alat ini menggabungkan teks biasa. Untuk mengekalkan satu pengepala apabila menambah jadual, gunakan [Gabungkan Fail CSV](/ms/tools/merge-csv-files/). Untuk memulihkan bahagian binari bernombor, gunakan [pemecah dan penggabung fail](/ms/tools/file-splitter-joiner/).
