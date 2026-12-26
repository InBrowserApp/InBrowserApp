## Ekstrak domain daripada lajur URL

Tampal satu alamat web setiap baris daripada hamparan, senarai penanda buku atau laporan. Alat ini membuang protokol, maklumat log masuk, port, laluan, kueri dan fragmen. Kemunculan pertama setiap domain dikekalkan mengikut susunan asal. Salin hasil ke lajur baharu atau muat turun fail teks biasa.

Contohnya, `https://shop.example.co.uk/cart?id=42` dan `www.example.co.uk` menghasilkan satu domain, `example.co.uk`. Kekalkan subdomain untuk mendapatkan dua nama hos, `shop.example.co.uk` dan `www.example.co.uk`. Matikan pembuangan pendua untuk mengekalkan hasil berulang.

## Apakah yang dikira sebagai domain?

Hasil lalai ialah domain yang boleh didaftarkan, kadangkala dipanggil domain akar. Ia mengandungi akhiran awam dan satu label di sebelah kirinya. Jika hanya dua bahagian terakhir nama hos diambil, semua tapak di bawah akhiran itu akan menghasilkan `co.uk`.

Public Suffix List yang disertakan juga mengandungi akhiran peribadi. Contohnya, `alice.github.io` dan `bob.github.io` kekal sebagai tapak berasingan. Hasil menggunakan huruf kecil. Nama antarabangsa menggunakan [Punycode](/ms/tools/unicode-punycode-converter/) ASCII, jadi `bücher.de` menjadi `xn--bcher-kva.de`.

## Mengapa hasil lebih sedikit daripada baris input?

Alat ini menerima pautan HTTP dan HTTPS, alamat bermula dengan `//`, serta nama hos tanpa protokol yang boleh disertai laluan. Baris kosong, alamat e-mel, alamat IP, nama hos tidak sah, akhiran tanpa nama tapak dan akhiran yang tiada dalam senarai terbina dalam akan dilangkau. Baris yang dilangkau tidak meninggalkan ruang kosong walaupun pembuangan pendua dimatikan. Pemprosesan berlaku dalam pelayar dan tidak menyemak sama ada tapak wujud.

Untuk pautan dalam perenggan, mula-mula [ekstrak URL daripada teks](/ms/tools/url-extractor/). Untuk sumber halaman, gunakan [pengekstrak pautan HTML](/ms/tools/html-link-extractor/).
