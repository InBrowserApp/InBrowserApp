## Cara mengesahkan checksum fail

Pilih pemasang, imej ISO, arkib atau sandaran yang ingin diperiksa. Salin checksum daripada halaman keluaran penerbit atau fail checksum, tampalkannya ke dalam **Checksum yang diterbitkan**, dan pilih **Sahkan checksum**. Alat ini mengesan algoritma dan membandingkan checksum dengan bait fail anda. Fail dibaca pada peranti anda tanpa dimuat naik.

## Apakah format checksum yang boleh ditampal?

Alat ini menerima nilai MD5, SHA-1, SHA-256, SHA-384 dan SHA-512 dalam format perenambelasan, dengan huruf besar atau kecil. Anda juga boleh menampal baris seperti `SHA256 (release.zip) = …` atau digest dan nama fail daripada `sha256sum`. Jika anda menampal senarai seperti `SHA256SUMS`, alat ini mencari entri bagi nama fail yang dipilih. Jika anda telah menamakan semula fail yang dimuat turun, tampal baris asalnya sahaja.

## Sahkan folder dengan SHA256SUMS

Pilih **Berbilang fail** dan pilih folder yang mengandungi muat turun anda. Buka fail checksum UTF-8 penerbit atau tampal senarai, kemudian pilih **Sahkan fail**. Anda juga boleh memilih fail satu persatu jika senarai hanya mengandungi nama fail. Pemprosesan kekal dalam pelayar anda.

Contohnya, jika senarai mengandungi `images/disk.iso` dan `docs/guide.pdf`, pilih folder yang mengandungi kedua-dua `images` dan `docs`. Laluan peka huruf besar dan kecil serta menggunakan garis miring ke hadapan. Awalan `./` adalah pilihan. Fail dengan nama yang sama dalam folder berbeza diperiksa secara berasingan. Baris kosong dan komen yang bermula dengan `#` diabaikan.

Laporan menyenaraikan satu hasil bagi setiap laluan dan algoritma. Hasil tiada bermaksud tiada fail yang dipilih sepadan dengan laluan tersebut. Fail yang tidak boleh dibaca tidak dapat diperiksa. Fail di luar senarai dikira dan dilangkau, termasuk fail checksum itu sendiri jika dipilih. Gunakan **Tunjukkan masalah sahaja** untuk menyemak perbezaan atau **Muat turun laporan CSV** untuk semua checksum yang disenaraikan dan nilai yang dikira.

## Apakah maksud checksum yang sepadan?

Padanan mengesahkan bahawa fail menghasilkan digest yang sama dengan rujukan yang anda masukkan. Untuk mengesahkan muat turun, dapatkan rujukan daripada penerbit dan pilih SHA-256 atau yang lebih kuat jika tersedia. MD5 dan SHA-1 berguna untuk memeriksa fail lama dengan rekod sedia ada. Jika penerbit menandatangani checksum, sahkan tandatangan itu untuk memastikan asal rujukan. [Panduan pengesahan muat turun Ubuntu](https://ubuntu.com/tutorials/how-to-verify-ubuntu) menerangkan cara semakan tandatangan dan checksum digunakan bersama.

## Mengapa checksum tidak sepadan?

Pastikan rujukan adalah untuk keluaran, sistem pengendalian dan seni bina yang sama. Bandingkan fail seperti yang dimuat turun, sebelum diekstrak atau disunting. Jika rujukan betul, muat turun fail sekali lagi daripada penerbit dan ulangi semakan. Jika masih tidak sepadan, bait yang dimuat turun masih berbeza daripada rujukan.
