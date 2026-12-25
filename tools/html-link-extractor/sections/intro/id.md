## Cara mengekstrak link dari HTML

Tempel sumber artikel, menu navigasi, atau templat email, atau buka file HTML UTF-8 hingga 2 MiB. Ekstraktor mencantumkan link sesuai urutan dokumen, termasuk duplikat. Markup dibaca secara lokal tanpa memuat gambar, menjalankan skrip, atau membuka link.

Gunakan **Salin URL** untuk mendapatkan satu tujuan per baris. Pilih **Unduh CSV** untuk memeriksa tujuan, teks link, dan nilai `rel` bersama dalam spreadsheet. Link berulang membantu membandingkan label untuk tujuan yang sama.

## Ubah link relatif menjadi URL lengkap

Misalnya, tempel link ini dan masukkan `https://example.org/docs/start` sebagai URL halaman asli.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

Tujuannya adalah `https://example.org/prices`, teks link adalah `Pricing`, dan relasinya adalah `nofollow`. Jika `<base href>` pertama dalam HTML valid, nilainya akan digunakan terlebih dahulu. Tanpa alamat dasar, link relatif tetap relatif.

## Link mana yang disertakan?

Ekstraktor membaca nilai `href` yang tidak kosong pada `<a>` dan `<area>`. Link web, fragmen, email, dan telepon disertakan. Skema lain seperti `javascript:` dan `data:` dilewati. Link gambar dapat menggunakan teks alternatif. Label berasal dari sumber dan dapat berbeda dari halaman yang ditampilkan.

Link yang hanya dibuat oleh skrip tidak ada dalam HTML statis. Untuk teks biasa atau Markdown, gunakan [Ekstrak URL dari Teks](/id/tools/url-extractor/). Untuk membaca paragraf di sekitarnya, gunakan [Konverter HTML ke Teks](/id/tools/html-to-text-converter/).
