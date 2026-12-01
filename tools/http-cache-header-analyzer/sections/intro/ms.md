## Analisis pengepala cache HTTP

Salin pengepala respons sesuatu permintaan daripada tab Network dalam alat pembangun pelayar anda. Anda juga boleh menggunakan output `curl -I` jika titik akhir mengendalikan HEAD dan GET secara konsisten. Tampal satu pengepala setiap baris. Baris status HTTP adalah pilihan. Jika teks mengandungi beberapa respons HTTP berturut-turut, alat ini menggunakan respons terakhir. Teks diproses dalam pelayar anda.

## Bandingkan tempoh sah cache pelayar dan CDN

Dengan `Cache-Control: public, max-age=300, s-maxage=3600`, respons dalam cache pelayar kekal sah selama lima minit. Dalam cache kongsi seperti CDN atau proksi, tempohnya satu jam kerana `s-maxage` diutamakan. Jika kedua-dua arahan tempoh itu tidak terpakai, alat ini mengambil perbezaan antara `Expires` dengan `Date` apabila kedua-duanya tersedia.

Tempoh sah dikira sejak respons dijana, jadi sebahagian tempoh mungkin sudah berlalu apabila respons sampai. Lihat `Age` untuk mengetahui usia respons yang dilaporkan oleh cache huluan. Pengepala menerangkan dasar cache. Untuk mengesahkan sama ada respons datang daripada cache, semak pengepala respons atau log CDN anda. Kaedah permintaan, status respons, kebenaran akses dan konfigurasi CDN juga boleh mempengaruhi penyimpanan.

## Fahami penyimpanan dan pengesahan semula

`no-store` mengarahkan cache supaya tidak menyimpan respons. `private` mengehadkan penyimpanan kepada cache pengguna sendiri. `no-cache` memerlukan semakan sebelum respons digunakan semula. Cache boleh menggunakan `ETag` atau `Last-Modified` untuk menghantar permintaan bersyarat. Jika kandungan masih sama, pelayan boleh memulangkan `304 Not Modified`. Apabila `private` atau `no-cache` menyenaraikan nama medan pengepala dalam tanda petik, cache yang menyokong format ini boleh menggugurkan medan tersebut. Alat ini menganalisis respons dengan semua medan disertakan.

`Vary` memberitahu cache pengepala permintaan yang membezakan varian respons. Contohnya, `Vary: Accept-Encoding` memisahkan respons mengikut pengekodan yang diterima klien. Dengan `Vary: *`, cache tidak boleh memilih respons tersimpan dengan memadankan nilai pengepala permintaan seterusnya. Lihat [panduan cache HTTP MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) dan [RFC 9111](https://www.rfc-editor.org/rfc/rfc9111.html).
