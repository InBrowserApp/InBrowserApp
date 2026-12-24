## Gabungkan fail JSON mengikut susunan

Pilih dua atau lebih fail JSON UTF-8. Setiap fail mesti mengandungi satu nilai JSON lengkap. Gerakkan fail ke atas atau ke bawah untuk menetapkan susunan, atau susun mengikut nama supaya `part2.json` berada sebelum `part10.json`. Semak pratonton, kemudian salin hasil atau muat turun `merged.json`. Pemprosesan berlaku dalam pelayar anda.

## Gabungkan tatasusunan dan objek bersarang

Untuk halaman berasingan respons API, menggabungkan `[1, 2]` dan `[2, 3]` menghasilkan `[1, 2, 2, 3]`. Susunan dan pendua dikekalkan. Peraturan yang sama digunakan untuk tatasusunan dalam objek.

Untuk fail konfigurasi, objek digabungkan mengikut kunci. Menggabungkan `{"ui":{"theme":"light","size":12}}` dengan `{"ui":{"theme":"dark"}}` mengekalkan `size` pada 12 dan menukar `theme` kepada `"dark"`. Apabila nilai sepadan bukan dua tatasusunan atau dua objek, nilai kemudian digunakan. Ini termasuk `null`, yang menggantikan nilai terdahulu dan bukannya memadam kunci. Semak bilangan penggantian sebelum memuat turun.

## Kekalkan setiap dokumen berasingan

Pilih **satu item tatasusunan setiap fail** untuk mengekalkan setiap nilai akar, termasuk rentetan, nombor dan jenis bercampur. Contohnya, `[1, 2]` dan `[3]` menjadi `[[1, 2], [3]]`. ID angka yang besar mengekalkan digitnya.

Untuk fail dengan satu nilai JSON setiap baris, gunakan [penukar JSON dan JSONL](/ms/tools/json-jsonl-converter/) dahulu. Untuk memeriksa perubahan antara dua versi, gunakan [alat perbandingan JSON](/ms/tools/json-diff-path/).
