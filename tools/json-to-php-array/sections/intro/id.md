## Konversi JSON menjadi array asosiatif di PHP

Tempel objek atau array JSON, atau buka file JSON UTF-8. Konversi berjalan di browser. **Salin array** menghasilkan ekspresi yang dapat ditempel setelah penugasan seperti `$data =`. Tambahkan titik koma untuk mengakhiri pernyataan. Kode yang dihasilkan berisi nilai sebenarnya, jadi periksa data pribadi sebelum membagikannya.

Misalnya, `{"id":"007","roles":["editor"],"active":true}` menghasilkan array PHP berikut.

```php
[
    "id" => "007",
    "roles" => [
        "editor",
    ],
    "active" => true,
]
```

## Muat file konfigurasi atau data pengujian

Pilih **Unduh .php** untuk menyimpan `data.php`. File dimulai dengan `<?php` dan mengembalikan array. Periksa file, letakkan di sebelah skrip, lalu muat dengan `$data = require __DIR__ . '/data.php';`. Untuk respons API langsung, dekode JSON saat runtime dengan `json_decode($json, true)`.

## Cara PHP menangani kunci dan angka

Objek JSON menjadi array asosiatif, dan daftar menggunakan indeks mulai dari nol. Baik `{}` maupun `[]` menjadi `[]`. PHP mengubah kunci seperti `"8"` menjadi bilangan bulat `8`, tetapi mempertahankan `"08"` sebagai string. Mengodekan hasil kembali ke JSON dapat mengubah objek dengan kunci bilangan bulat berurutan menjadi daftar.

Output ditujukan untuk PHP 7 64-bit atau lebih baru. ID dalam tanda kutip mempertahankan nol di depan. Nilai desimal dan eksponen menggunakan angka floating point dan dapat dibulatkan. Tanda dolar, tanda kutip, dan garis miring terbalik dalam string di-escape. Gunakan [pemformat JSON](../json-formatter/) untuk memeriksa input atau [konversi JSON menjadi pernyataan SQL INSERT](../json-to-sql-insert-converter/) untuk data pengujian basis data.
