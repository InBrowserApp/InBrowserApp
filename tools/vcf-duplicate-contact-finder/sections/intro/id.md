## Cara mencari kontak duplikat dalam file VCF

Ekspor buku alamat dari aplikasi kontak sebagai file vCard. Pilih file `.vcf` berpengodean UTF-8 di atas untuk memeriksanya di perangkat Anda. Untuk membandingkan dua hasil ekspor, satukan dahulu dengan [penggabung file VCF](../vcf-merger/). Nonaktifkan opsi penghapusan kartu identik di alat tersebut jika ingin meninjau setiap salinan.

Setiap grup menampilkan nomor telepon atau alamat email yang ditemukan di setidaknya dua kartu berbeda. Bandingkan nama, organisasi, dan detail kontak. Misalnya, dua versi kontak bisa memiliki alamat email yang sama, tetapi hanya satu yang mencantumkan nomor ponsel. Kecualikan kartu lama hanya setelah memastikan tidak ada informasi yang masih Anda perlukan di dalamnya.

## Detail apa saja yang dianggap cocok?

- Alamat email dibandingkan tanpa membedakan huruf besar dan kecil. Titik dan tag yang diawali tanda plus tetap diperhitungkan.
- Nomor telepon harus memiliki minimal tujuh digit. Spasi, tanda kurung, titik, dan tanda hubung diabaikan. Misalnya, `+1 (202) 555-0142` cocok dengan `+12025550142`. Tanda plus di awal memengaruhi hasil. Alat ini tidak menebak kode negara dan melewati nomor dengan ekstensi atau petunjuk panggilan tambahan.
- Alamat email dan nomor telepon tambahan juga diperiksa. Kesamaan nama saja tidak menghasilkan kecocokan.

Anggota keluarga bisa memakai satu nomor telepon rumah dan beberapa rekan kerja mungkin berbagi satu kotak masuk. Dalam situasi ini, simpan kedua kartu. Satu kartu bisa muncul di beberapa grup. Nomor kartu menunjukkan urutannya dalam file asli. Jika kartu dikecualikan, pilihan ini berlaku di semua grup.

## Apa yang terjadi pada kontak asli?

Pada awalnya semua kontak disertakan. File unduhan berisi semua kartu yang Anda simpan dalam urutan asli, termasuk kontak tanpa kecocokan. Foto dan kolom khusus tetap bersama kartunya. Detail kartu yang dikecualikan tidak digabungkan ke kontak lain. Simpan cadangan dan periksa file baru sebelum mengimpornya. Mengimpor ke buku alamat yang masih memuat kontak asli bisa membuat duplikat baru.

Untuk melihat kolom utama dalam spreadsheet, gunakan [pengonversi vCard dan CSV](../vcard-csv-converter/).
