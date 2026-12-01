## Cara melihat patch Git

Tampal output `git diff --no-color` atau `git show --format=`, atau pilih **Buka fail** untuk membaca fail `.patch` atau `.diff` setempat. Pilih **Lihat patch**, kemudian pilih fail untuk melihat perubahannya. **Guna contoh** menunjukkan cara satu patch boleh mengandungi perubahan teks dan perubahan pada fail sahaja. Pemapar membaca patch dalam pelayar anda.

## Fahami diff bersepadu

Diff bersepadu mengumpulkan perubahan yang berdekatan ke dalam blok. Pengepala seperti `@@ -4,3 +4,4 @@` menerangkan baris mula dan bilangan baris sebelum dan selepas perubahan. Baris yang bermula dengan `-` telah dibuang, baris yang bermula dengan `+` telah ditambah, dan ruang di awal baris menandakan konteks yang terdapat dalam kedua-dua versi. Lajur lama dan baharu memberikan kedudukan setiap baris dalam kedua-dua versi. Penanda baris baharu yang tiada merujuk kepada baris tepat di atasnya.

## Kenali perubahan nama, kebenaran dan binari

Patch Git boleh merekodkan perubahan nama, salinan atau mod fail tanpa mengubah sebarang baris teks. Contohnya, menukar mod daripada `100644` kepada `100755` menjadikan fail biasa boleh dilaksanakan. Pemapar mengenal pasti perubahan binari supaya ia dapat ditemui dalam senarai fail. Ia juga membaca lampiran teks standard yang dihasilkan oleh `git format-patch`.

## Lihat perubahan dalam commit cantuman

Diff gabungan bagi cantuman menggunakan beberapa lajur nombor baris lama dalam blok yang sama. Untuk melihat patch bersepadu yang berasingan bagi setiap induk, jalankan `git show -m --format= HEAD` untuk commit cantuman semasa. Pemapar menunjukkan perubahan daripada patch. Untuk membandingkan dua versi teks lengkap, gunakan alat Text Diff di laman ini. [Format patch Git](https://git-scm.com/docs/diff-generate-patch.html)
