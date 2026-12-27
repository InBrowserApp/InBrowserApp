## Ulangi kata atau blok teks

Masukkan teks sekali, tentukan jumlah salinan dan pilih pemisah di antaranya. Hasil diperbarui saat Anda mengetik. Dengan `Go`, 3 salinan dan spasi, hasilnya `Go Go Go`. Jumlah 1 menghasilkan teks asli. Pemrosesan berlangsung di browser Anda.

## Pemisah apa yang sebaiknya dipilih?

- **Baris baru** menempatkan setiap salinan di baris tersendiri. Ulangi label untuk mengisi kolom spreadsheet atau gunakan [Tambah Nomor Baris](../add-line-numbers/) untuk memberi nomor pada baris.
- **Tab** menempatkan salinan satu kata berjajar dalam satu baris spreadsheet.
- **Tanpa pemisah** menggabungkan salinan secara langsung. Ulangi `─` untuk membuat garis pemisah atau ulangi emoji untuk menguji pelipatan label.
- **Kustom** menggunakan karakter persis seperti yang Anda ketik. Dengan `A`, 3 salinan dan pemisah `|`, hasilnya `A|A|A`.

Spasi dan baris baru dalam input dipertahankan. Blok dua baris diulang sebagai satu kesatuan. Alat ini tidak menambahkan pemisah setelah salinan terakhir, sehingga baris kosong di akhir input dapat menambah ruang antarblok.

## Berapa banyak teks yang dapat dibuat?

Pilih hingga 100.000 salinan dengan batas output UTF-8 **1 MiB**, termasuk pemisah. Misalnya, `😀` menggunakan empat byte dan spasi menggunakan satu byte. Pratinjau hasil yang panjang dipersingkat. Salin atau unduh file TXT untuk mendapatkan semua salinan. Untuk urutan angka yang berbeda, coba [Pembuat Daftar Angka](../number-list-generator/).
