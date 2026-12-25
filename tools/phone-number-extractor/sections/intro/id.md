## Cara mengekstrak nomor telepon dari teks

Tempel detail kontak, catatan rapat, atau tanda tangan email ke **Teks sumber**. Secara default, ekstraktor mencari nomor internasional yang dimulai dengan `+`. Untuk menyertakan nomor nasional, pilih negara atau wilayah asalnya. Nomor internasional dengan kode panggilan tetap berfungsi saat wilayah dipilih.

Misalnya, pilih Britania Raya untuk mengenali `020 7946 0958`. Nomor itu menjadi `+442079460958`, sama seperti hasil `+44 20 7946 0958`. Jika daftar berisi nomor nasional dari beberapa negara, proses setiap kelompok secara terpisah atau tambahkan kode panggilan internasional yang benar terlebih dahulu.

## Nomor apa yang disimpan?

Hasil mengikuti urutan sumber. Spasi, tanda kurung, dan tanda hubung dihapus. Jika **Hapus duplikat** aktif, hanya kemunculan pertama setiap nomor yang dinormalisasi yang dicantumkan. Ekstensi yang dikenali tetap terpisah. Misalnya, `+1 202-555-0148 ext. 23` menjadi `+12025550148 ext. 23`.

Gunakan satu nomor per baris atau pisahkan entri dengan koma, titik koma, atau tab. Tandai ekstensi secara eksplisit dengan `ext.` atau `x`. Kode pendek dan format tidak biasa mungkin terlewat. Beberapa ID dapat menyerupai nomor telepon. Kecocokan tidak memastikan saluran aktif atau mengidentifikasi pemiliknya.

## Salin atau simpan daftar

Tinjau hasil sebelum menyalin atau mengunduh daftar sebagai file teks UTF-8. Saat menempel ke spreadsheet, format kolom tujuan sebagai teks terlebih dahulu untuk mempertahankan `+` di awal. Pemrosesan tetap di browser. Tempel hingga 50.000 karakter setiap kali.

Untuk alamat email dalam teks yang sama, gunakan [Ekstraktor Email](../email-extractor/). Untuk menyembunyikan detail pribadi sebelum membagikan dokumen, gunakan [Penyunting Teks Sensitif](../text-redactor/).
