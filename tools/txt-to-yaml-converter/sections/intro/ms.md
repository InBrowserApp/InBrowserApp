## Tukar satu lajur teks kepada senarai YAML

Tampal lajur nama, kod produk atau input ujian, atau buka fail TXT UTF-8. Mod lalai menghasilkan jujukan YAML dengan satu rentetan bagi setiap baris yang tidak kosong. Susunan, item pendua dan ruang dalam setiap baris, termasuk di kedua-dua hujung, dikekalkan.

Contohnya, tampal tiga baris ini.

```text
001
true
North: blue
```

Pembaca YAML akan melihat tiga rentetan yang bersamaan dengan `["001", "true", "North: blue"]`. Penukar menambah tanda petikan apabila perlu supaya sifar di hadapan kekal, `true` kekal sebagai teks dan tanda titik bertindih tidak menghasilkan kunci. Anda boleh menyalin hasil ke fail konfigurasi atau memuat turunnya sebagai `.yaml`.

## Kekalkan mesej atau templat bersama

Pilih pilihan satu rentetan untuk templat e-mel, nota keluaran atau perenggan. Seluruh input menjadi satu nilai YAML. Baris kosong dan pemisah baris terakhir mempunyai makna. Kedua-dua mod menyeragamkan pemisah baris Windows dan Mac lama kepada LF.

## Bagaimana jika teks sudah mempunyai kunci?

Alat ini menganggap setiap baris sebagai data dan tidak menyimpulkan struktur konfigurasi daripada tanda baca. Untuk mengekalkan kunci dan nilai sedia ada, gunakan [penukar JSON kepada YAML](/ms/tools/json-to-yaml-converter/), [penukar TOML kepada YAML](/ms/tools/toml-to-yaml-converter/) atau [penukar .env](/ms/tools/env-converter/).
