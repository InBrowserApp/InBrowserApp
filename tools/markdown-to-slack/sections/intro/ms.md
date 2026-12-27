## Formatkan pemberitahuan aplikasi Slack

Tampal Markdown daripada nota keluaran, isu atau laporan. Salin teks mrkdwn untuk medan Slack API yang menerimanya, atau pilih **Section JSON** untuk satu Block Kit section. Tambahkan objek itu pada tatasusunan `blocks` dalam payload. Penukar berjalan secara setempat dan tidak menyiarkan mesej atau membuka pautan.

Slack menggunakan format yang berbeza di tempat yang berbeza. Ruang mengarang mesej mungkin memaparkan sintaks API secara literal. Jika aplikasi anda sudah menggunakan [Markdown block](https://docs.slack.dev/reference/block-kit/blocks/markdown-block/), ia boleh menerima Markdown standard secara terus.

## Apakah yang berubah dalam mrkdwn?

- `**Ready**` menjadi `*Ready*`. Tajuk menjadi baris tebal, teks condong menggunakan garis bawah dan potong tengah menggunakan satu tilde pada setiap sisi.
- `[Docs](https://example.org/guide)` menjadi `<https://example.org/guide|Docs>`. Pautan HTTP, HTTPS dan mailto menggunakan sintaks Slack. Pautan relatif memerlukan URL mutlak untuk boleh diklik.
- Senarai menggunakan bulet, nombor atau simbol tugas. Jadual menjadi teks biasa dalam blok kod. Imej menggunakan teks alternatif dan pautan. HTML mentah dipaparkan sebagai teks.

Penukar melepaskan aksara literal `&`, `<` dan `>` supaya teks seperti `<@U123>` tidak menjadi sebutan manual. Slack tidak mempunyai padanan tepat untuk setiap ciri Markdown. Semak penekanan bersarang, aksara format literal dan kod yang mengandungi backtick sebelum menghantar.

## Berapa panjang section yang dibenarkan?

[section block](https://docs.slack.dev/reference/block-kit/blocks/section-block/) menerima sehingga 3,000 aksara teks. Pembilang mengukur mrkdwn yang ditukar, termasuk jujukan escape, sebelum pengekodan JSON. Pilihan JSON menetapkan `verbatim` kepada `true` untuk mengehadkan penghuraian automatik. Lihat [pemformatan teks Slack](https://docs.slack.dev/messaging/formatting-message-text/) untuk butiran.

Untuk mesej yang lebih panjang, pisahkan Markdown pada sempadan perenggan. Gunakan [penukar Markdown kepada teks](/ms/tools/markdown-to-text-converter/) untuk teks biasa, atau periksa sumber dalam [pratonton Markdown](/ms/tools/markdown-previewer/).
