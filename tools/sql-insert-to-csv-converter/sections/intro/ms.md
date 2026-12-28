## Menukar pernyataan INSERT kepada CSV

Tampal satu atau beberapa pernyataan `INSERT INTO` atau buka fail SQL berkod UTF-8. Penukaran berlaku dalam pelayar anda tanpa sambungan ke pangkalan data. Pratonton dikemas kini semasa anda menyunting. Salin atau muat turun keseluruhan CSV untuk menyemak data awal dalam hamparan.

```sql
INSERT INTO people (id, name) VALUES
  (1, 'O''Neil'), (2, 'Lee, Ana');
```

```csv
id,name
1,O'Neil
2,"Lee, Ana"
```

Senarai lajur menjadi baris pengepala. Tanpa senarai ini, CSV bermula dengan baris data pertama. Pastikan nama jadual, skema jika dinyatakan, urutan lajur dan penggunaan tanda petik pada pengecam konsisten dalam semua pernyataan. Pisahkan pernyataan dengan koma bertitik.

## Apakah sintaks SQL yang boleh digunakan?

Gunakan bentuk ringkas `INSERT INTO … VALUES` dengan nombor perpuluhan, nilai Boolean, `NULL` dan rentetan yang diapit tanda petik tunggal. Taip tanda petik tunggal dua kali untuk memasukkannya dalam rentetan. Koma dan pemisah baris dalam rentetan kekal dalam medan yang sama. Garis miring terbalik dalam rentetan biasa dikekalkan seperti yang ditaip. Dalam rentetan lepasan PostgreSQL, hanya dua garis miring terbalik berturut-turut dan tanda petik tunggal yang didahului garis miring terbalik disokong. Apit pengecam yang mengandungi ruang dengan tanda petik berganda atau tanda petik terbalik.

Alat ini membaca baris yang mengandungi nilai literal. Alat ini tidak boleh menjalankan pertanyaan, menilai fungsi, menggunakan nilai lalai atau memulihkan pangkalan data daripada fail longgokan. Buang takrif skema dan pernyataan lain terlebih dahulu. Untuk membuka pangkalan data SQLite, gunakan [Pemapar SQLite](/ms/tools/sqlite-viewer/). Untuk menjana pernyataan daripada baris hamparan, gunakan [Tukar CSV kepada SQL INSERT](/ms/tools/csv-to-sql-insert-converter/).

## NULL, teks dan formula hamparan

Secara lalai, `NULL` dalam SQL dan rentetan kosong kedua-duanya menghasilkan medan kosong. Pilihan NULL menulis teks `NULL` bagi nilai yang tiada. Hasilnya kelihatan sama seperti rentetan literal `'NULL'`. CSV tidak menyimpan jenis data pangkalan data.

Perlindungan formula menambahkan tanda petik tunggal sebelum teks yang boleh mencetuskan formula hamparan. Matikan perlindungan ini hanya jika anda mempercayai sumber data dan memerlukan teks asal. Import pengecam sebagai teks dalam hamparan untuk mengekalkan sifar di hadapan dan nombor panjang. Gunakan [Penyunting CSV](/ms/tools/csv-editor/) untuk menyemak medan yang dieksport.
