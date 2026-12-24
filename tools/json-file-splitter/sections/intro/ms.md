## Pisahkan fail JSON kepada fail lebih kecil

Pilih **Bilangan rekod** untuk import kelompok atau **Saiz fail** untuk had muat naik. Pilih fail, tetapkan had dan muat turun ZIP. Ekstrak dan import bahagian bernombor mengikut susunan. Pemprosesan kekal dalam pelayar dan setiap bahagian sah dengan sendirinya.

Fail JSON mesti mengandungi tatasusunan pada peringkat teratas. Dengan dua rekod setiap fail, `[1, 2, 3]` menjadi `[1,2]` dan `[3]`. Untuk 2,500 rekod dan had 1,000, tiga fail mengandungi **1,000**, **1,000** dan **500** rekod. Tatasusunan dan objek bersarang kekal bersama rekod induknya. ID besar seperti `9007199254740993` mengekalkan setiap digit.

## Tatasusunan JSON dan JSON Lines

Gunakan sambungan `.json` untuk tatasusunan. Untuk `.jsonl` atau `.ndjson`, letakkan satu nilai JSON lengkap pada setiap baris. Baris kosong dilangkau dan setiap output mengekalkan format input. Untuk menukar format dahulu, gunakan [penukar JSON dan JSONL](/ms/tools/json-jsonl-converter/).

## Cara had saiz berfungsi

Satu KB ialah 1,000 bait dan satu MB ialah 1,000,000 bait. Had merangkumi kurungan dan koma tatasusunan atau pemisah baris selepas setiap rekod JSON Lines, dan digunakan pada setiap fail yang diekstrak. Satu aksara boleh mengambil beberapa bait UTF-8. Jika satu rekod tidak muat, tingkatkan had.

Gunakan fail UTF-8 sehingga **100 MiB**. Satu ZIP boleh mengandungi sehingga **2,000 fail**. Jika lebih banyak bahagian diperlukan, naikkan bilangan rekod atau saiz setiap fail. Untuk menggabungkan semula tatasusunan, gunakan [Gabungkan Fail JSON](/ms/tools/merge-json-files/) dalam had fail dan saiznya.
