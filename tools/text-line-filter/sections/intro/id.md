## Cara mempertahankan atau menghapus baris yang memuat teks

Tempel log, kolom ID pesanan, atau daftar jalur. Masukkan teks yang dicari dan pilih **Pertahankan** untuk mengambil baris yang cocok atau **Hapus** untuk mengecualikannya. Teks asli tetap utuh. Salin baris terfilter atau simpan sebagai file teks UTF-8.

Misalnya, cari `error` dalam tiga baris ini.

```text
09:00 INFO  start
09:01 ERROR timeout
09:02 INFO  no errors
```

Pencarian bawaan mempertahankan dua baris terakhir karena `error` juga muncul dalam `errors`. Cari `ERROR` dengan **Bedakan huruf besar/kecil** aktif untuk mempertahankan hanya baris waktu habis.

## Cocokkan awal atau akhir baris

Pilih **Hapus** dan **Diawali dengan**, lalu masukkan `#` untuk menghapus baris komentar. Spasi sebelum `#` mencegah kecocokan. Pilih **Pertahankan** dan **Diakhiri dengan**, lalu masukkan `.pdf` untuk mempertahankan jalur PDF. Titik diperlakukan secara literal, dan spasi di akhir setelah ekstensi memengaruhi hasil.

Filter mempertahankan urutan, spasi, dan duplikat baris yang dipilih. Baris kosong dihitung, tetapi pemisah baris terakhir tidak menambah baris lain. Untuk menghapus duplikat atau mengurutkan hasil, gunakan [Pengurut Baris Teks](/id/tools/text-line-sorter/).
