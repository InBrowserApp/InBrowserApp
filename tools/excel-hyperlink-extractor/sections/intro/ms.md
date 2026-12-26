## Cara mengekstrak hiperpautan daripada Excel

Pilih fail `.xlsx` atau `.xlsm` tidak disulitkan sehingga 32 MiB. Pilih lembaran kerja atau cari mengikut destinasi, alamat sel atau teks pautan. Salin satu destinasi, salin semua padanan satu setiap baris atau muat turun CSV dengan lembaran kerja, sel, destinasi dan teks. Pautan berulang mengekalkan lokasi asalnya.

Contohnya, katalog produk mungkin memaparkan **Manual** dalam sel B7 sedangkan destinasi sebenar ialah `https://example.org/manual.pdf`. Mengeksport teks kelihatan sahaja akan kehilangan alamat itu. Pautan dalaman seperti `#Prices!A1` menunjuk kepada sel dalam buku kerja yang sama.

## Pautan manakah disertakan?

Alat ini membaca pautan sel yang disisipkan dan formula langsung seperti `=HYPERLINK("https://example.org","Guide")` dengan destinasi dalam tanda petikan. Julat berpaut muncul sekali dengan teks sel pertama. Nilai tersimpan mungkin berbeza daripada pemformatan yang dipaparkan dalam Excel. Laluan relatif kekal relatif.

Formula yang membina destinasi daripada sel lain tidak dinilai. Periksanya dalam [pengekstrak formula Excel](../excel-formula-extractor/). Pautan pada gambar dan bentuk tidak disertakan. Untuk alamat teks biasa, tampal sel ke dalam [pengekstrak URL](../url-extractor/).

Pemprosesan kekal dalam pelayar ini. Semak destinasi sebelum menggunakannya. Untuk mengelakkan teks ditafsir sebagai formula, eksport CSV mungkin menambah tanda petik tunggal pada awal medan atau selepas pemisah, termasuk dalam alamat destinasi. Untuk mendapatkan alamat asal, salin alamat itu terus daripada senarai hasil.
