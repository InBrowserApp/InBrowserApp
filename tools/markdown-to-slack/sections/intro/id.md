## Format notifikasi aplikasi Slack

Tempel Markdown dari catatan rilis, isu, atau laporan. Salin teks mrkdwn untuk kolom Slack API yang mendukungnya, atau pilih **Section JSON** untuk satu Block Kit section. Tambahkan objek tersebut ke array `blocks` dalam payload. Konverter berjalan secara lokal dan tidak mengirim pesan atau membuka tautan.

Slack menggunakan format berbeda di tempat yang berbeda. Kotak penulisan pesan dapat menampilkan sintaks API secara harfiah. Jika aplikasi Anda sudah menggunakan [Markdown block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/), aplikasi dapat menerima Markdown standar secara langsung.

## Apa yang berubah dalam mrkdwn?

- `**Ready**` menjadi `*Ready*`. Judul menjadi baris tebal, huruf miring menggunakan garis bawah, dan coretan menggunakan satu tilde di setiap sisi.
- `[Docs](https://example.org/guide)` menjadi `<https://example.org/guide|Docs>`. Tautan HTTP, HTTPS, dan mailto menggunakan sintaks Slack. Tautan relatif memerlukan URL absolut agar dapat diklik.
- Daftar menggunakan butir, angka, atau simbol tugas. Tabel menjadi teks biasa dalam blok kode. Gambar menggunakan teks alternatif dan tautan. HTML mentah ditampilkan sebagai teks.

Konverter melakukan escape pada karakter literal `&`, `<`, dan `>` agar teks seperti `<@U123>` tidak menjadi penyebutan manual. Slack tidak memiliki padanan tepat untuk setiap fitur Markdown. Periksa penekanan bersarang, karakter format literal, dan kode yang mengandung backtick sebelum mengirim.

## Berapa panjang section yang diizinkan?

[section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) menerima hingga 3.000 karakter teks. Penghitung mengukur mrkdwn hasil konversi, termasuk urutan escape, sebelum pengodean JSON. Opsi JSON menetapkan `verbatim` ke `true` untuk membatasi penguraian otomatis. Lihat [format teks Slack](https://docs.slack.dev/messaging/formatting-message-text/) untuk detailnya.

Untuk pesan yang lebih panjang, pisahkan Markdown pada batas paragraf. Gunakan [konverter Markdown ke teks](/id/tools/markdown-to-text-converter/) untuk mendapatkan teks biasa, atau periksa sumber di [pratinjau Markdown](/id/tools/markdown-previewer/).
