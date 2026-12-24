## Cara membuat jadual pangsi daripada CSV

Tampal sel daripada Excel atau Google Sheets termasuk baris pengepala, atau buka fail CSV atau TSV UTF-8. Berikan nama berlainan kepada setiap lajur. Jika lajur kelihatan salah, pilih pemisah secara jelas. Untuk buku kerja, [eksport helaian sebagai CSV](/ms/tools/spreadsheet-data-export/) dahulu.

Untuk laporan jualan, pilih **Wilayah** bagi baris dan **Item** bagi lajur. Pilih **Jumlah** dan gunakan **Kuantiti** sebagai nilai. Jika wilayah Utara mempunyai dua pesanan teh sebanyak 2 dan 5 unit dan satu pesanan kopi sebanyak 3, barisnya menunjukkan 7 untuk teh, 3 untuk kopi dan jumlah 10. Pilih **Kira baris** untuk mengira tiga pesanan. Biarkan lajur tidak dipilih untuk satu hasil setiap wilayah.

## Cara jumlah dan sel kosong berfungsi

Setiap jumlah menggunakan rekod asal. Contohnya kumpulan dengan nilai 2 dan 4 dan kumpulan dengan 12 sahaja mempunyai purata keseluruhan **6**, dikira `(2 + 4 + 12) / 3`. Memuratakan dua purata kumpulan akan memberikan 7.5 yang salah.

Kiraan baris termasuk rekod dengan nilai kosong. Jumlah, purata, minimum dan maksimum melangkau nilai kosong. Hasil kosong bermaksud tiada rekod penyumbang; sifar ialah hasil pengiraan. Label kumpulan kosong membentuk kumpulan sendiri. Label peka huruf besar kecil dan kumpulan muncul mengikut urutan pertama dilihat.

## Salin atau muat turun ringkasan

Pilih titik atau koma perpuluhan yang digunakan oleh nombor anda. Buang pemisah ribu, simbol mata wang dan unit dahulu. Purata dibundarkan kepada 12 digit bererti. Salin jadual sebagai teks dipisahkan tab untuk hamparan atau muat turun CSV UTF-8. Eksport mengandungi nilai tanpa formula. Label yang boleh memulakan formula diawali apostrof.

Data kekal dalam pelayar. Had input ialah 256 KiB, 100 lajur dan 50,000 sel. Jika terlalu banyak kumpulan, cuba medan kurang terperinci atau tapis data dalam [Editor CSV](/ms/tools/csv-editor/).
