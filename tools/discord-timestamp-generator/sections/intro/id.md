## Cara menambahkan stempel waktu ke pesan Discord

Pilih zona waktu acara dan masukkan tanggal serta waktu di sana. Salin tag dan tempel langsung ke pesan tanpa tanda backtick. Pratinjau menggunakan zona waktu perangkat Anda. Discord menampilkan saat yang sama dalam zona waktu dan bahasa setiap pembaca, sehingga tanggalnya bisa berbeda sehari.

## Format stempel waktu Discord mana yang harus digunakan?

Untuk pengumuman acara, gabungkan tanggal dan waktu lengkap dengan hitung mundur. Misalnya, `<t:1767225600:F>` dan `<t:1767225600:R>` sama-sama merujuk pada 1 Januari 2026 pukul 00:00 UTC. Yang pertama menampilkan hari, tanggal, dan waktu. Yang kedua berubah saat acara mendekat dan menampilkan waktu yang telah berlalu sesudahnya.

[Gaya stempel waktu Discord](https://docs.discord.com/developers/reference#message-formatting-timestamp-styles) membedakan huruf besar dan kecil. Gunakan `t` atau `T` untuk waktu, `d` atau `D` untuk tanggal, `f` atau `F` untuk tanggal dengan nama bulan dan waktu, serta `s` atau `S` untuk tanggal numerik dengan waktu. Kata-kata dan pembulatan pada pratinjau hanya perkiraan.

## Mengapa waktunya terlihat salah?

Discord menggunakan detik Unix bilangan bulat. Menempelkan milidetik menambah tiga digit. Periksa angka yang ada dengan [konverter stempel waktu Unix](/id/tools/unix-timestamp-converter/). Pada hari saat jam dimundurkan, waktu lokal yang sama dapat muncul dua kali. Pilih offset UTC yang dimaksud sebelum menyalin. Gunakan [perencana waktu rapat](/id/tools/meeting-time-planner/) untuk menemukan waktu yang cocok bagi beberapa kota.
