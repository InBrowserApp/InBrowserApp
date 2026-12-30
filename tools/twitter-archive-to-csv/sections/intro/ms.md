## Cara mengeksport hantaran X kepada CSV

Minta salinan data anda dalam tetapan akaun X (dahulunya Twitter). Apabila muat turun tersedia, ekstrak fail ZIP pada peranti anda dan buka folder `data`. Pilih `tweets.js` atau fail versi lama `tweet.js`. Jika terdapat fail tambahan seperti `tweets-part1.js`, pilih semuanya serentak.

Semak sehingga sepuluh hantaran dalam pratonton dan muat turun CSV lengkap. Alat ini hanya membaca fail hantaran yang dipilih. Kata laluan, mesej langsung dan folder media anda tidak diperlukan. Alat ini membaca data JSON yang diberikan kepada pemboleh ubah dalam fail arkib tanpa menjalankan JavaScript.

## Apakah kandungan setiap baris?

Setiap hantaran yang boleh dibaca menjadi satu baris. Lajur awal memaparkan masa UTC, teks dalam arkib, bilangan suka dan bilangan hantaran semula. Contohnya, dua fail yang masing-masing mengandungi 80 dan 20 hantaran yang sah menghasilkan **100 baris** serta satu baris pengepala. Baris mengikut urutan pemilihan fail, kemudian urutan hantaran dalam arkib. Hantaran pendua dikekalkan.

Jika tersedia, CSV turut mengandungi ID dan pautan hantaran, bahasa, butiran balasan, tanda pagar dan alamat penuh pautan web. Bilangan suka dan hantaran semula adalah setakat tarikh eksport. Pautan pendek dalam teks kekal seperti dalam arkib. Fail media dan fail berasingan untuk hantaran panjang tidak disertakan. Entri tanpa ID atau medan teks yang sah dikira sebagai rekod yang dilangkau.

## Cara mengekalkan ID panjang dalam Excel

Import fail UTF-8 sebagai data yang dipisahkan dengan koma. Tetapkan jenis data bagi lajur ID hantaran dan balasan kepada **Teks** sebelum memuatkan data. Jika fail dibuka terus, Excel mungkin membundarkan nombor yang panjang. Sebagai langkah perlindungan, tanda petik tunggal mungkin ditambah pada awal medan yang boleh ditafsirkan sebagai formula oleh aplikasi hamparan.

Sebelum berkongsi, gunakan [Penyunting CSV](../csv-editor/) untuk menapis baris atau [Penyunting Lajur CSV](../csv-column-redactor/) untuk membuang lajur yang mengandungi maklumat sensitif. Semak juga sama ada teks hantaran mengandungi butiran peribadi.
