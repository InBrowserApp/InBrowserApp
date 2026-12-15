## Tukar tatasusunan JSON kepada JSON Lines

Pilih **JSON → JSONL** dan tampal tatasusunan JSON. Tekan **Tukar kepada JSONL** untuk meletakkan setiap unsur pada baris yang berasingan. Penukaran bermula sebaik sahaja anda membuka fail UTF-8 atau menggunakan contoh. Jika nama fail berakhir dengan `.jsonl` atau `.ndjson`, penukar memilih arah sebaliknya secara automatik.

Contohnya, API boleh mengembalikan dua peristiwa dalam satu tatasusunan.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

Fail JSONL mengandungi dua rekod. Tiada kurungan siku yang mengapit kedua-dua rekod dan tiada koma antara baris.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Tukar JSONL atau NDJSON kepada tatasusunan JSON

Pilih **JSONL → JSON** untuk menggabungkan entri log atau rekod yang dieksport dalam satu tatasusunan. Setiap baris yang tidak kosong mesti mengandungi satu nilai JSON yang lengkap. Setiap rekod boleh berupa objek, rentetan, nombor, nilai Boolean, `null` atau tatasusunan. Tatasusunan bersarang kekal sebagai satu unsur.

Penukar melangkau baris kosong. Jika sesuatu rekod tidak lengkap, penukar memaparkan nombor baris dalam fail asal. Betulkan baris itu dan cuba lagi, atau buka [Pemapar dan Pengesah JSONL](/ms/tools/jsonl-viewer/) untuk menyemak setiap rekod.

## Apakah yang dikekalkan semasa penukaran?

Susunan rekod, ID berupa integer besar seperti `9007199254740993` dan ruang dalam rentetan dikekalkan. Gunakan `\n` untuk mewakili baris baharu dalam rentetan supaya keseluruhan rekod kekal pada satu baris. Satu objek JSON menghasilkan satu baris. Apabila anda menukar baris itu semula kepada JSON, anda mendapat tatasusunan yang mengandungi objek tersebut. Tatasusunan kosong menghasilkan fail JSONL kosong.

Fail kekal dalam pelayar anda. Anda boleh menyalin atau memuat turun hasil penuh walaupun hanya sebahagian daripadanya dipaparkan dalam pratonton. Jika anda memerlukan satu baris bagi setiap objek dalam hamparan, gunakan [Penukar JSONL kepada CSV](/ms/tools/jsonl-to-csv-converter/).
