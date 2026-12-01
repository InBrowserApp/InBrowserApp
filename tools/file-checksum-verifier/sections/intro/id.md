## Cara memverifikasi checksum berkas

Pilih berkas pemasang, citra ISO, arsip, atau cadangan yang ingin diperiksa. Salin checksum dari halaman rilis penerbit atau berkas checksum, tempelkan ke **Checksum yang diterbitkan**, lalu pilih **Verifikasi checksum**. Alat ini mendeteksi algoritme dan membandingkan checksum dengan byte berkas Anda. Berkas dibaca di perangkat tanpa diunggah.

## Format checksum apa yang dapat ditempel?

Alat ini menerima nilai MD5, SHA-1, SHA-256, SHA-384, dan SHA-512 heksadesimal dalam huruf besar atau kecil. Anda juga dapat menempel baris seperti `SHA256 (release.zip) = …` atau digest dan nama berkas dari `sha256sum`. Jika menempel daftar seperti `SHA256SUMS`, alat mencari entri untuk nama berkas yang dipilih. Jika nama unduhan telah diubah, tempel baris aslinya saja.

## Apa arti checksum yang cocok?

Kecocokan memastikan berkas menghasilkan digest yang sama dengan nilai acuan yang Anda masukkan. Untuk memverifikasi unduhan, ambil nilai acuan dari penerbit dan pilih SHA-256 atau yang lebih kuat jika tersedia. MD5 dan SHA-1 berguna untuk memeriksa berkas lama terhadap catatan yang ada. Jika penerbit menandatangani checksum, verifikasi tanda tangan itu untuk memastikan asal nilai acuan. [Panduan verifikasi unduhan Ubuntu](https://ubuntu.com/tutorials/how-to-verify-ubuntu) menjelaskan cara pemeriksaan tanda tangan dan checksum bekerja bersama.

## Mengapa checksum tidak cocok?

Pastikan nilai acuan sesuai dengan rilis, sistem operasi, dan arsitektur yang sama. Bandingkan berkas sebagaimana diunduh, sebelum diekstrak atau diedit. Jika nilai acuannya benar, unduh kembali berkas dari penerbit dan ulangi pemeriksaan. Jika tetap tidak cocok, byte yang diunduh masih berbeda dari nilai acuan.
