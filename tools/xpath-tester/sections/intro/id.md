## Uji ekspresi XPath pada XML

Tempel XML atau buka file UTF-8, masukkan ekspresi XPath, lalu pilih **Jalankan XPath**. Gunakan evaluator XPath 1.0 bawaan browser untuk mencoba selektor sebelum menggunakannya dalam integrasi, pengujian, atau skrip. Data masukan dan hasilnya tetap berada di browser Anda.

## Baca dan gunakan hasil

XPath dapat memilih simpul atau mengembalikan string, angka, atau nilai Boolean. Elemen yang cocok ditampilkan sebagai XML, sedangkan atribut dan simpul teks ditampilkan sebagai nilainya. Buka contoh dan gunakan `//ns:book/@id` untuk mengambil ID buku atau `count(//ns:book)` untuk menghitung buku. Salin hasilnya jika diperlukan di tempat lain.

## Kueri XML yang menggunakan namespace

Gunakan prefiks yang dideklarasikan pada elemen akar XML atau tambahkan prefiks sendiri di bagian **Pemetaan namespace**. Misalnya, `b=urn:books` memungkinkan Anda menjalankan kueri `//b:book`. Jika elemen akar mendeklarasikan namespace default, penguji menetapkan prefiks yang belum dipakai seperti `ns` dan menampilkannya bersama hasilnya. Gunakan prefiks itu pada nama elemen dalam ekspresi XPath, meskipun XML asli tidak memakai prefiks.
