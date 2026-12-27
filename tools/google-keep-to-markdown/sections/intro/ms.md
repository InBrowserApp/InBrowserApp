## Eksport nota Google Keep dengan Google Takeout

Dalam Google Takeout, nyahpilih semua produk, pilih Keep dan minta eksport ZIP. Muat turun arkib dan buka di sini. Anda juga boleh memilih fail JSON individu daripada folder Keep yang telah diekstrak. ZIP ialah pilihan terbaik jika nota mengandungi imej atau rakaman suara.

Cari mengikut tajuk untuk menyemak nota, kemudian salin Markdown atau muat turun satu fail `.md`. Muat turun ZIP untuk keseluruhan kumpulan. Carian hanya mengubah pratonton. Fail diproses secara setempat dalam pelayar anda.

## Kandungan Markdown

Setiap nota mendapat nama fail bernombor supaya nota yang mempunyai tajuk sama kekal berasingan. Tajuk menjadi tajuk halaman. Item yang ditanda menjadi `- [x] Kemas barang` dan item yang tidak ditanda menjadi `- [ ] Kemas barang`. Senarai semak mengekalkan susunan dalam eksport JSON. Label, tarikh UTC yang tersedia dan status disematkan atau diarkibkan muncul dalam front matter YAML.

Nota yang diarkibkan disertakan. Nota dalam sampah dan rekod yang tidak boleh dibaca dilangkau. Penukar menggunakan teks biasa dan data senarai semak. Pemformatan kaya, peringatan, kolaborator dan kebenaran perkongsian tidak dipindahkan.

## Pindahkan fail ke Obsidian

Ekstrak ZIP yang dimuat turun ke dalam folder dalam vault anda. Letakkan folder `media` di sebelah fail Markdown supaya pautan relatif berfungsi. Imej dan rakaman audio yang disokong mesti berada dalam folder arkib yang sama dengan notanya. Fail JSON yang berasingan mengandungi rujukan kepada lampiran, bukan kandungannya.

Semak bilangan sebelum memadamkan fail asal. Jika lampiran tiada, cari dalam bahagian lain eksport Takeout anda. Selepas menyusun semula folder, anda boleh menggunakan [Penyemak Pautan Setempat Markdown](../markdown-local-link-checker/) atau [Pratonton Markdown](../markdown-previewer/) untuk memeriksa nota.
