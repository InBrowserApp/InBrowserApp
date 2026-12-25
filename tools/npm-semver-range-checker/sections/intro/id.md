## Apakah suatu versi memenuhi persyaratan dependensi npm?

Masukkan rentang versi dependensi atau peer dependency dari `package.json` tanpa tanda kutip yang mengapitnya. Tempel satu nomor versi lengkap per baris. Misalnya, rentang `^1.2.3` mencakup `1.2.3` dan `1.10.0`, tetapi tidak mencakup `2.0.0`. Dari ketiga versi tersebut, versi tertinggi yang cocok adalah `1.10.0`.

Alat ini menggunakan pustaka node-semver dari npm di browser Anda. Hanya versi yang Anda masukkan yang diperiksa, termasuk build privat. Alat ini tidak menghubungi registri npm atau memprediksi versi yang akan diinstal berdasarkan lockfile. Saat Anda menyalin versi yang cocok, urutan masukan dan metadata build tetap dipertahankan. Jika dua versi memiliki prioritas yang sama menurut aturan pengurutan SemVer, alat ini memilih versi yang muncul lebih dulu.

## Cara membaca rentang dengan caret, tilde, dan gabungan kondisi

- **Caret** mengizinkan perubahan pada komponen di sebelah kanan komponen pertama yang tidak bernilai nol. Misalnya, `^0.2.3` mencakup `0.2.9` tetapi tidak mencakup `0.3.0`.
- **Tilde** mengizinkan pembaruan patch jika nomor minor dicantumkan. Rentang `~1.2.3` berakhir sebelum `1.3.0`.
- **Spasi** menggabungkan beberapa kondisi. Dalam rentang `>=1.2.0 <2.0.0`, kedua kondisi harus terpenuhi. Gunakan `||` untuk menyatakan alternatif, seperti pada `1.x || 3.x`.
- **Tanda hubung** menyatakan rentang yang mencakup kedua batasnya jika nomor versi ditulis lengkap, seperti pada `1.2.3 - 2.0.0`. Gunakan `*` untuk memeriksa semua versi stabil.

## Mengapa versi prarilis tidak disertakan?

npm biasanya melewati versi prarilis. Rentang `>=1.2.3-beta.1 <2.0.0` mencakup `1.2.3-beta.2` tetapi melewati `1.3.0-beta.1` karena versi dasarnya berbeda. Batas atas seperti `<2.0.0-0` dalam uraian rentang mengecualikan semua prarilis dari versi major berikutnya, termasuk yang paling awal.

Metadata build seperti `+build.7` tidak memengaruhi urutan versi. Tag seperti `latest` bukan nomor versi. Untuk memeriksa manifes, buka [Pemformat JSON](/id/tools/json-formatter/). Untuk membandingkan dependensi dalam dua daftar komponen perangkat lunak, gunakan [Bandingkan SBOM](/id/tools/sbom-diff/).
