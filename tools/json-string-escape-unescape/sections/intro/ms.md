## Cara menggunakan jujukan lepasan dalam JSON

Taip atau tampal teks dalam ruangan **Teks biasa**. Ruangan **Rentetan JSON** memaparkan nilai lengkap yang diapit tanda petikan berganda. Anda boleh terus menampalnya selepas kunci seperti `"message":`. Contohnya, `Dia menyapa kami dengan "Hai".` menjadi `"Dia menyapa kami dengan \"Hai\"."`. Pilih **Salin rentetan** untuk menyalin nilai tepat seperti yang dipaparkan. Teks anda kekal dalam tab pelayar ini.

Tanda petikan berganda menjadi `\"`, garis miring terbalik menjadi `\\`, aksara baris baharu menjadi `\n` dan tab menjadi `\t`. Laluan Windows `C:\notes\plan.txt` menjadi `"C:\\notes\\plan.txt"`. Apabila garis miring terbalik ditulis dua kali, `\n` yang pertama dalam laluan itu tidak ditafsirkan sebagai baris baharu. Huruf biasa dan emoji boleh dikekalkan dalam bentuk asal dalam JSON.

## Cara menukar rentetan JSON kembali kepada teks biasa

Tampal nilai daripada log atau respons API dalam ruangan **Rentetan JSON**. Anda boleh menyertakan tanda petikan berganda di kedua-dua hujung atau menampal teks di antaranya sahaja. Kedua-dua `"first\nsecond"` dan `first\nsecond` menghasilkan dua baris. Pilih **Salin teks** untuk menyalin kedua-dua baris tanpa tanda petikan yang mengapitnya.

Alat ini menyahkod satu lapisan jujukan lepasan pada satu masa. Contohnya, `"first\\nsecond"` menghasilkan satu baris `first\nsecond` yang mengandungi garis miring terbalik diikuti huruf `n`. Jika berlaku ralat, semak sama ada terdapat jujukan lepasan yang tidak lengkap, baris baharu yang dimasukkan secara langsung atau tanda petikan berganda yang belum dilepaskan. Jujukan lepasan Unicode seperti `\u00E9` memerlukan empat digit perenambelasan.

## Cara memasukkan dokumen JSON ke dalam nilai JSON yang lain

Sesetengah API memerlukan rentetan yang mengandungi keseluruhan dokumen JSON. Tampal `{"id":42}` dalam ruangan **Teks biasa** untuk mendapatkan `"{\"id\":42}"`. Alat ini menganggap dokumen itu sebagai teks. Ruang, baris baharu dan cara nombor ditulis kekal sama. Alat ini tidak mengesahkan atau memformat semula dokumen di dalam rentetan.

Gunakan [Pemformat JSON](/ms/tools/json-formatter/) untuk menyemak dan menginden keseluruhan objek atau tatasusunan. Untuk menukar huruf kepada notasi titik kod Unicode seperti `U+00E9`, gunakan [Pelepasan / Nyahlepasan Unicode](/ms/tools/unicode-escape-unescape/).
