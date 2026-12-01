## Validasi dokumen XML terhadap XSD

Tempel XML dan definisi skema XML (XSD) utama atau buka file UTF-8 dari perangkat Anda. Pilih **Validasi XML** untuk memeriksa apakah elemen, atribut, tipe data, dan namespace sesuai dengan skema. Validasi dijalankan di browser Anda.

## Baca kesalahan validasi

Hasil validasi membedakan dokumen XML yang sintaksnya salah, skema yang tidak dapat dimuat, dan dokumen yang melanggar aturan skema. Jika tersedia, gunakan nomor baris dan jalur XML untuk menemukan elemen yang bermasalah. Buka contoh lalu ubah `49.50` menjadi `unknown` untuk melihat hasilnya ketika skema mengharuskan bilangan desimal.

## Gunakan include dan import

Validator mendukung XSD 1.0. Jika skema utama merujuk ke file lain melalui `xs:include` atau `xs:import`, buka bagian **Skema yang disertakan atau diimpor** dan tambahkan file yang dirujuk. Gunakan nama file relatif dalam folder yang sama, misalnya `types.xsd`. Validator mencari file rujukan di antara file yang Anda tambahkan.
