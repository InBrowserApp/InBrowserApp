## Pisahkan laporan lebar tetap menjadi kolom

File lebar tetap menyimpan setiap bidang pada posisi tertentu. Nama dapat berisi spasi dan nilai yang hilang dapat menempati satu kolom bantalan. Gunakan lebar bidang dari tata letak rekaman untuk memisahkan setiap baris tanpa menebak batasnya.

Tempel rekaman atau buka file UTF-8. Masukkan lebar dalam karakter termasuk bantalan. Dengan `4,12,*`, bidang pertama mengambil karakter 1 sampai 4, kedua 5 sampai 16, dan terakhir semua dari posisi 17.

## Contoh dengan koma dalam nama

```text
0007Lee, Sam    West
0012Ana Cruz    North
```

Setelah memangkas spasi di sekitar bidang, CSV terlihat seperti berikut.

```csv
0007,"Lee, Sam",West
0012,Ana Cruz,North
```

Konverter mengutip bidang yang mengandung koma dan menggandakan tanda kutip ganda di dalamnya. Matikan pemangkasan untuk mempertahankan bantalan. Baris kosong dilewati. Baris pendek mempertahankan teks yang tersedia dan membiarkan bidang yang hilang kosong. Jika rekaman terlalu panjang, ubah lebar atau tambahkan kolom wildcard terakhir sebelum ekspor.

## Periksa tata letak file

Lebar menghitung titik kode Unicode. Karakter lebar dapat menempati dua posisi layar dan aksen gabungan dapat memakai titik kode tambahan. Tata letak berdasarkan byte dapat memiliki batas berbeda. Untuk pengodean lama gunakan [konverter pengodean teks](/id/tools/text-encoding-converter/). Untuk data dipisah tab gunakan [konverter pemisah CSV](/id/tools/csv-delimiter-converter/).

Konversi berjalan lokal. Program spreadsheet dapat menghapus nol di depan atau menjalankan rumus. Impor pengenal dan bidang tidak tepercaya sebagai teks. Gunakan [editor CSV](/id/tools/csv-editor/) untuk memeriksa hasil.
