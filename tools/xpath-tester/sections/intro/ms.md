## Uji ungkapan XPath pada XML

Tampal XML atau buka fail UTF-8, masukkan ungkapan XPath, kemudian pilih **Jalankan XPath**. Gunakan enjin XPath 1.0 pelayar untuk mencuba pemilih sebelum menggunakannya dalam penyepaduan, ujian atau skrip. Input dan hasil kekal dalam pelayar anda.

## Baca dan gunakan hasil

XPath boleh memilih nod atau mengembalikan rentetan, nombor atau nilai Boolean. Unsur yang sepadan dipaparkan sebagai XML, manakala atribut dan nod teks dipaparkan sebagai nilai masing-masing. Buka contoh dan gunakan `//ns:book/@id` untuk mendapatkan ID buku atau `count(//ns:book)` untuk mengira buku. Salin hasil jika anda mahu menggunakannya di tempat lain.

## Buat pertanyaan pada XML yang mempunyai ruang nama

Gunakan awalan yang diisytiharkan pada unsur akar XML atau tambah awalan sendiri dalam bahagian **Pemetaan ruang nama**. Contohnya, `b=urn:books` membolehkan anda membuat pertanyaan `//b:book`. Jika unsur akar mengisytiharkan ruang nama lalai, penguji menetapkan awalan yang belum digunakan seperti `ns` dan memaparkannya bersama hasil. Gunakan awalan itu pada nama unsur dalam ungkapan XPath walaupun XML asal tidak menggunakan sebarang awalan.
