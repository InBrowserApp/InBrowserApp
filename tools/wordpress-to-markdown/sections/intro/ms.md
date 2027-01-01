## Cara mengeksport kiriman WordPress kepada Markdown

Dalam papan pemuka WordPress, buka **Alatan → Eksport**. Pilih semua kandungan, kiriman atau halaman, kemudian muat turun fail eksport. WordPress menamakan format XML ini **WXR** (WordPress eXtended RSS). Jika anda menerima fail ZIP, ekstrak kandungannya dahulu dan buka satu fail XML pada satu masa. Untuk laman besar, eksport kiriman mengikut julat tarikh.

Cari mengikut tajuk untuk melihat pratonton kod sumber Markdown bagi kiriman atau halaman. Anda boleh menyalinnya, memuat turun satu fail `.md` atau menyimpan semua fail yang ditukar dalam satu ZIP. Carian hanya mengubah senarai pratonton.

## Apakah kandungan setiap fail?

Metadata YAML di bahagian awal fail menyimpan tajuk, jenis kandungan, slug asal, tarikh penerbitan, kategori dan tag jika tersedia. Contohnya, kiriman dengan slug `river-walk` mungkin disimpan sebagai `1-river-walk.md`. Nombor di awal nama fail membezakan fail yang mempunyai slug yang sama.

Penukar memproses tajuk bahagian, senarai, penegasan teks, pautan dan kod dalam isi kiriman yang disimpan. Contohnya, `<h2>Laluan</h2>` menjadi `## Laluan`. Semak kod pendek, blok tersuai, jadual dan kandungan terbenam secara manual. Penukar tidak boleh menjalankan pemalam WordPress atau menghasilkan semula reka bentuk tema.

## Apakah yang tidak disertakan dalam ZIP?

Hanya kiriman dan halaman yang diterbitkan tanpa perlindungan kata laluan disertakan. Draf, kiriman peribadi, lampiran dan jenis kiriman tersuai dikira sebagai item yang dilangkau. Komen, kata laluan dan medan tersuai tidak disertakan.

Pautan imej masih merujuk kepada lokasi asal. Sandarkan media secara berasingan sebelum menutup laman. Semak Markdown dan pautan sebelum menerbitkan atau membuka fail dalam aplikasi yang memuatkan imej daripada pelayan luar. Gunakan [penyemak pautan setempat Markdown](/ms/tools/markdown-local-link-checker/) selepas memindahkan fail atau [penukar HTML kepada Markdown](/ms/tools/html-to-markdown-converter/) untuk satu petikan HTML.
