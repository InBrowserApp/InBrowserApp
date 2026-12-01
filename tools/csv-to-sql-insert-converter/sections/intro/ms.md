## Tukar baris CSV kepada pernyataan SQL INSERT

Tampal data atau buka fail CSV atau TSV berformat UTF-8 daripada peranti anda. Pilih SQLite atau PostgreSQL, masukkan jadual sasaran dan pilih **Jana SQL**. Alat ini membaca data yang dipisahkan dengan koma, koma bernoktah atau tab. Pilih pemisah sendiri jika pengesanan automatik tersilap. Lihat pratonton pernyataan `INSERT` yang dijana, salin pernyataan itu atau muat turun fail `.sql`. Penukaran dijalankan dalam pelayar anda.

## Padankan data dengan jadual sedia ada

Masukkan nama jadual seperti yang tertera dalam pangkalan data. Gunakan medan skema pilihan untuk menentukan skema jadual, misalnya `public` dalam PostgreSQL. Jika rekod pertama CSV mengandungi nama lajur, nama itu menentukan lajur yang menerima setiap medan. Bagi fail tanpa baris nama lajur, nyahaktifkan pilihan itu dan susun medan mengikut tertib lajur dalam jadual sasaran. Setiap rekod data perlu mempunyai bilangan medan yang sama.

## Kekalkan nilai teks dan kendalikan medan kosong

Alat ini mengapit setiap nilai dengan tanda petik untuk mewakilinya sebagai teks, termasuk nilai seperti `0012`, nama seperti `O'Connor` dan teks yang mengandungi pemisah baris. Jenis data lajur sasaran menentukan cara pangkalan data menyimpan nilai tersebut. Dalam lajur teks, sifar di hadapan pada `0012` dikekalkan. Secara lalai, medan kosong menjadi rentetan kosong. Aktifkan **Tulis medan kosong sebagai NULL** untuk memasukkan nilai SQL `NULL`.
