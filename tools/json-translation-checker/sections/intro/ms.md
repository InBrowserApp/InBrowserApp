## Bandingkan dua fail bahasa JSON

Tampal teks asal dalam medan bahasa sumber dan teks terjemahan dalam medan terjemahan, atau buka dua fail JSON UTF-8. Pada skrin kecil, sumber dipaparkan dahulu. Laporan dikemas kini semasa anda mengedit. Pilih kategori untuk mengecilkan senarai, kemudian salin semua masalah yang sepadan termasuk yang di luar baris yang kelihatan. Kedua-dua fail kekal dalam pelayar anda.

## Cari kunci terjemahan yang tiada

Jika sumber mengandungi `{"menu":{"save":"Save"}}` dan terjemahan mengandungi `{"menu":{}}`, laluan yang tiada ialah `$["menu"]["save"]`. Kunci bernama `menu.save` dipaparkan sebagai `$["menu.save"]`. Huruf besar dan kecil dibezakan. Indeks tatasusunan bermula dari sifar. Jika seluruh kumpulan tiada, laporan menyenaraikan kumpulan itu sekali sahaja.

Kunci tambahan hanya muncul dalam terjemahan. Terjemahan kosong ialah rentetan kosong atau yang hanya mengandungi ruang putih apabila sumber mempunyai teks. Menggantikan rentetan dengan nombor, objek, tatasusunan atau `null` mengubah jenisnya. Kunci pendua dalam objek yang sama mesti dibetulkan sebelum perbandingan.

## Semak pemegang tempat dalam mesej terjemahan

Menukar `Hello, {{name}}!` kepada `Bonjour, {{nom}} !` juga mengubah pemboleh ubah yang dicari oleh aplikasi. Penyemak membandingkan token ringkas seperti `{{name}}`, `{count}` dan `{0}`. Token boleh dipindahkan, tetapi nama, gaya kurungan berombak dan bilangan kemunculannya mesti sepadan.

Perubahan kata-kata biasa diabaikan. Semak tatabahasa, peraturan jamak dan mesej ICU yang rumit secara berasingan. Untuk perbandingan penuh nilai, gunakan [Laluan Perbezaan JSON](/ms/tools/json-diff-path/). Untuk fail terjemahan dwibahasa, gunakan [Penyemak Terjemahan XLIFF / PO](/ms/tools/xliff-po-translation-checker/).
