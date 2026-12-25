## Cara mengubah tabel Markdown menjadi CSV

Tempel kode Markdown asli dari README, catatan, atau balasan obrolan. Anda juga dapat membuka file `.md` berformat UTF-8. Jika ada beberapa tabel, pilih salah satu berdasarkan judul kolomnya. Pratinjau menampilkan hingga 10 baris. Salin atau unduh untuk mengekspor seluruh tabel yang dipilih beserta judul kolomnya.

Contoh ini memiliki dua kolom. Tanda titik dua pada baris pemisah membuat isi kolom jumlah rata kanan di Markdown.

```markdown
| Barang     | Jumlah |
| ---------- | -----: |
| Teh, hijau |      2 |
| Kopi       |      3 |
```

Baris pengaturan perataan tidak disertakan dalam CSV. Koma pada nama barang pertama tetap berada di dalam tanda petik sehingga tidak memisahkan kolom.

```csv
"Barang","Jumlah"
"Teh, hijau","2"
"Kopi","3"
```

## Mengapa tabel tidak muncul atau jumlah kolom bertambah?

Gunakan tabel bergaya GitHub dengan pemisah garis vertikal. Jumlah kolom pada baris judul dan baris pemisah harus sama. Sisipkan baris kosong sebelum dan sesudah tabel agar terpisah dari teks di sekitarnya. Tabel dalam blok kode dianggap sebagai contoh. Hapus tanda petik terbalik yang mengapit blok sebelum mengonversinya. Untuk tabel yang disalin dari tampilan halaman web, gunakan [Konverter Tabel HTML ke CSV](/id/tools/html-to-csv-converter/).

Tulis `A \| B` untuk mempertahankan garis vertikal di dalam sel. Tambahkan garis miring terbalik sebelum garis vertikal, termasuk dalam kode sebaris. Teks tautan dan isi kode sebaris dipertahankan, sedangkan penanda penekanan dihapus. Tanda petik ganda di dalam nilai CSV ditulis dua kali.

## Membuka file di aplikasi spreadsheet

File unduhan menyertakan penanda urutan bita UTF-8 (BOM) agar aplikasi spreadsheet dapat mengenali teks dalam berbagai bahasa. Nilai yang menyerupai rumus diberi apostrof di awal. Impor kode identifikasi sebagai teks agar angka nol di depan tetap ada. Gunakan [Editor CSV](/id/tools/csv-editor/) untuk mengubah nilai atau [Editor Tabel Markdown](/id/tools/markdown-table-editor/) untuk konversi sebaliknya.
