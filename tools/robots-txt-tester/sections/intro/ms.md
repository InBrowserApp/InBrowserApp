## Bolehkah Googlebot merangkak URL ini?

Tampal peraturan daripada `/robots.txt` laman, masukkan URL penuh atau laluan seperti `/shop/item`, kemudian pilih nama perangkak. Hasil dikemas kini semasa anda menyunting. Gunakan nombor baris untuk mencari peraturan yang menentukan keputusan. Untuk membuat fail baharu, buka [penjana robots.txt](../robots-txt-generator/).

Penguji menggunakan peraturan yang diberikan pada laluan dan rentetan pertanyaan, serta mengabaikan fragmen seperti `#reviews`. Ia tidak menghubungi laman, menyemak respons HTTP atau mengesahkan bahawa fail itu milik hos ini. Dalam penggunaan sebenar, skema, hos dan port mesti sepadan.

## Peraturan mana yang digunakan?

Penguji menggabungkan kumpulan dengan token ejen pengguna yang sama tanpa membezakan huruf besar dan kecil. Kumpulan `*` hanya digunakan jika tiada kumpulan yang sepadan tepat. Uji token produk seperti `Googlebot` atau `Bingbot`, bukan keseluruhan rentetan ejen pengguna pelayar. Perangkak tertentu mungkin menggunakan alias atau kumpulan sandaran lain.

Laluan membezakan huruf besar dan kecil. Corak sepadan yang paling panjang digunakan; jika sama panjang, `Allow` diutamakan. Contohnya, `Disallow: /shop/` menyekat `/shop/item`, tetapi `Allow: /shop/public/` membenarkan perangkak melawat `/shop/public/catalog`. `Disallow:` kosong tidak mengenakan sekatan.

Tanda bintang sepadan dengan sifar atau lebih aksara. Tanda dolar pada hujung menandakan akhir rentetan. Oleh itu `Disallow: /*.pdf$` menyekat `/guide.pdf` tetapi tidak sepadan dengan `/guide.pdf?v=2`. Penguji menerima sehingga 500 KiB dan menilai `User-agent`, `Allow` dan `Disallow`. Medan lain seperti `Sitemap` tidak menentukan akses perangkakan.

## Bolehkah halaman yang disekat masih muncul dalam carian?

Ya. Enjin carian boleh menemui URL melalui pautan. Perangkak yang disekat oleh robots.txt biasanya tidak dapat membaca arahan `noindex` halaman. Gunakan pengesahan untuk kandungan peribadi. Untuk peraturan padanan, lihat [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) dan [contoh Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).
