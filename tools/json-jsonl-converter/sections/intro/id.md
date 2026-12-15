## Mengubah array JSON menjadi JSON Lines

Pilih **JSON → JSONL** dan tempel array JSON. Klik **Konversi ke JSONL** untuk menempatkan setiap elemen pada baris terpisah. Konversi langsung berjalan saat Anda membuka file UTF-8 atau memuat contoh. Untuk file berakhiran `.jsonl` atau `.ndjson`, konverter otomatis memilih arah sebaliknya.

Misalnya, API mengembalikan dua peristiwa dalam satu array.

```json
[
  { "id": 101, "event": "open" },
  { "id": 102, "event": "save" }
]
```

File JSONL berisi dua rekaman tanpa kurung siku yang mengapit keduanya dan tanpa koma di antara baris.

```text
{"id":101,"event":"open"}
{"id":102,"event":"save"}
```

## Mengubah JSONL atau NDJSON menjadi array JSON

Pilih **JSONL → JSON** untuk menggabungkan entri log atau rekaman hasil ekspor ke dalam satu array. Setiap baris yang tidak kosong harus berisi satu nilai JSON yang lengkap. Satu rekaman bisa berupa objek, string, angka, boolean, `null`, atau array. Array bersarang tetap menjadi satu elemen.

Konverter melewati baris kosong. Jika ada rekaman yang tidak lengkap, konverter menunjukkan nomor barisnya di file asli. Perbaiki baris tersebut lalu ulangi konversi, atau buka [Penampil dan Validator JSONL](/id/tools/jsonl-viewer/) untuk memeriksa setiap rekaman.

## Apa yang tetap sama setelah konversi?

Urutan rekaman, ID berupa bilangan bulat besar seperti `9007199254740993`, dan spasi di dalam string tetap utuh. Tulis karakter baris baru di dalam string sebagai `\n` agar rekaman tetap berada pada satu baris. Satu objek JSON menghasilkan satu baris. Jika dikonversi kembali, baris tersebut menjadi array yang berisi objek itu. Array kosong menghasilkan file JSONL kosong.

File tetap berada di browser Anda. Anda bisa menyalin atau mengunduh hasil lengkap meskipun pratinjau hanya menampilkan sebagian data. Jika Anda memerlukan satu baris per objek di spreadsheet, gunakan [Pengonversi JSONL ke CSV](/id/tools/jsonl-to-csv-converter/).
