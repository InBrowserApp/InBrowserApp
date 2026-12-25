## Berapa aksara yang muat dalam satu SMS?

Tampal draf untuk melihat pengekodan dan anggaran bilangan segmen SMS. Telefon mungkin memaparkan beberapa segmen sebagai satu mesej, tetapi penyedia mungkin mengenakan caj bagi setiap segmen.

| Pengekodan       | Satu SMS | Setiap segmen SMS yang lebih panjang |
| ---------------- | -------: | -----------------------------------: |
| GSM-7            |      160 |                                  153 |
| Unicode (UTF-16) |       70 |                                   67 |

Had dinyatakan dalam unit terkod. Mesej yang panjang memerlukan pengepala pada setiap segmen supaya telefon dapat menyatukan bahagiannya. Contohnya, 161 huruf Inggeris biasa memerlukan dua segmen dan meninggalkan 145 unit dalam segmen kedua.

## Mengapa emoji atau tanda petikan melengkung mengubah kiraan?

Kebanyakan huruf Inggeris, digit dan ruang menggunakan satu unit GSM-7. Aksara lanjutan seperti `€`, `^`, `{` dan `}` menggunakan dua unit. Mesej dengan 159 huruf `A` diikuti `€` memerlukan dua segmen.

Satu aksara di luar GSM-7 menukar seluruh draf kepada Unicode. Contohnya, menggantikan apostrof lurus dengan `’` dalam mesej bahasa Inggeris sepanjang 80 aksara boleh menukar satu segmen kepada dua. Setiap aksara Cina dalam `你好` menggunakan satu unit UTF-16. Emoji 🙂 menggunakan dua unit dan emoji gabungan boleh menggunakan lebih banyak.

Pilih aksara dalam senarai untuk mencari kemunculan pertamanya. Pengira menyenaraikan sehingga enam contoh berbeza. Untuk ruang tersembunyi, gunakan [Pemeriksa aksara tidak kelihatan Unicode](/ms/tools/unicode-invisible-character-checker/).

## Apa yang termasuk dalam anggaran

Pengira mengekalkan aksara dua unit bersama dan mengira setiap pemisah baris dalam editor sekali. Ia menggunakan abjad GSM lalai dan mengira Unicode dalam unit UTF-16, sambil memastikan titik kod kekal utuh ketika membahagikan segmen. Penyedia mungkin mengendalikan emoji gabungan secara berbeza, menggantikan tanda baca, menambah teks menarik diri atau menggunakan pengepala lain. Semak mesej akhir dengan penyedia sebelum penghantaran pukal.
