## Cara mengeksport sejarah Chrome kepada CSV

Dalam Google Takeout, pilih Chrome dan sertakan sejarah. Muat turun dan ekstrak arkib, kemudian pilih fail JSON sejarah dalam folder Chrome. Namanya lazimnya `History.json`, tetapi penukar mencari tatasusunan `Browser History`, jadi nama fail boleh berbeza. Alat ini tidak boleh membaca ZIP, pangkalan data profil Chrome atau eksport Google Aktiviti Saya.

Semak pratonton dan muat turun CSV. Setiap lawatan menjadi satu baris mengikut urutan asal; lawatan berulang kekal berasingan. Dalam Excel atau hamparan lain, kumpulkan mengikut `hostname` untuk mengira lawatan atau susun mengikut `visited_utc` untuk membina garis masa. Lawatan tidak mengukur masa yang dihabiskan pada halaman.

## Apakah maksud lajur?

- `visited_utc` menukar `time_usec` daripada mikrosaat sejak zaman Unix. Contohnya, `1704067200123456` menjadi `2024-01-01T00:00:00.123456Z`. Import kedua-dua lajur sebagai teks untuk mengekalkan semua digit dalam Excel.
- `hostname` mengekalkan subdomain. Bagi `https://docs.example.org/guide`, nilainya ialah `docs.example.org`. Alamat tanpa hos yang dikenal pasti dibiarkan kosong dan tidak dikira sebagai nama hos unik.
- `title` dan `url` mengenal pasti halaman. `page_transition` menerangkan cara Chrome merekod lawatan, seperti `LINK` atau `TYPED`. Tajuk dan peralihan yang tiada dibiarkan kosong.

## Adakah sejarah pelayaran peribadi?

Pemprosesan berjalan secara setempat. Penukar tidak mengambil halaman atau favicon dan tidak menyertakan ID klien. CSV UTF-8 menggunakan koma serta menambah apostrof pada teks yang mungkin menyerupai formula. Semak URL penuh dan tajuk sebelum berkongsi kerana ia mungkin mengandungi istilah carian, pautan dokumen peribadi atau butiran akaun.

Untuk kegemaran tersimpan gunakan [Penanda Halaman kepada CSV](/ms/tools/bookmarks-to-csv-converter/). Untuk menapis baris sebelum berkongsi, buka hasil dalam [Editor CSV](/ms/tools/csv-editor/).
