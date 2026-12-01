## Buka skema GraphQL

Tempel definisi skema GraphQL dalam SDL (Schema Definition Language), buka file skema, atau impor hasil introspeksi GraphQL dalam format JSON. Pilih **Jelajahi skema** untuk menelusuri tipe dan direktif kustom. Anda bisa membuka skema yang sudah disimpan meskipun API tidak dapat dijangkau dari browser.

## Telusuri tipe sebuah field

Pilih **Gunakan contoh**, lalu buka **Akar kueri**. Temukan field `book`, periksa argumen wajib `id: ID!`, lalu pilih `Book` untuk melihat field yang dapat diminta. Tanda `!` di akhir menunjukkan bahwa tipe tidak menerima nilai null. Kurung siku seperti pada `[Book!]!` menunjukkan daftar. Letak tanda seru menunjukkan apakah daftar itu sendiri atau elemennya boleh bernilai null.

## Baca hasil introspeksi dalam format JSON

Buka hasil introspeksi yang disimpan dari klien GraphQL Anda. Penjelajah menerima objek JSON yang memuat `__schema` atau respons yang memuat `data.__schema`. Respons kueri GraphQL biasa berisi data yang diminta. Gunakan fitur ekspor skema di klien atau jalankan kueri introspeksi untuk mendapatkan file yang mendeskripsikan API.
