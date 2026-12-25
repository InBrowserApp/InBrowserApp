## Cara menukar jadual Markdown kepada CSV

Tampal sumber Markdown asal daripada README, nota atau balasan sembang. Anda juga boleh membuka fail `.md` berkod UTF-8. Jika terdapat beberapa jadual, pilih satu berdasarkan tajuk lajurnya. Pratonton memaparkan sehingga 10 baris. Salin atau muat turun untuk mengeksport seluruh jadual yang dipilih termasuk pengepala.

Jadual contoh ini mempunyai dua lajur. Tanda titik bertindih pada baris pemisah menjajarkan kuantiti ke kanan dalam Markdown.

```markdown
| Item       | Kuantiti |
| ---------- | -------: |
| Teh, hijau |        2 |
| Kopi       |        3 |
```

Baris yang menetapkan penjajaran tidak disertakan dalam CSV. Koma dalam nama item pertama kekal di antara tanda petik supaya nilai itu tidak terpisah kepada dua lajur.

```csv
"Item","Kuantiti"
"Teh, hijau","2"
"Kopi","3"
```

## Mengapa jadual hilang atau terbahagi kepada lajur tambahan?

Gunakan jadual gaya GitHub dengan garis menegak sebagai pemisah lajur. Pastikan bilangan lajur pada baris pengepala dan baris pemisah sepadan. Tinggalkan satu baris kosong sebelum dan selepas jadual untuk memisahkannya daripada teks lain. Jadual dalam blok kod dianggap sebagai contoh. Buang tanda petik terbalik yang mengapit blok kod sebelum menukarnya. Untuk jadual yang disalin daripada paparan halaman web, gunakan [Penukar Jadual HTML kepada CSV](/ms/tools/html-to-csv-converter/).

Tulis `A \| B` untuk mengekalkan garis menegak dalam sel. Letakkan garis sendeng terbalik sebelum garis menegak walaupun dalam kod sebaris. Teks pautan dan kandungan kod sebaris dikekalkan manakala penanda penegasan dibuang. Tanda petik berganda dalam medan CSV ditulis dua kali.

## Membuka fail dalam hamparan

Fail yang dimuat turun mengandungi tanda tertib bait UTF-8 (BOM) untuk membantu perisian hamparan mengenal pasti teks dalam pelbagai bahasa. Apostrof ditambah pada awal nilai yang menyerupai formula. Import nombor pengenalan sebagai teks untuk mengekalkan sifar di hadapan. Gunakan [Penyunting CSV](/ms/tools/csv-editor/) untuk mengubah nilai atau [Penyunting Jadual Markdown](/ms/tools/markdown-table-editor/) untuk menukar CSV kembali kepada Markdown.
