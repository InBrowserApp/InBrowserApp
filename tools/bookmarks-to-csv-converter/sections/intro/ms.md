## Cara mengeksport penanda halaman pelayar ke hamparan

Dalam Chrome, buka Pengurus Penanda Halaman dan pilih **Eksport penanda halaman** daripada menunya. Dalam Edge, buka Kegemaran dan pilih **Eksport kegemaran**. Dalam Firefox, buka pustaka penanda halaman dan gunakan **Import dan Sandaran** dan pilih “Eksport Tandabuku ke HTML”. Pilih HTML, bukan sandaran JSON Firefox.

Lepaskan fail HTML UTF-8 di sini, semak pratonton dan muat turun CSV. Buka dalam Excel, Numbers atau Google Sheets untuk menyusun mengikut folder atau mencari URL berulang. Penukar membaca fail secara setempat tanpa melawat halaman tersimpan atau memuatkan ikon penanda halaman. CSV mungkin mengandungi pautan peribadi, jadi semak sebelum berkongsi.

## Kandungan CSV

Setiap penanda halaman web menjadi satu baris mengikut urutan asal. Pengepala ialah `URL`, `Title`, `Folder` dan `AddedUTC`. Contohnya folder Standards dalam Work mempunyai laluan `Work/Standards`. Pautan peringkat teratas mempunyai folder kosong. Alamat berulang kekal walaupun tajuknya sama.

Dalam nama folder, `/` digantikan dengan `~1` dan `~` dengan `~0`. Penjana HTML tandabuku menggunakan lajur tambahan `FolderEncoding` untuk memulihkan aksara asal.

Penukar membaca `ADD_DATE` sebagai saat Unix dan menulis cap masa UTC apabila tersedia. Tarikh yang tiada dibiarkan kosong. Tajuk dan laluan yang boleh bermula dengan formula hamparan ditambah apostrof di hadapan.

## Entri yang manakah dilangkau?

Penukar menerima pautan HTTP dan HTTPS tanpa maklumat log masuk terbenam. Bookmarklet, fail setempat dan halaman tetapan pelayar dilangkau. Folder kosong dan pemisah tidak menghasilkan baris. Had fail ialah 20 MiB; eksport besar dengan laluan panjang berulang juga mungkin melebihi had output.

Untuk membina semula fail import pelayar selepas menyunting hamparan, gunakan [Penjana HTML Penanda Halaman](/ms/tools/bookmarks-html-generator/). Untuk mengumpulkan pautan daripada halaman web biasa, gunakan [Pengekstrak Pautan HTML](/ms/tools/html-link-extractor/).
