## Ubah kolom teks menjadi daftar YAML

Tempel kolom nama, kode produk, atau masukan pengujian, atau buka berkas TXT UTF-8. Mode bawaan membuat urutan YAML dengan satu string untuk setiap baris yang tidak kosong. Urutan, item duplikat, dan spasi pada setiap baris, termasuk di kedua ujungnya, dipertahankan.

Misalnya, tempel tiga baris berikut.

```text
001
true
North: blue
```

Pembaca YAML akan melihat tiga string yang setara dengan `["001", "true", "North: blue"]`. Konverter menambahkan tanda kutip bila perlu agar nol di depan tetap ada, `true` tetap berupa teks, dan titik dua tidak membuat kunci. Anda dapat menyalin hasil ke berkas konfigurasi atau mengunduhnya sebagai `.yaml`.

## Satukan pesan atau templat

Pilih opsi satu string untuk templat email, catatan rilis, atau paragraf. Seluruh masukan menjadi satu nilai YAML. Baris kosong dan pemisah baris terakhir memiliki arti. Kedua mode menormalkan pemisah baris Windows dan Mac lama menjadi LF.

## Bagaimana jika teks sudah memiliki kunci?

Alat ini memperlakukan setiap baris sebagai data dan tidak menyimpulkan struktur konfigurasi dari tanda baca. Untuk mempertahankan kunci dan nilai yang ada, gunakan [konverter JSON ke YAML](/id/tools/json-to-yaml-converter/), [konverter TOML ke YAML](/id/tools/toml-to-yaml-converter/) atau [konverter .env](/id/tools/env-converter/).
