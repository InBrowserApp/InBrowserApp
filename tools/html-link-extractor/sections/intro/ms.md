## Cara mengekstrak pautan daripada HTML

Tampal sumber artikel, menu navigasi atau templat e-mel, atau buka fail HTML UTF-8 sehingga 2 MiB. Pengekstrak menyenaraikan pautan mengikut susunan dokumen, termasuk pendua. Penandaan dibaca secara setempat tanpa memuatkan imej, menjalankan skrip atau membuka pautan.

Gunakan **Salin URL** untuk mendapatkan satu destinasi setiap baris. Pilih **Muat turun CSV** untuk menyemak destinasi, teks pautan dan nilai `rel` bersama dalam hamparan. Pautan berulang membolehkan anda membandingkan label bagi destinasi yang sama.

## Tukar pautan relatif kepada URL penuh

Contohnya, tampal pautan ini dan masukkan `https://example.org/docs/start` sebagai URL halaman asal.

```html
<a href="../prices" rel="nofollow">Pricing</a>
```

Destinasinya ialah `https://example.org/prices`, teks pautannya ialah `Pricing` dan hubungannya ialah `nofollow`. Jika `<base href>` pertama dalam HTML sah, nilai itu diutamakan. Tanpa alamat asas, pautan relatif kekal relatif.

## Pautan manakah yang disertakan?

Pengekstrak membaca nilai `href` yang tidak kosong pada `<a>` dan `<area>`. Ia menyertakan pautan web, fragmen, e-mel dan telefon serta melangkau skema lain seperti `javascript:` dan `data:`. Pautan imej boleh menggunakan teks alternatif. Label berasal daripada sumber dan mungkin berbeza daripada halaman yang dipaparkan.

Pautan yang hanya dicipta oleh skrip tiada dalam HTML statik. Untuk teks biasa atau Markdown, gunakan [Ekstrak URL daripada Teks](/ms/tools/url-extractor/). Untuk membaca perenggan sekelilingnya, gunakan [Penukar HTML kepada Teks](/ms/tools/html-to-text-converter/).
