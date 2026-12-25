## Cara membaca tabel ASCII

Untuk menemukan karakter yang sama, cari `A` atau masukkan kodenya dalam bentuk desimal `65`, heksadesimal `0x41`, oktal `0o101`, atau biner `0b01000001`. Pencarian satu huruf membedakan huruf besar dan kecil. Kode untuk huruf kecil `a` adalah 97. Karakter angka `7` memiliki kode 55, sedangkan kode 7 mewakili BEL.

ASCII menggunakan tujuh bit. Kolom biner menambahkan satu nol di depan agar setiap kode tampil sebagai satu byte. Untuk teks yang lebih panjang, gunakan [Konverter Teks ke Biner](/id/tools/text-to-binary-converter/).

## Tab, spasi, dan penanda akhir baris

Kode 0–31 dan 127 (DEL) mewakili karakter yang tidak dapat dicetak. Rentang karakter yang dapat dicetak dimulai dari spasi (32) hingga `~` (126). Tab horizontal (HT) adalah satu karakter dengan kode 9 meskipun tampilannya menyerupai beberapa spasi.

Unix menggunakan LF (10) untuk menandai akhir baris. Teks di Windows sering menggunakan CR (13) diikuti LF (10). Saat Anda menyalin baris tabel, karakter tersebut dan spasi ditulis dalam bentuk singkatan agar kodenya tetap terlihat.

## Bagaimana dengan kode di atas 127?

Ada beberapa versi tabel ASCII yang diperluas. Dalam Windows-1252, byte 0x80 mewakili simbol euro. Dalam UTF-8, simbol yang sama memerlukan tiga byte, yaitu `E2 82 AC`. UTF-8 mempertahankan semua 128 nilai asli ASCII.
