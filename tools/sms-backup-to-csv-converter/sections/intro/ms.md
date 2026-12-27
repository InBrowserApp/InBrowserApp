## Cara mengeksport mesej Android ke hamparan

Pilih **XML mesej** yang dibuat oleh SMS Backup & Restore daripada SyncTech. Jika sandaran dizip, ekstrak XML dahulu. Log panggilan, pangkalan data telefon dan tangkapan skrin menggunakan format lain. Alat ini membaca XML UTF-8 setempat sehingga 64 MiB dan 100,000 mesej.

Semak pratonton dan muat turun CSV. Import sebagai UTF-8 dengan pemisah koma. Tetapkan lajur nombor telefon dan cap masa sebagai **teks** untuk mengekalkan sifar di hadapan, tanda tambah dan nombor panjang. Anda juga boleh membukanya dalam [Editor CSV](/ms/tools/csv-editor/).

## Apakah kandungan setiap baris?

Penukar mengikuti [takrif medan XML SyncTech](https://www.synctech.com.au/sms-backup-restore/fields-in-xml-backup-files/). Setiap SMS atau MMS menjadi satu baris mengikut urutan fail. Mesej berulang dikekalkan.

- `date_ms` ialah cap masa asal dalam milisaat. Contohnya, `1704067200000` menjadi `2024-01-01T00:00:00.000Z` dalam `date_utc`.
- `kind` membezakan SMS daripada MMS. `box` menggunakan kod peti mel Android: 1 diterima, 2 dihantar dan 3 draf. `read` menggunakan 1 untuk dibaca dan 0 untuk belum dibaca.
- `address` dan `contact_name` berasal daripada sandaran. Nama mungkin tiada. Untuk MMS kumpulan, gunakan lajur pengirim dan penerima berasingan. Nama kenalan mungkin tidak sepadan dengan alamat mengikut kedudukan.

## Mengapa MMS mungkin tiada teks?

Penukar menggabungkan bahagian teks biasa dengan baris baharu. MMS yang hanya mengandungi foto masih mendapat satu baris dengan isi kosong. Media dan data persembahan tidak disertakan. Untuk sandaran besar, buat sandaran lebih kecil tanpa media atau pilih lebih sedikit perbualan.

Pemprosesan kekal dalam pelayar ini. Apostrof pelindung ditambah pada sel yang mungkin ditafsir sebagai formula hamparan. Simpan XML asal untuk pemulihan dan lindungi CSV yang dimuat turun seperti mesej asal.
