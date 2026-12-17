## Reka butang untuk halaman anda

Pilih gaya permulaan, kemudian ubah teks dan warna butang. Pemilih warna dan medan heks enam digit mengawal warna yang sama. Laraskan padding untuk menambah ruang di dalam sempadan. Contohnya, padding menegak 12 px dan mendatar 24 px memberikan teks ruang dua kali lebih banyak di setiap sisi berbanding di atas dan bawah.

Halakan penuding ke pratonton atau pilih keadaan tuding pada skrin sentuh. Tekan Tab untuk memfokuskan butang dan melihat gelang fokusnya. Pratonton tidak mempunyai tindakan.

## Semak kedua-dua warna latar

Kedua-dua nisbah membandingkan teks dengan latar lalai dan latar semasa tuding. Setiap hasil menggunakan ambang WCAG AA untuk teks biasa, sekurang-kurangnya 4.5 kepada 1, walaupun saiz fon dibesarkan. Putih pada #2563eb lulus, tetapi putih pada #93c5fd gagal.

Semakan ini hanya meliputi label. Semak juga tepi butang dan gelang fokus berbanding latar halaman anda. Gunakan [Penyemak Kontras Warna](/ms/tools/color-contrast-checker/) untuk membandingkan pasangan warna lain.

## Gunakan HTML dan CSS

Tampal HTML di tempat butang dikehendaki dan tambahkan CSS pada helaian gaya anda. Kekalkan nama kelas yang sama dalam kedua-duanya. Butang mewarisi keluarga fon halaman, jadi pemisahan baris mungkin berubah.

HTML menggunakan `type="button"` untuk mengelakkan penghantaran borang. Sambungkannya kepada tindakan anda sendiri, atau gunakan `type="submit"` untuk menghantar borang. Untuk navigasi, gunakan pautan dengan `href` dan kelas yang sama. Kekalkan peraturan `:focus-visible` supaya pengguna papan kekunci dapat melihat kedudukan fokus.
