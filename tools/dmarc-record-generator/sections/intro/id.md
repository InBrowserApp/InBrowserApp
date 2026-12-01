## Buat record TXT untuk DMARC

Masukkan domain yang Anda gunakan di alamat pengirim pada kolom From, pilih kebijakan, lalu tambahkan alamat kotak masuk yang akan menerima laporan agregat. Alat ini menyusun record DNS saat Anda mengisi pengaturan. Salin nama dan nilai secara terpisah ke record TXT di penyedia DNS Anda. Untuk `example.com`, nama lengkapnya adalah `_dmarc.example.com`. Jika penyedia menambahkan nama zona secara otomatis, hilangkan akhiran itu. Misalnya, nama relatif `_dmarc.news.example.com` di zona `example.com` adalah `_dmarc.news`. Jika sudah ada record DMARC yang dipublikasikan, perbarui record tersebut.

## Pilih kebijakan DMARC

Gunakan `p=none` saat Anda ingin memantau pengirim mana yang lulus DMARC. Menambahkan alamat penerima laporan agregat akan menyertakan tag `rua`. Contoh berikut hanya meminta pengiriman laporan.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Periksa laporan dan pastikan pengirim resmi lulus DMARC dengan SPF atau DKIM yang selaras. `p=quarantine` meminta penerima agar menganggap email yang gagal mencurigakan. `p=reject` meminta penerima agar menolak email tersebut dan umumnya cocok untuk domain yang mengontrol pengiriman secara ketat. Gunakan kebijakan ini hanya jika email yang sah sudah ditandatangani dengan DKIM yang selaras. Penerima menerapkan kebijakan pengiriman mereka sendiri. Gunakan pengaturan lanjutan untuk menerapkan kebijakan berbeda pada subdomain atau mewajibkan domain sama persis pada pemeriksaan keselarasan DKIM atau SPF.

## Publikasikan dan verifikasi record

Simpan record TXT di penyedia DNS Anda, lalu cari nama lengkapnya setelah perubahan tersebar. Jika penyedia membatasi setiap string hingga 255 byte, bagi nilai yang lebih panjang menjadi beberapa string dalam tanda kutip di dalam satu record TXT. Jika alamat penerima laporan agregat berada di domain organisasi lain, domain penerima mungkin perlu mengizinkan penerimaan laporan. Alat ini membuat record di browser. Publikasi, verifikasi DNS, dan penerimaan laporan berlangsung melalui penyedia DNS dan email Anda. Lihat [RFC 9989 untuk kebijakan DMARC](https://www.rfc-editor.org/rfc/rfc9989.html) dan [RFC 9990 untuk laporan agregat](https://www.rfc-editor.org/rfc/rfc9990.html).
