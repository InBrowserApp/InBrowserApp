## Cara memisahkan fail CSV mengikut bilangan baris

Pisahkan fail CSV apabila alat import mengehadkan bilangan baris dalam setiap fail. Pilih fail CSV atau seret dan lepaskannya di sini. Masukkan had dalam **Baris data setiap fail**, kemudian pilih **Pisahkan CSV**. Muat turun dan ekstrak fail ZIP sebelum mengimport fail CSV mengikut turutan nombor.

## Contoh dengan 2,500 baris data

Tetapkan had kepada 1,000 untuk memisahkan `orders.csv` kepada `orders-part-1.csv`, `orders-part-2.csv` dan `orders-part-3.csv`. Bahagian ini masing-masing mengandungi 1,000, 1,000 dan 500 baris data. Setiap bahagian turut mengandungi baris tajuk asal, jadi anda boleh mengimportnya secara berasingan. Jika alat import anda mengira baris tajuk dalam hadnya, tolak satu baris daripada had itu sebelum memisahkan fail.

## Baris tajuk, sel berbilang baris dan format fail

Rekod pertama ialah baris tajuk. Alat ini membaca baris kosong dan pemisah baris dalam medan yang diapit tanda petik mengikut peraturan CSV. Alamat penghantaran atau nota berbilang baris dalam sel yang diapit tanda petik kekal dalam baris data yang sama. Nilai seperti `00123` dikekalkan sebagai teks asal walaupun perisian hamparan kemudian memaparkannya sebagai nombor.

Alat ini mengekalkan pemisah dan pengekodan asal untuk fail UTF-8 dan fail UTF-16 yang mempunyai tanda susunan bait (BOM). Fail CSV diproses dan fail ZIP dihasilkan dalam pelayar. Gunakan [Penyunting CSV](../csv-editor/) untuk menyemak tajuk lajur atau kandungan fail sebelum memisahkannya. Gunakan [Gabungkan Fail CSV Mengikut Lajur](../join-csv-files/) untuk menggabungkan jadual berdasarkan padanan nilai dalam satu lajur.
