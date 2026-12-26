## Tukar JSON kepada tatasusunan bersekutu dalam PHP

Tampal objek atau tatasusunan JSON, atau buka fail JSON UTF-8. Penukaran berjalan dalam pelayar. **Salin tatasusunan** memberikan ungkapan untuk ditampal selepas penetapan seperti `$data =`. Tambah koma bertitik untuk menamatkan pernyataan. Kod yang dijana mengandungi nilai sebenar, jadi semak data peribadi sebelum berkongsi.

Contohnya, `{"id":"007","roles":["editor"],"active":true}` menghasilkan tatasusunan PHP berikut.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Muatkan fail konfigurasi atau data ujian

Pilih **Muat turun .php** untuk menyimpan `data.php`. Fail bermula dengan `<?php` dan memulangkan tatasusunan. Semak fail, letakkannya di sebelah skrip dan muatkan dengan `$data = require __DIR__ . '/data.php';`. Untuk respons API langsung, nyahkod JSON semasa masa jalan dengan `json_decode($json, true)`.

## Cara PHP mengendalikan kunci dan nombor

Objek JSON menjadi tatasusunan bersekutu dan senarai menggunakan indeks bermula daripada sifar. Kedua-dua `{}` dan `[]` menjadi `[]`. PHP menukar kunci seperti `"8"` kepada integer `8` tetapi mengekalkan `"08"` sebagai rentetan. Mengekod semula hasil kepada JSON boleh menukar objek dengan kunci integer berturutan kepada senarai.

Output menyasarkan PHP 7 64-bit atau lebih baharu. ID dalam tanda petikan mengekalkan sifar di depan. Nilai perpuluhan dan eksponen menggunakan titik terapung dan mungkin dibundarkan. Tanda dolar, tanda petikan dan garis miring terbalik dalam rentetan dilepaskan. Gunakan [pemformat JSON](../json-formatter/) untuk memeriksa input atau [tukar JSON kepada pernyataan SQL INSERT](../json-to-sql-insert-converter/) untuk data ujian pangkalan data.
