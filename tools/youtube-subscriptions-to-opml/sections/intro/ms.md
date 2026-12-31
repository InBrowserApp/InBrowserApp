## Cara mengeksport langganan YouTube ke pembaca RSS

Dalam Google Takeout, pilih YouTube dan YouTube Music. Pilih langganan dalam senarai data yang disertakan. Buat eksport, muat turun arkib dan ekstrak kandungannya. Buka `subscriptions.csv` di sini. Nama fail dan folder mungkin berbeza mengikut bahasa akaun anda.

Gunakan fail CSV asal dengan lajur ID saluran, URL saluran dan nama saluran mengikut urutan tersebut. Alat ini membaca fail yang diekstrak terus dalam pelayar anda tanpa log masuk ke akaun anda, memuat naik senarai langganan atau meminta halaman saluran daripada YouTube.

## Pilih saluran dan muat turun OPML

Pada mulanya, semua saluran yang sah dipilih. Cari mengikut nama atau ID saluran dan buang tanda pada saluran yang ingin dikecualikan. Untuk mengeksport beberapa saluran sahaja, kosongkan ruang carian, nyahpilih semua padanan dan pilih saluran yang anda mahu. Pilihan anda kekal apabila anda mengubah carian.

Muat turun fail OPML dan gunakan pilihan import dalam pembaca RSS anda. Semua suapan dikumpulkan dalam folder YouTube. Gunakan [penyunting OPML](../opml-editor/) untuk menamakan semula atau menyusun semula suapan. Jika pembaca anda menerima URL suapan secara berasingan, salin URL yang dipilih. Setiap URL diletakkan pada baris yang berasingan.

## Bagaimanakah pendua dan saluran yang hilang dikendalikan?

Setiap ID saluran yang unik menghasilkan satu URL suapan dalam format `https://www.youtube.com/feeds/videos.xml?channel_id=CHANNEL_ID`. Penukar mengekalkan rekod pertama bagi setiap ID dan menggunakan ID sebagai nama jika ruangan nama kosong. Baris tanpa ID yang sah dilangkau. Penukar tidak menyemak sama ada saluran tersebut masih tersedia.

Fail OPML menyenaraikan langganan anda. Fail ini tidak mengandungi video dan tidak mengubah akaun YouTube anda. Untuk memproses data video yang pernah anda tonton, gunakan alat [penukaran sejarah tontonan YouTube kepada CSV](../youtube-watch-history-to-csv/).
