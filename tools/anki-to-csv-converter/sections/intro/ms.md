## Membuka dek Anki dalam hamparan

Pilih **dek Anki (.apkg)** untuk melihat pratonton nota. Muat turun fail CSV dan import fail itu ke dalam Excel, Google Sheets atau LibreOffice Calc menggunakan pengekodan UTF-8 dengan koma sebagai pemisah. Semasa mengimport, tetapkan format lajur kepada teks supaya angka sifar di hadapan dikekalkan dan nilai tidak ditukar kepada tarikh secara automatik.

Secara lalai, penukar mengekstrak teks yang boleh dibaca daripada HTML. Contohnya, `<b>Paris</b>` menjadi **Paris**. Pilih **Kekalkan HTML asal** untuk mengekalkan kod HTML seperti yang disimpan. Dalam kedua-dua mod, penukar tidak membuka pautan luar atau memuat turun imej.

## Mengapa bilangan baris boleh kurang daripada bilangan kad?

Anki menyimpan maklumat dalam nota dan menjana kad menggunakan templat. Satu nota yang mengandungi **Paris** dan **France** boleh menghasilkan dua kad untuk latihan dua hala. Apabila dieksport, nota itu tetap menggunakan satu baris sahaja.

Tajuk lajur CSV ialah `Field 1`, `Field 2` dan seterusnya mengikut susunan medan yang disimpan, diikuti lajur `Tags`. Dua medan pertama biasanya mewakili bahagian depan dan belakang kad, tetapi jenis nota tersuai boleh menggunakan medan yang berbeza. Baris yang lebih pendek dilengkapkan dengan sel kosong. Setiap tag dipisahkan dengan ruang. Penanda bagi soalan isi tempat kosong (Cloze) kekal dalam teks. Tanda petik tunggal ditambah pada awal nilai sel untuk mengelakkan aplikasi hamparan mentafsirkannya sebagai formula.

## Apakah yang disertakan dalam CSV?

Penukar boleh membaca pakej dek dalam format semasa dan lama. CSV tidak menyertakan fail media, templat kad, maklumat tentang dek asal setiap kad atau sejarah ulang kaji. Rujukan media seperti nama fail audio mungkin masih terdapat dalam medan nota. Simpan dek asal sebagai salinan sandaran.

Saiz fail maksimum ialah 200 MiB, dengan pangkalan data sehingga 32 MiB selepas dinyahmampatkan dan sehingga 50,000 nota. Satu nota yang sangat besar atau jadual dengan terlalu banyak lajur juga boleh melebihi had. Jika perlu, eksport dek yang lebih kecil satu demi satu tanpa media.

Gunakan [penyunting CSV](../csv-editor/) untuk menamakan semula lajur atau [tukar CSV kepada Anki](../csv-to-anki-converter/) untuk menghasilkan dek baharu yang mengandungi kad dua muka.
