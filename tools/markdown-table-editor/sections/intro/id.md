## Cara membuat tabel Markdown

Ketik judul kolom di baris pertama, lalu tambahkan baris atau kolom sesuai kebutuhan. Atur perataan tiap kolom dan salin Markdown yang dihasilkan ke README GitHub, halaman dokumentasi, atau catatan yang mendukung GitHub Flavored Markdown.

```markdown
| Item     | Quantity |
| -------- | -------: |
| Notebook |        2 |
| Pen      |        5 |
```

## Konversi sel spreadsheet atau CSV ke Markdown

Salin rentang sel dari Excel atau Google Spreadsheet, buka Impor tabel, lalu pilih Sel spreadsheet (TSV). Untuk data yang dipisahkan koma, pilih CSV. Baris pertama menjadi baris judul. Anda juga dapat memuat tabel pertama di tingkat terluar dokumen Markdown yang sudah ada. Impor dan pengeditan berlangsung di browser Anda.

## Pemformatan dan perataan

Sel mendukung sintaks Markdown sebaris seperti teks tebal, tautan, dan kode. Editor menyisipkan karakter escape sebelum garis vertikal (|) agar karakter tersebut tetap berada di dalam sel. Baris baru pada sel yang diimpor dari CSV atau spreadsheet diubah menjadi tag pemisah baris HTML. Jika memilih Bawaan, perataan ditentukan oleh perender Markdown.

Saat memindahkan tabel ke dokumen lain, salin juga definisi tautan referensi yang digunakan di tabel.
