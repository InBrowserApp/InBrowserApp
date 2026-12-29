## Cara mengeksport sejarah pelayar ke CSV

Gunakan salinan profil pelayar desktop anda. Cari folder profil dahulu, kemudian tutup pelayar itu sepenuhnya sebelum menyalin pangkalan data. Jika tidak, lawatan terkini mungkin kekal dalam log tulis dahulu yang berasingan. Buka semula alat ini dan pilih salinan tersebut.

- Chrome atau Edge — Cari laluan profil di `chrome://version` atau `edge://version`. Salin fail bernama `History` tanpa sambungan daripada folder itu.
- Firefox — Buka `about:support` dan cari folder profil. Salin `places.sqlite`. Hanya lawatan dieksport, bukan penanda buku.

Untuk fail JSON Google Takeout, gunakan [sejarah Chrome ke CSV](../chrome-history-to-csv-converter/). Untuk eksport penanda buku HTML, gunakan [penanda buku ke CSV](../bookmarks-to-csv-converter/).

## Apakah yang diwakili setiap baris?

Setiap lawatan yang direkod mendapat satu baris, yang terkini dahulu. Dua lawatan ke halaman yang sama menghasilkan dua baris. Tajuk berasal daripada rekod halaman dan mungkin berubah sejak lawatan. Lawatan menunjukkan bila halaman dibuka, bukan berapa lama anda berada di situ.

Penukar mengambil kira tarikh mula berbeza yang digunakan oleh Chromium dan Firefox. Contohnya, `visited_utc` mungkin mengandungi `2024-01-01T00:00:00.123456Z`. Import lajur sebagai teks dalam Excel untuk mengekalkan keenam-enam digit pecahan. Kumpulkan mengikut `hostname` untuk mengira lawatan ke setiap hos.

## Sebelum berkongsi CSV

Pangkalan data kekal dalam pelayar ini. CSV mengandungi alamat penuh yang mungkin mengandungi istilah carian, pautan peribadi atau butiran akaun. Semak lajur `url` dan `title` dalam [editor CSV](../csv-editor/) sebelum berkongsi. Teks yang boleh ditafsirkan sebagai formula hamparan diawali apostrof.
