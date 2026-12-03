## Apa itu alamat IPv6 link-local?

Perangkat pada segmen jaringan yang sama menggunakan alamat IPv6 link-local, misalnya untuk menemukan perangkat tetangga. Alamat ini berada dalam rentang `fe80::/10`, dan router membatasi lalu lintas link-local pada segmen tersebut. Konverter ini menghasilkan salah satu kemungkinan alamat link-local dari alamat MAC 48 bit dengan metode Modified EUI-64 dalam [RFC 4291](https://www.rfc-editor.org/rfc/rfc4291.html#appendix-A).

### Kapan alat ini berguna

Gunakan **Satu alamat** untuk memeriksa hasil satu alamat MAC atau **Banyak alamat** untuk mengonversi daftar perangkat dan memasukkan hasilnya ke lembar kerja. Untuk melihat alamat yang sedang dipakai perangkat, periksa pengaturan jaringannya. Perangkat dapat menggunakan alamat yang ditetapkan secara manual atau pengenal antarmuka lain, seperti yang dijelaskan dalam [RFC 8064](https://www.rfc-editor.org/rfc/rfc8064.html).

### Cara kerja pemetaan EUI-64

1. Normalkan alamat MAC menjadi 48 bit.
2. Balik `U/L bit` pada byte pertama.
3. Sisipkan `ff:fe` di tengah untuk membuat pengenal antarmuka 64 bit.
4. Letakkan pengenal antarmuka setelah `fe80::` untuk membentuk alamat link-local.

### Format input yang didukung

- `00:11:22:33:44:55`
- `00-11-22-33-44-55`
- `0011.2233.4455`
- `001122334455`

### Konversi batch dan ekspor CSV

Pilih **Banyak alamat**, lalu tempel satu alamat MAC per baris. Misalnya, `00:11:22:33:44:55` menjadi `fe80::211:22ff:fe33:4455` dan `AA-BB-CC-DD-EE-FF` menjadi `fe80::a8bb:ccff:fedd:eeff`. Anda bisa menggunakan beberapa format MAC yang didukung dalam satu daftar.

Setiap hasil mempertahankan nomor baris dan alamat MAC asal, termasuk entri yang berulang. Baris kosong dilewati, dan baris yang tidak valid ditandai agar bisa langsung Anda perbaiki. **Unduh CSV** mengekspor baris yang berhasil dikonversi sesuai urutan input, dengan kolom `line`, `mac_address`, dan `ipv6_link_local`. Konversi dan ekspor berlangsung di browser.

### Sufiks antarmuka opsional

Masukkan nama antarmuka seperti `eth0` atau `en0` jika perintah lokal memerlukan indeks zona untuk memilih segmen jaringan. Konverter menambahkan `%` diikuti nama antarmuka pada hasil tunggal atau pada setiap hasil dalam batch. Biarkan kolom ini kosong untuk mendapatkan alamat IPv6 saja.
