## Bisakah Googlebot melakukan crawl pada URL ini?

Tempel aturan dari `/robots.txt` situs, masukkan URL lengkap atau jalur seperti `/shop/item`, lalu pilih nama crawler. Hasil diperbarui saat Anda mengedit. Gunakan nomor baris untuk menemukan aturan yang menentukan hasil. Untuk membuat file baru, buka [pembuat robots.txt](../robots-txt-generator/).

Penguji menerapkan aturan yang diberikan pada jalur dan string kueri, serta mengabaikan fragmen seperti `#reviews`. Penguji tidak menghubungi situs, memeriksa respons HTTP, atau memverifikasi bahwa file tersebut milik host ini. Dalam penggunaan nyata, skema, host, dan port harus cocok.

## Aturan mana yang berlaku?

Penguji menggabungkan grup dengan token agen pengguna yang sama tanpa membedakan huruf besar dan kecil. Grup `*` hanya digunakan jika tidak ada grup yang cocok persis. Uji token produk seperti `Googlebot` atau `Bingbot`, bukan seluruh string agen pengguna browser. Setiap crawler dapat menggunakan alias atau grup cadangan lain.

Jalur membedakan huruf besar dan kecil. Pola cocok terpanjang berlaku; jika sama panjang, `Allow` menang. Misalnya, `Disallow: /shop/` memblokir `/shop/item`, tetapi `Allow: /shop/public/` mengizinkan crawler mengunjungi `/shop/public/catalog`. `Disallow:` kosong tidak menerapkan pembatasan.

Tanda bintang cocok dengan nol atau lebih karakter. Tanda dolar di akhir menandai akhir string. Jadi `Disallow: /*.pdf$` memblokir `/guide.pdf`, tetapi tidak cocok dengan `/guide.pdf?v=2`. Penguji menerima hingga 500 KiB dan mengevaluasi `User-agent`, `Allow`, dan `Disallow`. Kolom lain seperti `Sitemap` tidak menentukan akses crawling.

## Bisakah halaman yang diblokir tetap muncul di penelusuran?

Bisa. Mesin telusur dapat menemukan URL melalui tautan. Crawler yang diblokir oleh robots.txt umumnya tidak dapat membaca instruksi `noindex` pada halaman. Gunakan autentikasi untuk konten pribadi. Lihat aturan pencocokan di [RFC 9309](https://www.rfc-editor.org/rfc/rfc9309) dan [contoh Google](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt).
