## Cara menghapus parameter pelacakan dari tautan

Tempel alamat HTTP atau HTTPS ke **Tautan untuk dibersihkan**. Untuk membersihkan beberapa URL, masukkan satu per baris. Hasil diperbarui saat Anda mengetik dan menampilkan jumlah serta nama parameter yang dihapus. Pilih **Salin hasil** untuk menyalin daftar. Alat mengedit teks di peramban tanpa membuka tautan.

## Parameter pelacakan apa yang dihapus?

Alat menghapus tag kampanye umum seperti `utm_source` dan `utm_campaign`, ID klik iklan seperti `fbclid` dan `gclid`, serta beberapa pengenal berbagi di situs seperti YouTube, Instagram, Spotify, dan Bilibili. Misalnya, `https://example.com/search?q=coffee&utm_source=newsletter#results` menjadi `https://example.com/search?q=coffee#results`. Istilah pencarian dan fragmen tetap mengarah ke hasil yang sama.

## Apa yang tetap ada dalam URL yang dibersihkan?

Alat mempertahankan jalur, fragmen, serta penulisan, pengodean, dan urutan parameter kueri yang dipertahankan. Ini termasuk penanda waktu YouTube dan parameter situs yang tidak dikenal. URL dengan kolom tanda tangan umum seperti `X-Amz-Signature` atau `sig` dibiarkan utuh karena mengubah kueri dapat merusak akses. Alamat yang tidak didukung dan baris lain yang tidak kosong tetap seperti yang dimasukkan.
