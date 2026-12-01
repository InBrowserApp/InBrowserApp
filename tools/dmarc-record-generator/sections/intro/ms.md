## Jana rekod TXT untuk DMARC

Masukkan domain yang digunakan dalam alamat penghantar pada medan From, pilih dasar dan tambah alamat peti mel yang sepatutnya menerima laporan agregat. Penjana membina rekod DNS semasa anda mengisi tetapan. Salin nama dan nilai secara berasingan ke rekod TXT di penyedia DNS anda. Bagi `example.com`, nama penuhnya ialah `_dmarc.example.com`. Jika penyedia anda menambah nama zon secara automatik, gugurkan akhiran itu. Contohnya, nama relatif bagi `_dmarc.news.example.com` dalam zon `example.com` ialah `_dmarc.news`. Jika rekod DMARC sudah diterbitkan, kemas kini rekod tersebut.

## Pilih dasar DMARC

Mulakan dengan `p=none` apabila anda perlu memantau penghantar yang lulus DMARC. Menambah alamat penerima laporan agregat akan memasukkan tag `rua`. Rekod contoh ini hanya meminta laporan.

```text
v=DMARC1; p=none; rua=mailto:reports@example.com
```

Semak laporan dan pastikan penghantar yang sah lulus DMARC dengan SPF atau DKIM yang sepadan. `p=quarantine` meminta penerima menganggap e-mel yang gagal sebagai mencurigakan. `p=reject` meminta penerima menolak e-mel tersebut dan lazimnya sesuai untuk domain yang mengawal penghantaran dengan ketat. Gunakan dasar ini hanya selepas e-mel yang sah ditandatangani dengan DKIM yang sepadan. Penerima menggunakan dasar penghantaran mereka sendiri. Gunakan tetapan lanjutan untuk menetapkan dasar berbeza bagi subdomain atau mewajibkan padanan domain yang tepat bagi DKIM atau SPF.

## Terbitkan dan sahkan rekod

Simpan rekod TXT di penyedia DNS anda dan cari nama penuh setelah perubahan tersebar. Jika penyedia mengehadkan setiap rentetan kepada 255 bait, bahagikan nilai yang lebih panjang kepada beberapa rentetan bertanda petik dalam rekod TXT yang sama. Jika alamat penerima laporan agregat berada pada domain organisasi lain, domain penerima mungkin perlu memberikan kebenaran untuk menerima laporan. Penjana membina rekod dalam pelayar anda. Penerbitan, pengesahan DNS dan penerimaan laporan dilakukan melalui penyedia DNS dan e-mel anda. Lihat [RFC 9989 untuk dasar DMARC](https://www.rfc-editor.org/rfc/rfc9989.html) dan [RFC 9990 untuk laporan agregat](https://www.rfc-editor.org/rfc/rfc9990.html).
