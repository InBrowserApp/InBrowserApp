## Buka fail Arrow atau Feather

Pilih **Buka fail data** atau letakkan fail `.arrow` atau `.feather` pada pemapar. Fail dan aliran Apache Arrow IPC disokong. Feather v2 menggunakan format fail Arrow IPC yang sama. Pemapar membaca data tanpa pemampatan serta data dengan pemampatan LZ4 dan Zstandard. Jika anda mempunyai fail Feather v1, simpannya sebagai Feather v2 dalam program yang menghasilkannya.

## Semak imbas baris dan baca skema

Dalam **Data**, gunakan kawalan halaman untuk menyemak imbas rekod. Pilih sel untuk melihat nilai penuhnya, termasuk teks panjang, senarai dan rekod bersarang. Jadual memaparkan nilai yang tiada sebagai `null`. Dalam **Skema**, periksa jenis data setiap lajur, ikuti medan terengsot dalam jenis bersarang dan lihat sama ada sesuatu medan boleh mengandungi nilai null.

## Periksa nombor dan cap masa secara setempat

Pemapar mengekalkan digit integer 64-bit dan nombor perpuluhan. Cap masa dengan zon waktu dipaparkan dalam UTC, dengan zon waktu asal dan ketepatannya dinyatakan dalam skema. Fail dinyahkod oleh worker pelayar pada peranti anda. Saiz fail yang boleh dibuka bergantung pada memori yang tersedia dalam pelayar anda.
