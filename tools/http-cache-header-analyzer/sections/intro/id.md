## Menganalisis header cache HTTP

Salin header respons suatu permintaan dari tab Network di alat pengembang browser Anda. Anda juga bisa memakai keluaran `curl -I` jika endpoint menangani HEAD dan GET secara konsisten. Tempel satu header per baris. Baris status HTTP bersifat opsional. Jika teks berisi beberapa respons HTTP berurutan, alat ini memakai respons terakhir. Teks diproses di browser Anda.

## Membandingkan masa berlaku cache browser dan CDN

Dengan `Cache-Control: public, max-age=300, s-maxage=3600`, respons dalam cache browser berlaku selama lima menit. Pada cache bersama, seperti CDN atau proxy, respons berlaku selama satu jam karena `s-maxage` lebih diutamakan. Jika kedua arahan umur tersebut tidak berlaku, alat ini menghitung selisih antara `Expires` dan `Date` jika keduanya tersedia.

Masa berlaku mulai dihitung saat respons dibuat, sehingga sebagian waktu bisa sudah berlalu ketika respons tiba. Lihat `Age` untuk mengetahui umur respons yang dilaporkan cache di hulu. Header menjelaskan kebijakan cache. Untuk memastikan respons berasal dari cache atau tidak, periksa header respons atau log CDN Anda. Metode permintaan, status respons, otorisasi, dan konfigurasi CDN juga dapat memengaruhi penyimpanan.

## Memahami penyimpanan dan validasi ulang

`no-store` meminta cache agar tidak menyimpan respons. `private` membatasi penyimpanan pada cache milik pengguna. `no-cache` mengharuskan pemeriksaan sebelum respons digunakan kembali. Cache dapat memakai `ETag` atau `Last-Modified` untuk mengirim permintaan bersyarat. Jika konten belum berubah, server dapat mengembalikan `304 Not Modified`. Jika `private` atau `no-cache` menyebutkan nama header dalam tanda kutip, cache yang mendukung bentuk ini dapat mengecualikan header tersebut. Alat ini menganalisis respons beserta seluruh headernya.

`Vary` memberi tahu cache header permintaan mana yang membedakan varian respons. Misalnya, `Vary: Accept-Encoding` memisahkan respons berdasarkan pengodean yang diterima klien. Dengan `Vary: *`, cache tidak bisa memilih respons tersimpan dengan mencocokkan nilai header permintaan berikutnya. Lihat [panduan cache HTTP dari MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) dan [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).
